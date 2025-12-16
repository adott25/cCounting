import { db } from "./firebase";
import {
    collection,
    doc,
    setDoc,
    updateDoc,
    arrayUnion,
    increment,
    onSnapshot,
    query,
    where,
    getDocs,
    getDoc
} from "firebase/firestore";

export interface MealItem {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}

export interface MealLog {
    id: string;
    name: string;
    timestamp: number;
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    items: MealItem[];
}

export interface DailyLog {
    id: string; // YYYY-MM-DD
    date: string;
    userId: string;
    caloriesConsumed: number;
    proteinConsumed: number;
    carbsConsumed: number;
    fatConsumed: number;
    waterIntake: number;
    meals: MealLog[];
}

// Helper to get formatted date "YYYY-MM-DD"
const getTodayDateId = () => {
    return new Date().toISOString().split('T')[0];
};

export const addMeal = async (userId: string, meal: Omit<MealLog, 'id' | 'timestamp'>) => {
    if (!db) throw new Error("Firebase not initialized");
    const today = getTodayDateId();
    const dailyLogId = `${userId}_${today}`;
    const dailyLogRef = doc(db, "dailyLogs", dailyLogId);

    const newMeal: MealLog = {
        ...meal,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
    };

    try {
        const docSnap = await getDoc(dailyLogRef);

        if (!docSnap.exists()) {
            // Create new daily log
            const initialLog: DailyLog = {
                id: today,
                date: today,
                userId,
                caloriesConsumed: meal.totalCalories,
                proteinConsumed: meal.totalProtein,
                carbsConsumed: meal.totalCarbs,
                fatConsumed: meal.totalFat,
                waterIntake: 0,
                meals: [newMeal]
            };
            await setDoc(dailyLogRef, initialLog);
        } else {
            // Update existing log
            await updateDoc(dailyLogRef, {
                caloriesConsumed: increment(meal.totalCalories),
                proteinConsumed: increment(meal.totalProtein),
                carbsConsumed: increment(meal.totalCarbs),
                fatConsumed: increment(meal.totalFat),
                meals: arrayUnion(newMeal)
            });
        }
    } catch (error) {
        console.error("Error adding meal:", error);
        throw error;
    }
};

export const updateWaterIntake = async (userId: string, amount: number) => {
    if (!db) throw new Error("Firebase not initialized");
    const today = getTodayDateId();
    const dailyLogId = `${userId}_${today}`;
    const dailyLogRef = doc(db, "dailyLogs", dailyLogId);

    try {
        await setDoc(dailyLogRef, {
            id: today,
            date: today,
            userId,
            waterIntake: increment(amount) // This assumes document exists or merge works with setDoc but increment works best with update. 
            // To be safe for "set if not exists with increment", we need a check. 
            // Simplified: we'll use setDoc with merge: true which allows creating. 
            // But increment on field that doesn't exist? Firestore handles this by treating missing as 0.
        }, { merge: true });
    } catch (error) {
        console.error("Error updating water:", error);
    }
};

export const subscribeToDailyLog = (userId: string, callback: (log: DailyLog | null) => void) => {
    if (!db) return () => { };
    const today = getTodayDateId();
    const dailyLogId = `${userId}_${today}`;
    const docRef = doc(db, "dailyLogs", dailyLogId);

    return onSnapshot(docRef, (doc) => {
        if (doc.exists()) {
            callback(doc.data() as DailyLog);
        } else {
            callback(null);
        }
    });
};
