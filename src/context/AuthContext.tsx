import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  User,
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../config/firebase";
import { sendEmailVerification } from 'firebase/auth'

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
refreshUser: () => Promise<User | null>;
forgotPassword: (email: string) => Promise<void>;

};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setisLoading] = useState(true);
  const [authRefresh, setAuthRefresh] = useState(0);


  const forgotPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
};
  /**
   * Firebase Auth state listener
   */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setisLoading(false);
    });

    return unsubscribe;
  }, []);

  // Email/password login
  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  // Email/password registration
const register = async (email: string, password: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)

  console.log('User created:', userCredential.user.email)

  if (userCredential.user && !userCredential.user.emailVerified) {
    try {
      console.log('Sending verification email...')
      await sendEmailVerification(userCredential.user)
      console.log('Verification email sent successfully')
    } catch (error) {
      console.log('Verification email error:', error)
      throw error
    }
  }
}

  // Logout
  const logout = async () => {
    await signOut(auth);
  };
const refreshUser = async (): Promise<User | null> => {
  const currentUser = auth.currentUser;

  if (!currentUser) return null;

  await currentUser.reload();
  setUser(auth.currentUser);
  setAuthRefresh((prev) => prev + 1);

  return auth.currentUser;
};


  return (
<AuthContext.Provider
  
  
  value={{
    user,
    isLoading,
    login,
    register,
    logout,
    refreshUser,
    forgotPassword
  }}
>


      {children}
    </AuthContext.Provider>
  );
}
/**
 * useAuth hook
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
