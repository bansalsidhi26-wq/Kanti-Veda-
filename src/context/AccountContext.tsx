import React, { createContext, useContext, useState, useEffect } from 'react';
import { CustomerAddress, Order } from '../data/types';
import { saveOrderToSupabase } from '../services/supabase';
import { safeStorage } from '../utils/safeStorage';

interface AccountContextType {
  user: {
    isLoggedIn: boolean;
    fullName: string;
    email: string;
    phone: string;
  };
  addresses: CustomerAddress[];
  orders: Order[];
  login: (email: string, fullName?: string, phone?: string) => void;
  logout: () => void;
  saveAddress: (address: Omit<CustomerAddress, 'id'>) => CustomerAddress;
  deleteAddress: (id: string) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'status'>) => Order;
  getOrderById: (orderId: string) => Order | undefined;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'kanti_veda_user_v1';
const ADDRESSES_STORAGE_KEY = 'kanti_veda_addresses_v1';
const ORDERS_STORAGE_KEY = 'kanti_veda_orders_v1';

const DEFAULT_USER = {
  isLoggedIn: true,
  fullName: 'Ayurveda Seeker',
  email: 'customer@kantiveda.com',
  phone: '+91 9876543210',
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

export const AccountProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState(() => {
    return safeStorage.getJSON(USER_STORAGE_KEY, DEFAULT_USER, 'local', (val) => {
      return Boolean(val && typeof val === 'object' && 'email' in (val as any));
    });
  });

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
    return safeStorage.getJSON<Order[]>(ORDERS_STORAGE_KEY, [], 'local', (val) => Array.isArray(val));
  });

  useEffect(() => {
    safeStorage.setJSON(USER_STORAGE_KEY, user, 'local');
  }, [user]);

  useEffect(() => {
    safeStorage.setJSON(ADDRESSES_STORAGE_KEY, Array.isArray(addresses) ? addresses : [DEFAULT_ADDRESS], 'local');
  }, [addresses]);

  useEffect(() => {
    safeStorage.setJSON(ORDERS_STORAGE_KEY, Array.isArray(orders) ? orders : [], 'local');
  }, [orders]);

  const login = (email: string, fullName = 'Valued Customer', phone = '') => {
    setUser({
      isLoggedIn: true,
      fullName,
      email,
      phone,
    });
  };

  const logout = () => {
    setUser({
      isLoggedIn: false,
      fullName: '',
      email: '',
      phone: '',
    });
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
    return orders.find(
      (o) => o.id === orderId || o.orderNumber === orderId
    );
  };

  return (
    <AccountContext.Provider
      value={{
        user,
        addresses,
        orders,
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
