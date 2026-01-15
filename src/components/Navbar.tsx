"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Building2, LogOut, User as UserIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
    const { user, signInWithGoogle, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const routes = [
        { name: "Worker", path: "/worker" },
        { name: "Government", path: "/admin" },
        { name: "Investor", path: "/investor" },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex h-16 items-center border-b px-4 transition-all duration-300 backdrop-blur-md lg:px-6",
                scrolled
                    ? "border-border/40 bg-background/80"
                    : "border-transparent bg-transparent"
            )}
        >
            <div className="container mx-auto flex h-full items-center justify-between">
                <Link className="flex items-center justify-center gap-2 font-bold text-xl" href="/">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/20">
                        <Building2 className="h-5 w-5 text-white" />
                    </div>
                    <span className="hidden sm:inline-block bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
                        NEIG
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-1 mx-6">
                    {routes.map((route) => (
                        <Link
                            key={route.path}
                            href={route.path}
                            className={cn(
                                "px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-secondary/80 hover:text-primary",
                                pathname === route.path ? "bg-secondary text-primary" : "text-muted-foreground"
                            )}
                        >
                            {route.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex flex-col items-end">
                                <span className="text-sm font-medium leading-none">{user.displayName}</span>
                                <span className="text-xs text-muted-foreground">{user.email}</span>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 p-[2px]">
                                <div className="h-full w-full rounded-full bg-background overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`}
                                        alt="Avatar"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => logout()}
                                className="text-muted-foreground hover:text-red-400"
                            >
                                <LogOut className="h-5 w-5" />
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                onClick={() => signInWithGoogle()}
                                className="hidden sm:inline-flex"
                            >
                                Sign In
                            </Button>
                            <Button
                                onClick={() => signInWithGoogle()}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 border-0"
                            >
                                Get Started
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
