import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ScrollText } from "lucide-react";

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-black text-foreground">
            <header className="px-4 lg:px-6 h-14 flex items-center border-b border-border/40 fixed w-full bg-black/80 backdrop-blur-md z-50">
                <Link className="flex items-center justify-center gap-2 font-bold text-xl" href="/">
                    <ArrowLeft className="h-5 w-5 text-gray-400" />
                    <span>Back to NEIG</span>
                </Link>
            </header>

            <main className="pt-14">
                <section className="w-full py-12 md:py-24 relative overflow-hidden flex items-center justify-center min-h-[400px]">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/legal-abstract.png"
                            alt="Legal Background"
                            fill
                            className="object-cover opacity-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    </div>

                    <div className="container px-4 md:px-6 relative z-10 text-center">
                        <div className="mx-auto w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center backdrop-blur-md mb-6 border border-yellow-500/30">
                            <ScrollText className="h-8 w-8 text-yellow-400" />
                        </div>
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-white pb-2">
                            Terms of Service
                        </h1>
                        <p className="mx-auto max-w-[700px] text-gray-300 md:text-xl mt-4">
                            Governing the digital interaction between informal workers, institutions, and the state.
                        </p>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 bg-zinc-950">
                    <div className="container px-4 md:px-6 max-w-4xl space-y-8 text-gray-300">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
                            <p>By accessing the National Economic Inclusion Grid (NEIG), you agree to be bound by these Terms of Service and all applicable laws and regulations governing digital economic participation.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">2. Digital Identity & Privacy</h2>
                            <p>Your participation creates a secure digital identity. We value your privacy and data sovereignty. All personal data is encrypted and managed according to our Privacy Policy.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">3. Economic Participation</h2>
                            <p>NEIG provides a platform for informal workers to access formal financial services. We facilitate connections but are not a bank. Credit decisions are made by participating financial institutions.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">4. Institutional Access</h2>
                            <p>Private institutions accessing the grid must adhere to strict regulatory compliance regarding data usage and fair lending practices.</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
