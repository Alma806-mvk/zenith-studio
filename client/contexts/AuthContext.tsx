import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User as FirebaseUser,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, googleProvider, githubProvider, microsoftProvider, db } from '@/lib/firebase';
import { User, WorkflowPlatform, SubscriptionPlan } from '@shared/api';
import { trackEvent, identifyUser } from '@/lib/analytics';

interface AuthContextType {
  currentUser: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithGitHub: () => Promise<void>;
  signInWithMicrosoft: () => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Create or update user document in Firestore
  const createUserDocument = async (firebaseUser: FirebaseUser, additionalData?: Partial<User>) => {
    if (!firebaseUser) return;

    const userRef = doc(db, 'users', firebaseUser.uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      // Create new user document
      const newUser: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: firebaseUser.displayName || additionalData?.name || 'User',
        primaryPlatform: 'n8n', // Default platform
        plan: 'free',
        usageData: {
          n8n: { used: 0, limit: 3, isPrimary: true, resetDate: getNextMonthDate() },
          zapier: { used: 0, limit: 10, isPrimary: false, resetDate: getNextMonthDate() },
          make: { used: 0, limit: 10, isPrimary: false, resetDate: getNextMonthDate() },
          power_automate: { used: 0, limit: 10, isPrimary: false, resetDate: getNextMonthDate() }
        },
        createdAt: new Date().toISOString(),
        lastActiveAt: new Date().toISOString(),
        ...additionalData
      };

      await setDoc(userRef, newUser);
      setCurrentUser(newUser);

      // Track user registration
      trackEvent('user_registered', {
        method: additionalData?.name ? 'email' : 'oauth',
        primaryPlatform: newUser.primaryPlatform,
        plan: newUser.plan
      }, newUser.id);

      // Identify user for analytics
      identifyUser(newUser.id, {
        userId: newUser.id,
        email: newUser.email,
        plan: newUser.plan,
        primaryPlatform: newUser.primaryPlatform,
        signupDate: newUser.createdAt
      });
    } else {
      // Update existing user
      const userData = userDoc.data() as User;
      const updatedUser = {
        ...userData,
        lastActiveAt: new Date().toISOString()
      };
      
      await updateDoc(userRef, { lastActiveAt: updatedUser.lastActiveAt });
      setCurrentUser(updatedUser);

      // Track user sign in
      trackEvent('user_signed_in', {
        plan: updatedUser.plan,
        primaryPlatform: updatedUser.primaryPlatform
      }, updatedUser.id);
    }
  };

  // Get next month's date for usage reset
  const getNextMonthDate = () => {
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1); // First day of next month
    return nextMonth.toISOString();
  };

  // Email/password signup
  const signUp = async (email: string, password: string, name: string) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });
    await createUserDocument(user, { name });
  };

  // Email/password signin
  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  // Google OAuth signin
  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  // GitHub OAuth signin
  const signInWithGitHub = async () => {
    await signInWithPopup(auth, githubProvider);
  };

  // Microsoft OAuth signin
  const signInWithMicrosoft = async () => {
    await signInWithPopup(auth, microsoftProvider);
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
    setCurrentUser(null);
    setFirebaseUser(null);
  };

  // Update user profile
  const updateUserProfile = async (updates: Partial<User>) => {
    if (!currentUser) throw new Error('No user logged in');

    const userRef = doc(db, 'users', currentUser.id);
    await updateDoc(userRef, updates);
    
    setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
  };

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        await createUserDocument(firebaseUser);
      } else {
        setCurrentUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value: AuthContextType = {
    currentUser,
    firebaseUser,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signInWithGitHub,
    signInWithMicrosoft,
    logout,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
