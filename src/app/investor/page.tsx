import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BarChart3, Globe2, Users2, Building } from "lucide-react";
import { RequestAccessModal } from "@/components/RequestAccessModal";
import { Button } from "@/components/ui/button";

export default function InvestorPage() {
    return (
        <div className="min-h-screen bg-black text-foreground">
            {/* Header / Nav */}
            <header className="px-4 lg:px-6 h-14 flex items-center border-b border-border/40 fixed w-full bg-black/80 backdrop-blur-md z-50">
                <Link className="flex items-center justify-center gap-2 font-bold text-xl" href="/">
                    <ArrowLeft className="h-5 w-5 text-gray-400" />
                    <span>Back to NEIG</span>
                </Link>
            </header>

            <main className="pt-14">
                {/* Hero Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/growth-planning.png"
                            alt="Growth Planning Background"
                            fill
                            className="object-cover opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    </div>

                    <div className="container px-4 md:px-6 relative z-10 text-center">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500 pb-2">
                            Capital for Inclusion
                        </h1>
                        <p className="mx-auto max-w-[800px] text-gray-300 md:text-xl lg:text-2xl mt-4">
                            Deploying institutional capital into the high-growth informal sector. <br />
                            Data-driven returns. Sovereign-backed security.
                        </p>
                        <div className="mt-8">
                            <RequestAccessModal>
                                <button className="inline-flex h-11 items-center justify-center rounded-full bg-white text-black px-8 py-2 text-sm font-bold shadow-lg transition-transform hover:scale-105">
                                    Request Access
                                </button>
                            </RequestAccessModal>
                        </div>
                    </div>
                </section>

                {/* Growth Strategy Section */}
                <section className="w-full py-16 md:py-24 bg-zinc-950">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                                <Image
                                    src="/images/growth-planning.png"
                                    alt="Predictive Modeling"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="space-y-4">
                                <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400">
                                    <BarChart3 className="mr-2 h-4 w-4" />
                                    Growth Strategy
                                </div>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Unlocking the $10T Informal Economy</h2>
                                <p className="text-gray-400 text-lg">
                                    Our proprietary AI models analyze real-time transaction data from millions of workers to identify high-yield credit opportunities. We turn invisible economic activity into investable assets.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Leadership Section */}
                <section className="w-full py-16 md:py-24 bg-black">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-12 lg:grid-cols-2 lg:grid-flow-col-dense items-center">
                            <div className="space-y-4 lg:col-start-2">
                                <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm font-medium text-purple-400">
                                    <Globe2 className="mr-2 h-4 w-4" />
                                    Visionary Leadership
                                </div>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Steering the Future of Finance</h2>
                                <p className="text-gray-400 text-lg">
                                    &quot;We are not just building a platform; we are constructing the digital infrastructure for the next century of global economic growth. The grid connects capital to capability.&quot;
                                </p>
                                <p className="font-semibold text-white">- CEO, National Economic Inclusion Grid</p>
                            </div>
                            <div className="relative aspect-[4/5] lg:col-start-1 w-full max-w-[400px] mx-auto overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                                <Image
                                    src="/images/ceo-vision.png"
                                    alt="Visionary CEO"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Social Impact Section */}
                <section className="w-full py-16 md:py-24 bg-zinc-950">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-12 lg:grid-cols-2 items-center">
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                                <Image
                                    src="/images/people-inclusion.png"
                                    alt="Social Impact"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="space-y-4">
                                <div className="inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
                                    <Users2 className="mr-2 h-4 w-4" />
                                    Social ROI
                                </div>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Impact at Scale</h2>
                                <p className="text-gray-400 text-lg">
                                    Your investments do more than generate returns—they secure social safety nets, healthcare, and insurance for millions. This is capital with a conscience and a multiplier effect.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Government Section */}
                <section className="w-full py-16 md:py-24 bg-black">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-12 lg:grid-cols-2 lg:grid-flow-col-dense items-center">
                            <div className="space-y-4 lg:col-start-2">
                                <div className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-400">
                                    <Building className="mr-2 h-4 w-4" />
                                    Sovereign Partnership
                                </div>
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Backed by Digital Governance</h2>
                                <p className="text-gray-400 text-lg">
                                    The NEIG is a public-private partnership secured by state-of-the-art digital governance protocols. Stability, transparency, and regulatory compliance are hardcoded into the grid.
                                </p>
                            </div>
                            <div className="relative aspect-video lg:col-start-1 w-full overflow-hidden rounded-xl border border-white/10 shadow-2xl">
                                <Image
                                    src="/images/digital-govt.png"
                                    alt="Digital Government"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA / Footer */}
                <section className="w-full py-12 border-t border-border bg-zinc-900 text-center">
                    <h3 className="text-2xl font-bold text-white mb-6">Ready to deploy capital?</h3>
                    <RequestAccessModal>
                        <Button className="inline-flex h-11 items-center justify-center rounded-md bg-indigo-600 px-8 py-2 text-sm font-bold text-white shadow transition-colors hover:bg-indigo-700">
                            Contact Institutional Sales
                        </Button>
                    </RequestAccessModal>
                </section>
            </main>
        </div>
    );
}
