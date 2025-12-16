"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Activity } from "lucide-react";

export function Navbar() {
    const { user, logout, signInWithGoogle } = useAuth();

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <Activity className="h-6 w-6 text-neon-green" />
                    <span className="text-xl font-bold tracking-tight text-white">CalorieAI</span>
                </Link>

                <div className="flex items-center space-x-4">
                    {user ? (
                        <>
                            <span className="text-sm text-stone-400 hidden md:block">{user.email}</span>
                            <Link href="/dashboard">
                                <Button variant="ghost" size="sm">Dashboard</Button>
                            </Link>
                            <Button variant="outline" size="sm" onClick={logout}>
                                Logout
                            </Button>
                        </>
                    ) : (
                        <Button variant="neon" size="sm" onClick={signInWithGoogle}>
                            Sign In
                        </Button>
                    )}
                </div>
            </div>
        </nav>
    );
}
