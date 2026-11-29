import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { CustomerAddress, Order } from '../data/types';
import { saveOrderToSupabase } from '../services/supabase';
import { safeStorage } from '../utils/safeStorage';
import {
  auth,
  registerUserWithEmail,
  loginUserWithEmail,
  sendFirebasePasswordReset,
  signOutFirebase,
} from '../firebase';
import {
  saveUserProfileToFirestore,
  getUserProfileFromFirestore,
} from '../services/firebaseService';

export interface AccountUser {
  isLoggedIn: boolean;
  uid: string | null;
  fullName: string;
  email: string;
  phone: string;
}

export interface SignUpPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface SignUpResult {
  uid: string;
  firestoreSynced: boolean;
}

interface AccountContextType {
  user: AccountUser;
  authLoading: boolean;
  addresses: CustomerAddress[];
  orders: Order[];
  signUpWithEmail: (payload: SignUpPayload) => Promise<SignUpResult>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  login: (email: string, fullName?: string, phone?: string) => void;
  logout: () => Promise<void>;
  saveAddress: (address: Omit<CustomerAddress, 'id'>) => CustomerAddress;
  deleteAddress: (id: string) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Order;
  getOrderById: (orderId: string) => Order | undefined;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

const PROFILE_CACHE_KEY = 'kanti_veda_profile_cache_v2';
const ADDRESSES_STORAGE_KEY = 'kanti_veda_addresses_v1';
const ORDERS_STORAGE_KEY = 'kanti_veda_orders_v1';

const LOGGED_OUT_USER: AccountUser = {
  isLoggedIn: false,
  uid: null,
  fullName: '',
  email: '',
  phone: '',
};

const DEFAULT_ADDRESS: CustomerAddress = {
  id: 'addr-default-1',
  fullName: 'Ayurveda Seeker',
  phone: '+91 9876543210',
  addressLine1: 'Flat 402, Shanti Vihar, MG Road',
  addressLine2: 'Near Botanical Garden',
  city: 'New Delhi',
  state: 'Delhi',
  pincode: '110001',
  isDefault: true,
};

interface CachedProfileMap {
  [uid: string]: {
    fullName: string;
    email: string;
    phone: string;
  };
}

function getCachedProfile(uid: string): { fullName: string; email: string; phone: string } | null {
  const map = safeStorage.getJSON<CachedProfileMap>(PROFILE_CACHE_KEY, {}, 'local', (val) =>
    Boolean(val && typeof val === 'object')
  );
  return map[uid] || null;
}

function setCachedProfile(uid: string, profile: { fullName: string; email: string; phone: string }) {
  const map = safeStorage.getJSON<CachedProfileMap>(PROFILE_CACHE_KEY, {}, 'local', (val) =>
    Boolean(val && typeof val === 'object')
  );
  map[uid] = profile;
  safeStorage.setJSON(PROFILE_CACHE_KEY, map, 'local');
}

export function mapFirebaseAuthError(error: unknown, isHindi = false): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '')
      : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return isHindi
        ? 'इस ईमेल पते से पहले से एक खाता मौजूद है। कृपया साइन इन करें।'
        : 'An account with this email address already exists. Please sign in instead.';
    case 'auth/invalid-email':
      return isHindi
        ? 'कृपया एक मान्य ईमेल पता दर्ज करें।'
        : 'Please enter a valid email address.';
    case 'auth/weak-password':
      return isHindi
        ? 'पासवर्ड बहुत कमजोर है। कृपया कम से कम 6 अक्षरों का पासवर्ड चुनें।'
        : 'Password is too weak. Please choose a password with at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return isHindi
        ? 'ईमेल पता या पासवर्ड गलत है। कृपया पुनः प्रयास करें।'
        : 'Invalid email address or password. Please check your credentials and try again.';
    case 'auth/user-disabled':
      return isHindi
        ? 'यह खाता निष्क्रिय कर दिया गया है। कृपया ग्राहक सेवा से संपर्क करें।'
        : 'This account has been disabled. Please contact customer support.';
    case 'auth/too-many-requests':
      return isHindi
        ? 'बहुत अधिक प्रयास किए गए हैं। कृपया कुछ मिनट बाद पुनः प्रयास करें।'
        : 'Too many attempts. Please wait a few minutes before trying again.';
    case 'auth/operation-not-allowed':
      return isHindi
        ? 'Firebase Console में Email/Password साइन-इन अभी सक्षम नहीं है।'
        : 'Email/Password sign-in is not enabled yet in Firebase Authentication settings.';
    case 'auth/network-request-failed':
      return isHindi
        ? 'नेटवर्क त्रुटि। कृपया अपना इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।'
        : 'Network error. Please check your internet connection and try again.';
    default:
      return isHindi
        ? 'प्रमाणीकरण में त्रुटि हुई। कृपया पुनः प्रयास करें।'
        : 'Authentication failed. Please check your details and try again.';
  }
}

export const AccountProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AccountUser>(LOGGED_OUT_USER);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Holds newly registered profile data briefly while Firebase Auth triggers onAuthStateChanged
  const pendingRegistrationRef = useRef<{
    uid?: string;
    fullName: string;
    email: string;
    phone: string;
  } | null>(null);

  const [addresses, setAddresses] = useState<CustomerAddress[]>(() => {
    const loaded = safeStorage.getJSON<CustomerAddress[]>(
      ADDRESSES_STORAGE_KEY,
      [DEFAULT_ADDRESS],
      'local',
      (val) => Array.isArray(val) && val.length > 0
    );
    return loaded;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    return safeStorage.getJSON<Order[]>(ORDERS_STORAGE_KEY, [], 'local', (val) =>
      Array.isArray(val)
    );
  });

  const hydrateAuthenticatedUser = useCallback(async (firebaseUser: FirebaseUser) => {
    const uid = firebaseUser.uid;
    const pending = pendingRegistrationRef.current;
    const isMatchingPending =
      pending &&
      ((pending.uid && pending.uid === uid) ||
        pending.email.toLowerCase() === (firebaseUser.email || '').toLowerCase());

    const cached = getCachedProfile(uid);

    const immediateFullName =
      (isMatchingPending ? pending.fullName : '') ||
      firebaseUser.displayName ||
      cached?.fullName ||
      '';
    const immediateEmail =
      (isMatchingPending ? pending.email : '') ||
      firebaseUser.email ||
      cached?.email ||
      '';
    const immediatePhone =
      (isMatchingPending ? pending.phone : '') ||
      firebaseUser.phoneNumber ||
      cached?.phone ||
      '';

    setUser({
      isLoggedIn: true,
      uid,
      fullName: immediateFullName,
      email: immediateEmail,
      phone: immediatePhone,
    });

    // If registration is still actively writing to Firestore, avoid racing an empty read
    if (isMatchingPending) {
      return;
    }

    try {
      const firestoreProfile = await getUserProfileFromFirestore(uid);
      if (firestoreProfile) {
        const merged = {
          fullName: firestoreProfile.fullName || immediateFullName,
          email: firestoreProfile.email || immediateEmail,
          phone: firestoreProfile.phone || immediatePhone,
        };
        setCachedProfile(uid, merged);
        setUser({
          isLoggedIn: true,
          uid,
          fullName: merged.fullName,
          email: merged.email,
          phone: merged.phone,
        });
      }
    } catch {
      // Firestore profile read may fail if rules/database are not yet configured; keep Auth session intact
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        hydrateAuthenticatedUser(firebaseUser).finally(() => {
          setAuthLoading(false);
        });
      } else {
        setUser(LOGGED_OUT_USER);
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, [hydrateAuthenticatedUser]);

  useEffect(() => {
    safeStorage.setJSON(
      ADDRESSES_STORAGE_KEY,
      Array.isArray(addresses) ? addresses : [DEFAULT_ADDRESS],
      'local'
    );
  }, [addresses]);

  useEffect(() => {
    safeStorage.setJSON(ORDERS_STORAGE_KEY, Array.isArray(orders) ? orders : [], 'local');
  }, [orders]);

  const signUpWithEmail = useCallback(async (payload: SignUpPayload): Promise<SignUpResult> => {
    const cleanName = payload.fullName.trim();
    const cleanEmail = payload.email.trim().toLowerCase();
    const cleanPhone = payload.phone.trim();

    pendingRegistrationRef.current = {
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
    };

    try {
      const credential = await registerUserWithEmail(cleanEmail, payload.password, cleanName);
      const uid = credential.user.uid;

      pendingRegistrationRef.current = {
        uid,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      };

      setCachedProfile(uid, {
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      });

      let firestoreSynced = false;
      try {
        await saveUserProfileToFirestore({
          uid,
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
        });
        firestoreSynced = true;
      } catch {
        // Error is already logged via handleFirestoreError; keep user signed in and profile cached
        firestoreSynced = false;
      }

      setUser({
        isLoggedIn: true,
        uid,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      });

      return { uid, firestoreSynced };
    } finally {
      pendingRegistrationRef.current = null;
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string): Promise<void> => {
    const credential = await loginUserWithEmail(email.trim().toLowerCase(), password);
    await hydrateAuthenticatedUser(credential.user);
  }, [hydrateAuthenticatedUser]);

  const requestPasswordReset = useCallback(async (email: string): Promise<void> => {
    await sendFirebasePasswordReset(email.trim().toLowerCase());
  }, []);

  const login = (email: string, fullName = 'Valued Customer', phone = '') => {
    setUser({
      isLoggedIn: true,
      uid: auth.currentUser?.uid ?? null,
      fullName,
      email,
      phone,
    });
  };

  const logout = async () => {
    try {
      await signOutFirebase();
    } catch {
      // Proceed to clear local user state even if already signed out
    }
    setUser(LOGGED_OUT_USER);
  };

  const saveAddress = (addressData: Omit<CustomerAddress, 'id'>): CustomerAddress => {
    const newAddress: CustomerAddress = {
      ...addressData,
      id: `addr-${Date.now()}`,
    };
    setAddresses((prev) => [newAddress, ...prev]);
    return newAddress;
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  const createOrder = (
    orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>
  ): Order => {
    const orderNum = `KV-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: new Date().toISOString(),
      status: 'Confirmed - Preparing Shipment',
      paymentStatus: 'WhatsApp Order - Pending Confirmation',
    };

    // Save order to Supabase backend table
    saveOrderToSupabase(newOrder)
      .then((res) => {
        if (res.success) {
          console.log('[Supabase Client] Order saved successfully:', newOrder.orderNumber);
        } else {
          console.info('[Supabase Client] Notice:', res.error);
        }
      })
      .catch((err) => console.warn('[Supabase Client] Sync error:', err));

    // Post to backend API (which also stores in database and syncs to Supabase on server)
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrder),
    }).catch(() => {});

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  };

  return (
    <AccountContext.Provider
      value={{
        user,
        authLoading,
        addresses,
        orders,
        signUpWithEmail,
        signInWithEmail,
        requestPasswordReset,
        login,
        logout,
        saveAddress,
        deleteAddress,
        createOrder,
        getOrderById,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error('useAccount must be used within an AccountProvider');
  }
  return context;
};

