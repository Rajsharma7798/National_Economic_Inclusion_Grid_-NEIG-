import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, ShieldCheck, Wallet } from "lucide-react";
import { HeroActions } from "@/components/HeroActions";


export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-1">
                <section className="w-full py-24 md:py-32 lg:py-48 relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/un-flag-hero-bg.png"
                            alt="UN Flag Background"
                            fill
                            className="object-cover opacity-70"
                            priority
                        />
                        <div className="absolute inset-0 bg-black/50 bg-gradient-to-b from-black/20 to-black/80" />
                    </div>
                    <div className="container px-4 md:px-6 relative z-10">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <div className="space-y-4 mb-8">
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-white drop-shadow-md bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                                    National Economic Inclusion Grid
                                </h1>
                                <p className="mx-auto max-w-[800px] text-gray-200 md:text-xl drop-shadow-sm leading-relaxed">
                                    Bridging the Informal Economy through Data, AI, and Financial Incentives.<br />
                                    <span className="font-semibold text-blue-200">Visible data. Invisible enforcement.</span>
                                </p>
                            </div>
                            <HeroActions />
                        </div>
                    </div>
                </section>
                <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center space-y-4 text-center">
                                <div className="p-4 bg-primary/10 rounded-full">
                                    <Wallet className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-xl font-bold">Credit Access</h2>
                                <p className="text-gray-400">
                                    Unlock micro-loans and financial services by digitizing your daily transactions.
                                </p>
                            </div>
                            <div className="flex flex-col items-center space-y-4 text-center">
                                <div className="p-4 bg-primary/10 rounded-full">
                                    <ShieldCheck className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-xl font-bold">Social Security</h2>
                                <p className="text-gray-400">
                                    Gain access to insurance, healthcare, and government identity cards.
                                </p>
                            </div>
                            <div className="flex flex-col items-center space-y-4 text-center">
                                <div className="p-4 bg-primary/10 rounded-full">
                                    <Building2 className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-xl font-bold">National Growth</h2>
                                <p className="text-gray-400">
                                    Contributing to the formal economy helps build a stronger nation for everyone.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/5">
                    <div className="container px-4 md:px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                Empowering the Future
                            </h2>
                            <p className="mx-auto max-w-[700px] text-gray-400 mt-4 md:text-xl">
                                Connecting youth potential with global economic opportunities.
                            </p>
                        </div>
                        <div className="grid gap-8 md:grid-cols-3 items-center">
                            <div className="relative group overflow-hidden rounded-xl border border-border bg-card">
                                <div className="aspect-[4/3] w-full relative">
                                    <Image
                                        src="/images/youth-empowerment.png"
                                        alt="Youth Empowerment"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">Youth Empowerment</h3>
                                    <p className="text-sm text-gray-400">
                                        Providing digital tools and platforms for the next generation to thrive in the formal economy.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group overflow-hidden rounded-xl border border-border bg-card">
                                <div className="aspect-[4/3] w-full relative">
                                    <Image
                                        src="/images/world-economy-grid.png"
                                        alt="World Economy Grid"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">Global Integration</h3>
                                    <p className="text-sm text-gray-400">
                                        Seamlessly connecting local informal sectors with the macroscopic world economic grid.
                                    </p>
                                </div>
                            </div>
                            <div className="relative group overflow-hidden rounded-xl border border-border bg-card">
                                <div className="aspect-[4/3] w-full relative">
                                    <Image
                                        src="/images/sdg-8.png"
                                        alt="UN SDG 8"
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">UN SDG 8 Goal</h3>
                                    <p className="text-sm text-gray-400">
                                        Promoting sustained, inclusive and sustainable economic growth, full and productive employment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border">
                <p className="text-xs text-gray-400">© 2026 NEIG. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4" href="/terms">
                        Terms of Service
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4" href="/privacy">
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    );
}
