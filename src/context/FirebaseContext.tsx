import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  db,
  BOOTSTRAPPED_ADMIN_EMAIL,
  signInWithGoogle,
  signOutFirebase,
} from '../firebase';
import { seedCatalogToFirestoreIfEmpty } from '../services/firebaseService';

interface FirebaseContextType {
  firebaseUser: User | null;
  authReady: boolean;
  isFirebaseAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutFirebase: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);

      if (user && user.emailVerified) {
        if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) {
          setIsFirebaseAdmin(true);
          try {
            await seedCatalogToFirestoreIfEmpty();
          } catch (err) {
            console.warn('Firestore initial catalog seed skipped:', err);
          }
        } else {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', user.uid));
            setIsFirebaseAdmin(adminSnap.exists());
          } catch {
            setIsFirebaseAdmin(false);
          }
        }
      } else {
        setIsFirebaseAdmin(false);
      }

      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    await signInWithGoogle();
  };

  const handleSignOut = async () => {
    await signOutFirebase();
    setIsFirebaseAdmin(false);
  };

  return (
    <FirebaseContext.Provider
      value={{
        firebaseUser,
        authReady,
        isFirebaseAdmin,
        signInWithGoogle: handleGoogleSignIn,
        signOutFirebase: handleSignOut,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
