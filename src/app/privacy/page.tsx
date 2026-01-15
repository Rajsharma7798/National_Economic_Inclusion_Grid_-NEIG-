import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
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
                            src="/images/privacy-shield.png"
                            alt="Privacy Background"
                            fill
                            className="object-cover opacity-50"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    </div>

                    <div className="container px-4 md:px-6 relative z-10 text-center">
                        <div className="mx-auto w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-md mb-6 border border-blue-500/30">
                            <ShieldCheck className="h-8 w-8 text-blue-400" />
                        </div>
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-white pb-2">
                            Privacy Policy
                        </h1>
                        <p className="mx-auto max-w-[700px] text-gray-300 md:text-xl mt-4">
                            Your data sovereignty is the foundation of the grid. Secure. Encrypted. Yours.
                        </p>
                    </div>
                </section>

                <section className="w-full py-12 md:py-24 bg-zinc-950">
                    <div className="container px-4 md:px-6 max-w-4xl space-y-8 text-gray-300">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">1. Data Collection</h2>
                            <p>We collect minimal data necessary to establish your economic identity and facilitating financial services. This includes transaction logs, location data (for heatmap analytics), and user-provided profile information.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">2. Data Usage</h2>
                            <p>Your data is used to calculate Trust Scores and unlock benefits. Aggregated, anonymized data is used for national economic planning and policy simulation.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">3. Security Protocols</h2>
                            <p>We employ state-of-the-art encryption for data at rest and in transit. Access is strictly controlled via role-based authentication.</p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">4. User Rights</h2>
                            <p>You retain full ownership of your data. You may request a copy of your data or deletion of your account at any time, subject to legal retention requirements.</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
