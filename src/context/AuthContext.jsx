'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import api from '@/lib/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const pendingRegistrationName = useRef('');

  const syncWithBackend = async (firebaseUser, customName) => {
    const name = customName?.trim() || firebaseUser.displayName?.trim();
    const payload = {
      name: name || 'SkillDesk User',
      displayName: name || 'SkillDesk User',
      email: firebaseUser.email,
      photoURL: firebaseUser.photoURL || '',
    };
    const { data } = await api.post('/auth/sync', payload);

    if (data?.token) {
      localStorage.setItem('skilldesk_token', data.token);
    }

    if (data?.user) setUser(data.user);
    return data.user;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          await syncWithBackend(firebaseUser, pendingRegistrationName.current);
        } else {
          localStorage.removeItem('skilldesk_token');
          setUser(null);
        }
      } catch (err) {
        console.error('Auth sync error:', err?.response?.data || err.message);
        localStorage.removeItem('skilldesk_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const register = async (name, email, password) => {
    const trimmedName = name.trim();
    pendingRegistrationName.current = trimmedName;

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      await updateProfile(credential.user, { displayName: trimmedName });
      return await syncWithBackend(credential.user, trimmedName);
    } finally {
      pendingRegistrationName.current = '';
    }
  };

  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return syncWithBackend(credential.user);
  };

  const loginWithGoogle = async () => {
    const credential = await signInWithPopup(auth, googleProvider);
    return syncWithBackend(credential.user, credential.user.displayName);
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem('skilldesk_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, register, login, loginWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
