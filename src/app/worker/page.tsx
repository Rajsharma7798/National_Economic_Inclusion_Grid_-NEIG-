"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, TrendingDown, Award, Shield, Plus, Loader2, ArrowUpRight, DollarSign, Activity } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { db } from "@/lib/firebase"
import { doc, updateDoc, collection, addDoc, onSnapshot, query, orderBy, limit, serverTimestamp } from "firebase/firestore"
import { useRouter } from "next/navigation"

interface Transaction {
    id: string;
    type: 'income' | 'expense';
    amount: number;
    title: string;
    date: any;
}

interface WorkerStats {
    trustScore: number;
    level: number;
    walletBalance: number;
}

export default function WorkerPage() {
    const { user, loading: authLoading } = useAuth()
    const router = useRouter()

    const [isLoading, setIsLoading] = useState(true)
    const [isRegistered, setIsRegistered] = useState(false)

    // Registration Form
    const [phone, setPhone] = useState("")
    const [occupation, setOccupation] = useState("")

    // Data
    const [stats, setStats] = useState<WorkerStats>({ trustScore: 65, level: 1, walletBalance: 0 })
    const [transactions, setTransactions] = useState<Transaction[]>([])

    // Check Registration Status
    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            router.push("/");
            return;
        }

        const userRef = doc(db, "users", user.uid);

        const unsubscribeUser = onSnapshot(userRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                if (data.isWorkerRegistered) {
                    setIsRegistered(true);
                    if (data.stats) setStats(data.stats);
                    else setStats({ trustScore: 65, level: 1, walletBalance: 0 });
                } else {
                    setIsRegistered(false);
                }
                setIsLoading(false);
            }
        });

        const q = query(collection(db, "users", user.uid, "transactions"), orderBy("createdAt", "desc"), limit(20));
        const unsubscribeTx = onSnapshot(q, (snapshot) => {
            const txs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Transaction[];
            setTransactions(txs);
        });

        return () => {
            unsubscribeUser();
            unsubscribeTx();
        };
    }, [user, authLoading, router]);

    const handleRegister = async () => {
        if (!user || !phone || !occupation) return;
        setIsLoading(true);
        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                phoneNumber: phone,
                occupation: occupation,
                isWorkerRegistered: true,
                stats: {
                    trustScore: 65,
                    level: 1,
                    walletBalance: 0
                }
            });
        } catch (error) {
            console.error("Error registering:", error);
            setIsLoading(false);
        }
    };

    const addTransaction = async (type: "income" | "expense") => {
        if (!user) return;

        const amount = Math.floor(Math.random() * 500) + 50;
        const titles = type === "income"
            ? ["Market Sale", "Service Fee", "Daily Wage", "Delivery Tip"]
            : ["Transport", "Raw Materials", "Phone Bill", "Food"];
        const title = titles[Math.floor(Math.random() * titles.length)];

        try {
            await addDoc(collection(db, "users", user.uid, "transactions"), {
                type,
                amount,
                title,
                createdAt: serverTimestamp()
            });

            const newBalance = type === "income" ? stats.walletBalance + amount : stats.walletBalance - amount;
            const newScore = Math.min(stats.trustScore + (type === "income" ? 2 : 0), 100);

            let newLevel = stats.level;
            if (newBalance > 1000 && stats.level < 2) newLevel = 2;
            if (newBalance > 5000 && stats.level < 3) newLevel = 3;

            await updateDoc(doc(db, "users", user.uid), {
                stats: {
                    trustScore: newScore,
                    level: newLevel,
                    walletBalance: newBalance
                }
            });

        } catch (error) {
            console.error("Error adding transaction:", error);
        }
    };

    if (authLoading || isLoading) {
        return (
            <div className="flex h-screen items-center justify-center pt-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!isRegistered) {
        return (
            <div className="flex flex-col min-h-screen items-center justify-center p-6 pt-24 space-y-8 animate-in fade-in duration-500 max-w-lg mx-auto">
                <div className="space-y-4 text-center relative z-10">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl shadow-xl shadow-blue-500/20 flex items-center justify-center mb-6">
                        <Wallet className="h-10 w-10 text-white" />
                    </div>

                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Formalize Your Work
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Create your digital identity. Get recognized. Get credit.
                    </p>
                </div>

                <Card className="w-full border-border/50 bg-secondary/20 backdrop-blur-sm">
                    <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Occupation / Trade</label>
                            <Input
                                placeholder="e.g. Street Vendor, Driver..."
                                value={occupation}
                                onChange={e => setOccupation(e.target.value)}
                                className="bg-background/50 border-white/10"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium ml-1">Phone Number</label>
                            <Input
                                placeholder="+91 98765 43210"
                                type="tel"
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                className="bg-background/50 border-white/10"
                            />
                        </div>
                        <Button
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold mt-4 h-11"
                            onClick={handleRegister}
                            disabled={!phone || !occupation}
                        >
                            Generate NEIG ID
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pt-20 pb-10 px-4 md:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Worker Dashboard</h1>
                        <p className="text-muted-foreground mt-1 text-sm md:text-base">
                            Welcome back, {user?.displayName}. Here is your financial overview.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-secondary/50 px-4 py-2 rounded-full border border-white/5">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="font-medium text-primary-foreground">{occupation}</span>
                        <span className="text-muted-foreground mx-1">•</span>
                        <span className="text-muted-foreground">ID: #{user?.uid.slice(0, 5).toUpperCase()}</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {/* Wallet Card */}
                    <Card className="col-span-1 md:col-span-2 bg-gradient-to-br from-blue-900/40 to-indigo-950/40 border-blue-500/10">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-blue-100">Total Net Worth</CardTitle>
                            <DollarSign className="h-4 w-4 text-blue-300" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-white">₹{stats.walletBalance.toLocaleString()}</div>
                            <p className="text-xs text-blue-300/80 mt-1">
                                +20.1% from last month
                            </p>
                        </CardContent>
                    </Card>

                    {/* Trust Score */}
                    <Card className="bg-secondary/20 border-white/5">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Trust Score</CardTitle>
                            <Activity className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold flex items-baseline gap-1">
                                {stats.trustScore}
                                <span className="text-sm text-muted-foreground font-normal">/ 100</span>
                            </div>
                            <div className="w-full bg-secondary mt-3 h-2 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500 transition-all duration-500 ease-out"
                                    style={{ width: `${stats.trustScore}%` }}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">Excellent standing</p>
                        </CardContent>
                    </Card>

                    {/* Level */}
                    <Card className="bg-secondary/20 border-white/5">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Growth Tier</CardTitle>
                            <Award className="h-4 w-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Level {stats.level}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Next milestone: ₹5,000 balance
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Area */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                    {/* Quick Actions (Sidebar on desktop) */}
                    <Card className="col-span-1 md:col-span-2 lg:col-span-2 bg-secondary/10 border-white/5 h-fit">
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <Button
                                className="h-auto py-4 flex flex-col items-start gap-1 bg-green-600/10 text-green-500 hover:bg-green-600/20 hover:text-green-400 border border-green-600/20"
                                variant="outline"
                                onClick={() => addTransaction('income')}
                            >
                                <div className="flex items-center w-full justify-between">
                                    <span className="font-semibold text-lg">Log Income</span>
                                    <Plus className="h-5 w-5" />
                                </div>
                                <span className="text-xs opacity-80">Record daily wages or sales</span>
                            </Button>

                            <Button
                                className="h-auto py-4 flex flex-col items-start gap-1 bg-red-600/10 text-red-500 hover:bg-red-600/20 hover:text-red-400 border border-red-600/20"
                                variant="outline"
                                onClick={() => addTransaction('expense')}
                            >
                                <div className="flex items-center w-full justify-between">
                                    <span className="font-semibold text-lg">Log Expense</span>
                                    <TrendingDown className="h-5 w-5" />
                                </div>
                                <span className="text-xs opacity-80">Record inventory or personal costs</span>
                            </Button>

                            <div className="mt-4 pt-4 border-t border-border/50">
                                <h4 className="text-sm font-medium mb-3 text-muted-foreground">Available Benefits</h4>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                        <div className="flex items-center gap-2">
                                            <Shield className="h-4 w-4 text-blue-400" />
                                            <span className="text-sm">Insurance</span>
                                        </div>
                                        {stats.level >= 2 ? (
                                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">Lvl 2+</span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                        <div className="flex items-center gap-2">
                                            <Wallet className="h-4 w-4 text-amber-400" />
                                            <span className="text-sm">Micro-Credit</span>
                                        </div>
                                        {stats.level >= 3 ? (
                                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                                        ) : (
                                            <span className="text-xs text-muted-foreground">Lvl 3+</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Transactions Ledger */}
                    <Card className="col-span-1 md:col-span-2 lg:col-span-5 border-white/5 bg-secondary/5">
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-0">
                                {transactions.length === 0 ? (
                                    <div className="text-center py-12 text-muted-foreground">
                                        <Wallet className="h-12 w-12 mx-auto mb-3 opacity-20" />
                                        <p>No transactions yet.</p>
                                        <p className="text-sm">Start logging your work to build credit.</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-border/40">
                                        {transactions.map((tx) => (
                                            <div key={tx.id} className="flex items-center justify-between py-4 px-2 hover:bg-white/5 transition-colors rounded-lg -mx-2">
                                                <div className="flex items-center gap-4">
                                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center border border-white/5 ${tx.type === "income" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                                                        {tx.type === "income" ? <ArrowUpRight className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-sm text-foreground">{tx.title}</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {tx.date?.seconds ? new Date(tx.date.seconds * 1000).toLocaleDateString(undefined, {
                                                                weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                                            }) : 'Processing...'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className={`font-mono font-medium ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}>
                                                    {tx.type === "income" ? "+" : "-"} ₹{tx.amount.toLocaleString()}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
