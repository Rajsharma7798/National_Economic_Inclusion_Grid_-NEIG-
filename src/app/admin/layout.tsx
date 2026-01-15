import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "NEIG Policy Dashboard",
    description: "Government oversight and policy simulation",
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-background text-foreground flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col">
                <div className="p-6 border-b border-border">
                    <h2 className="font-bold text-xl tracking-tight">NEIG Admin</h2>
                    <p className="text-xs text-muted-foreground">Ministry of Finance</p>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {["Dashboard", "Heatmap Analysis", "Policy Simulator", "Bank Integrations", "Reports"].map((item, i) => (
                        <div
                            key={item}
                            className={`px-4 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${i === 0 ? "bg-primary text-primary-foreground shadow" : "hover:bg-accent text-muted-foreground hover:text-foreground"}`}
                        >
                            {item}
                        </div>
                    ))}
                </nav>
                <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">JD</div>
                        <div>
                            <p className="text-sm font-medium">John Doe</p>
                            <p className="text-xs text-muted-foreground">Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 border-b border-border flex items-center px-6 justify-between bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                    <h1 className="font-semibold text-lg">National Overview</h1>
                    <div className="flex items-center gap-4">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-muted-foreground">System Operational</span>
                    </div>
                </header>
                <div className="p-6">
                    {children}
                </div>
            </main>
        </div>
    )
}
