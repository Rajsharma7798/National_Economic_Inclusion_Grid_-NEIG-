"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RequestAccessModal } from "@/components/RequestAccessModal";

export function HeroActions() {
    const { user, signInWithGoogle, loading } = useAuth();
    const router = useRouter();
    const [authLoading, setAuthLoading] = useState(false);

    const handleWorkerJoin = async () => {
        if (loading) return; // Wait for initial auth load

        if (user) {
            router.push("/worker");
        } else {
            setAuthLoading(true);
            try {
                await signInWithGoogle();
                // We rely on the auth state change to trigger elsewhere, but 
                // typically we want to push after successful sign in.
                // However, state update in context might be slightly delayed.
                // For better UX, we can just push immediately as firebase has cached the token by now.
                router.push("/worker");
            } catch (error) {
                console.error("Login failed", error);
            } finally {
                setAuthLoading(false);
            }
        }
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
                onClick={handleWorkerJoin}
                disabled={authLoading}
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md bg-blue-600 px-8 text-base font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
            >
                {authLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Join as Worker <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {/* The Private Institutions button now opens the Request Access Modal directly if desired, 
                or links to page. User asked to 'fix the ... request access' so linking to the page 
                where request access is the main CTA is good, OR we could make this button open the modal directly for 'quick access'.
                Let's make it link to the page to show off the 'premium' landing page we built. 
            */}
            <Link
                href="/investor"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md bg-indigo-600 px-8 text-base font-medium text-white shadow transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500"
            >
                Private Institutions
            </Link>
            <Link
                href="/admin"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-md border border-blue-500/30 bg-blue-950/20 px-8 text-base font-medium text-blue-400 shadow-sm transition-colors hover:bg-blue-900/40 hover:text-blue-300 backdrop-blur-sm"
            >
                Policy Dashboard
            </Link>
        </div>
    );
}
