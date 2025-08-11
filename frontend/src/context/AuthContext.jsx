import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
const googleProvider = new GoogleAuthProvider();

// 👇 Helper to send user data to MongoDB
const saveUserToDB = async (user) => {
  const userInfo = {
    username: user.displayName || user.email.split('@')[0],
    email: user.email,
    role: 'user',
  };

  try {
    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userInfo),
    });
  } catch (err) {
    console.error("Failed to save user to MongoDB:", err);
  }
};

// authProvider
export const AuthProvide = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // register a user
  const registerUser = async (email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await saveUserToDB(result.user);
    return result;
  };

  // login the user
  const loginUser = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    await saveUserToDB(result.user);
    return result;
  };

  // sign in with Google
  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    await saveUserToDB(result.user);
    return result;
  };

  // logout
  const logout = () => signOut(auth);

  // track user state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    currentUser,
    loading,
    registerUser,
    loginUser,
    signInWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
