"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { LogMealModal } from "@/components/dashboard/LogMealModal";
import { subscribeToDailyLog, type DailyLog } from "@/lib/firestore";
import { Plus, Flame, Droplets, Moon } from "lucide-react";

export default function Dashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [dailyLog, setDailyLog] = useState<DailyLog | null>(null);
    const [isLogModalOpen, setIsLogModalOpen] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/");
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (user) {
            const unsubscribe = subscribeToDailyLog(user.uid, (log) => {
                setDailyLog(log);
            });
            return () => unsubscribe();
        }
    }, [user]);

    if (loading || !user) {
        return (
            <div className="min-h-screen bg-surface-100 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-green"></div>
            </div>
        );
    }

    // Goals (Hardcoded for now, ideal to fetch from UserProfile)
    const GOALS = {
        calories: 2500,
        water: 3000, // ml
    };

    const caloriesProgress = dailyLog ? (dailyLog.caloriesConsumed / GOALS.calories) * 100 : 0;

    return (
        <div className="min-h-screen bg-surface-100 pb-20">
            <Navbar />

            <main className="container mx-auto px-4 pt-24">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                        <p className="text-stone-400">Welcome back! Here's your summary for today.</p>
                    </div>
                    <Button variant="neon" onClick={() => setIsLogModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Log Meal
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Calories Card */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-stone-300">Calories</CardTitle>
                            <Flame className="h-4 w-4 text-neon-pink" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white mb-2">
                                {dailyLog?.caloriesConsumed || 0} <span className="text-sm font-normal text-stone-500">/ {GOALS.calories}</span>
                            </div>
                            <Progress value={caloriesProgress} indicatorClassName="bg-neon-pink shadow-[0_0_10px_var(--color-neon-pink)]" />
                            <p className="text-xs text-stone-400 mt-2">
                                {Math.round(caloriesProgress)}% of daily goal
                            </p>
                        </CardContent>
                    </Card>

                    {/* Water Card */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-stone-300">Water Intake</CardTitle>
                            <Droplets className="h-4 w-4 text-neon-blue" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white mb-2">
                                {dailyLog?.waterIntake || 0} <span className="text-sm font-normal text-stone-500">ml</span>
                            </div>
                            <Progress value={30} indicatorClassName="bg-neon-blue shadow-[0_0_10px_var(--color-neon-blue)]" />
                            <p className="text-xs text-stone-400 mt-2">
                                30% of daily goal (Mock data)
                            </p>
                        </CardContent>
                    </Card>

                    {/* Sleep Card (Placeholder) */}
                    <Card className="opacity-70">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-stone-300">Sleep</CardTitle>
                            <Moon className="h-4 w-4 text-indigo-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white mb-2">
                                -- <span className="text-sm font-normal text-stone-500">hrs</span>
                            </div>
                            <p className="text-xs text-stone-500 mt-2">
                                Coming soon
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid gap-6">
                    <h2 className="text-xl font-semibold text-white">Recent Activity</h2>

                    {dailyLog?.meals && dailyLog.meals.length > 0 ? (
                        <div className="space-y-4">
                            {dailyLog.meals.slice().reverse().map((meal) => (
                                <Card key={meal.id} className="bg-surface-200/50 backdrop-blur-none border-white/5">
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-surface-300 flex items-center justify-center">
                                                <Flame className="h-5 w-5 text-neon-green" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-white">{meal.name}</p>
                                                <p className="text-xs text-stone-400">
                                                    {new Date(meal.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-bold text-neon-green">+{meal.totalCalories} kcal</span>
                                            <div className="text-xs text-stone-500 flex gap-2 justify-end">
                                                <span>P: {meal.totalProtein}g</span>
                                                <span>C: {meal.totalCarbs}g</span>
                                                <span>F: {meal.totalFat}g</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 text-stone-500 border border-dashed border-white/10 rounded-xl">
                            No meals logged today yet.
                        </div>
                    )}
                </div>
            </main>

            <LogMealModal open={isLogModalOpen} onOpenChange={setIsLogModalOpen} />
        </div>
    );
}
