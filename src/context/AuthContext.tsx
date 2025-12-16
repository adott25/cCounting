"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signOut, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    logout: () => Promise<void>;
    signInWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    logout: async () => { },
    signInWithGoogle: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const _auth = auth;
        if (!_auth) {
            setLoading(false);
            return;
        }
        const unsubscribe = onAuthStateChanged(_auth, (user) => {
            if (user) {
                setUser(user);
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const logout = async () => {
        const _auth = auth;
        if (!_auth) return;
        setLoading(true);
        await signOut(_auth);
        router.push("/");
    };

    const signInWithGoogle = async () => {
        const _auth = auth;
        if (!_auth) {
            alert("Firebase configuration missing. Check .env.local");
            return;
        }
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(_auth, provider);
            router.push("/dashboard");
        } catch (error) {
            console.error("Error signing in with Google", error);
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, logout, signInWithGoogle }}>
            {children}
        </AuthContext.Provider>
    );
};
