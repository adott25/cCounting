"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Flame, Beef, Wheat, Droplets } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { addMeal } from "@/lib/firestore";
import { useAuth } from "@/context/AuthContext";

export function LogMealModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        try {
            await addMeal(user.uid, {
                name: formData.name,
                totalCalories: Number(formData.calories) || 0,
                totalProtein: Number(formData.protein) || 0,
                totalCarbs: Number(formData.carbs) || 0,
                totalFat: Number(formData.fat) || 0,
                items: [], // For simple logging, we treat the whole meal as one item wrapper
            });
            setFormData({ name: "", calories: "", protein: "", carbs: "", fat: "" });
            onOpenChange(false);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-white/10 bg-surface-200 p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl">
                    <div className="flex flex-col space-y-1.5 text-center sm:text-left">
                        <Dialog.Title className="text-lg font-semibold leading-none tracking-tight text-white">
                            Log Meal
                        </Dialog.Title>
                        <Dialog.Description className="text-sm text-stone-400">
                            Enter the details of your meal here.
                        </Dialog.Description>
                    </div>

                    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-stone-300" htmlFor="name">Meal Name</label>
                            <Input
                                id="name"
                                placeholder="e.g., Grilled Chicken Salad"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-stone-300 flex items-center gap-2">
                                    <Flame className="w-4 h-4 text-orange-500" /> Calories
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={formData.calories}
                                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-stone-300 flex items-center gap-2">
                                    <Beef className="w-4 h-4 text-red-500" /> Protein (g)
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={formData.protein}
                                    onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-stone-300 flex items-center gap-2">
                                    <Wheat className="w-4 h-4 text-yellow-500" /> Carbs (g)
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={formData.carbs}
                                    onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-stone-300 flex items-center gap-2">
                                    <Droplets className="w-4 h-4 text-blue-500" /> Fat (g)
                                </label>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={formData.fat}
                                    onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-4">
                            <Dialog.Close asChild>
                                <Button type="button" variant="ghost">Cancel</Button>
                            </Dialog.Close>
                            <Button type="submit" variant="neon" disabled={loading}>
                                {loading ? "Saving..." : "Log Meal"}
                            </Button>
                        </div>
                    </form>

                    <Dialog.Close asChild>
                        <button
                            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
                        >
                            <X className="h-4 w-4 text-white" />
                            <span className="sr-only">Close</span>
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
