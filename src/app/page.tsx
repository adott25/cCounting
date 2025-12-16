"use client";

import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Flame, Zap, BarChart3 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { signInWithGoogle, user } = useAuth();

  return (
    <main className="min-h-screen bg-surface-100 selection:bg-neon-green/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-white to-stone-400 bg-clip-text text-transparent">
            Track Calories <br className="hidden md:block" />
            <span className="text-neon-green">Like a Pro</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Experience the next generation of nutrition tracking.
            Real-time analytics, glassmorphism design, and AI-powered insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {user ? (
              <Link href="/dashboard">
                <Button variant="neon" size="lg" className="group">
                  Go to Dashboard <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            ) : (
              <Button variant="neon" size="lg" className="group" onClick={signInWithGoogle}>
                Get Started <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            )}
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-surface-200/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:bg-white/5 transition-colors">
              <CardHeader>
                <Flame className="h-10 w-10 text-neon-pink mb-2" />
                <CardTitle>Instant Logging</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-400">
                  Log meals in seconds with our optimized interface.
                  Quick-add frequently used items.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:bg-white/5 transition-colors">
              <CardHeader>
                <Zap className="h-10 w-10 text-neon-blue mb-2" />
                <CardTitle>Real-time Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-400">
                  See your impact immediately. Dynamic charts and
                  progress bars animate as you track.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:bg-white/5 transition-colors">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-neon-green mb-2" />
                <CardTitle>Goal Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-stone-400">
                  Stay on top of your macros and water intake.
                  Visual indicators keep you motivated.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
