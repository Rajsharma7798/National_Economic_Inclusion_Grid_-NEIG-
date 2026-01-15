"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, DollarSign, Activity, AlertTriangle, Play, Pause, RefreshCw } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const data = [
    { name: 'Jan', registered: 4000, active: 2400 },
    { name: 'Feb', registered: 3000, active: 1398 },
    { name: 'Mar', registered: 2000, active: 9800 },
    { name: 'Apr', registered: 2780, active: 3908 },
    { name: 'May', registered: 1890, active: 4800 },
    { name: 'Jun', registered: 2390, active: 3800 },
    { name: 'Jul', registered: 3490, active: 4300 },
]

export default function AdminPage() {
    const [taxRate, setTaxRate] = useState(1.5)
    const [compliance, setCompliance] = useState(85)

    // Simulation Logic
    const handleTaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rate = parseFloat(e.target.value)
        setTaxRate(rate)
        // Simple inverse correlation simulation
        setCompliance(Math.max(40, 100 - (rate * 8)))
    }

    return (
        <div className="space-y-6">

            {/* Admin Hero */}
            <div className="relative w-full h-[200px] rounded-xl overflow-hidden mb-6 border border-white/10 shadow-2xl">
                <Image
                    src="/images/admin-control.png"
                    alt="Policy Command Center"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center px-8">
                    <h1 className="text-4xl font-bold text-white tracking-tighter shadow-black drop-shadow-lg">
                        National Policy Command
                    </h1>
                    <p className="text-gray-200 mt-2 max-w-lg drop-shadow-md font-medium">
                        Real-time oversight of the economic grid. Monitor inclusion rates, tax compliance, and GDP growth simulations.
                    </p>
                </div>
            </div>

            {/* Metrics Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard title="Total Registered" value="1,240,593" change="+12.5%" icon={Users} />
                <MetricCard title="Informal GDP (Est)" value="$4.2B" change="+2.1%" icon={Activity} />
                <MetricCard title="Tax Base Added" value="45,000" change="+8.4%" icon={DollarSign} />
                <MetricCard title="Risk Flags" value="128" change="-1.2%" icon={AlertTriangle} warning />
            </div>

            <div className="grid gap-6 md:grid-cols-7">

                {/* Main Chart Section */}
                <div className="col-span-4 space-y-6">
                    <Card className="h-[400px]">
                        <CardHeader>
                            <CardTitle>Inclusion Growth</CardTitle>
                            <CardDescription>Monthly registration vs active users</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[320px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                    <XAxis dataKey="name" stroke="#888" />
                                    <YAxis stroke="#888" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Area type="monotone" dataKey="registered" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReg)" />
                                    <Area type="monotone" dataKey="active" stroke="#10b981" fillOpacity={1} fill="url(#colorReg)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Policy Simulator */}
                <div className="col-span-3">
                    <Card className="h-full border-primary/20 bg-primary/5">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Policy Simulator (AI Agent)</CardTitle>
                                    <CardDescription>Predict tax compliance outcomes</CardDescription>
                                </div>
                                <div className="p-2 bg-primary/10 rounded-full animate-pulse">
                                    <RefreshCw className="h-4 w-4 text-primary" />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="space-y-4">
                                <div className="flex justify-between">
                                    <label className="text-sm font-medium">Proposed Tax Rate</label>
                                    <span className="font-bold text-primary">{taxRate}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="10"
                                    step="0.1"
                                    value={taxRate}
                                    onChange={handleTaxChange}
                                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>0% (Subsidy)</span>
                                    <span>10% (High Tax)</span>
                                </div>
                            </div>

                            <div className="p-4 bg-background/50 rounded-lg border border-border">
                                <h4 className="text-sm font-semibold mb-2 text-center">AI Prediction Result</h4>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-400">Compliance Rate</span>
                                    <span className={`font-bold ${compliance > 80 ? 'text-green-500' : 'text-red-500'}`}>{compliance.toFixed(1)}%</span>
                                </div>
                                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ${compliance > 80 ? 'bg-green-500' : 'bg-red-500'}`}
                                        style={{ width: `${compliance}%` }}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mt-3">
                                    {compliance > 80
                                        ? "Safe Zone: Vendors likely to pay voluntarily."
                                        : "Danger Zone: High risk of black market reversion."}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <Button className="flex-1" variant="default"><Play className="h-4 w-4 mr-2" /> Apply Policy</Button>
                                <Button variant="outline" onClick={() => { setTaxRate(1.5); setCompliance(85); }}>Reset</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Heatmap Section Mock */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="col-span-2 min-h-[300px] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+Delhi&zoom=12&size=600x300&style=feature:all|element:all|saturation:-100|lightness:-100|visibility:simplified&sensor=false&key=')] bg-cover bg-center opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                    {/* Fake Heatmap Dots */}
                    <div className="absolute top-1/2 left-1/3 h-24 w-24 bg-red-500/30 blur-xl rounded-full animate-pulse" />
                    <div className="absolute top-1/3 left-1/2 h-32 w-32 bg-yellow-500/20 blur-xl rounded-full animate-pulse delay-75" />
                    <div className="absolute bottom-1/3 right-1/4 h-16 w-16 bg-blue-500/30 blur-xl rounded-full animate-pulse delay-150" />

                    <CardHeader className="relative z-10">
                        <CardTitle>Live Activity Heatmap</CardTitle>
                        <CardDescription>Real-time transaction density in Metro Area</CardDescription>
                    </CardHeader>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Sector Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <SectorRow label="Street Food" percent={45} color="bg-orange-500" />
                            <SectorRow label="Transport/Taxi" percent={30} color="bg-blue-500" />
                            <SectorRow label="Household Services" percent={15} color="bg-purple-500" />
                            <SectorRow label="Construction" percent={10} color="bg-gray-500" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

function MetricCard({ title, value, change, icon: Icon, warning }: any) {
    return (
        <Card>
            <CardContent className="p-6 flex items-center justify-between space-y-0">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-2xl font-bold">{value}</h2>
                        <span className={`text-xs font-medium ${warning ? 'text-red-500' : 'text-green-500'}`}>{change}</span>
                    </div>
                </div>
                <div className={`p-3 rounded-full ${warning ? "bg-red-500/10 text-red-500" : "bg-primary/10 text-primary"}`}>
                    <Icon className="h-5 w-5" />
                </div>
            </CardContent>
        </Card>
    )
}

function SectorRow({ label, percent, color }: any) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-sm">
                <span>{label}</span>
                <span className="text-muted-foreground">{percent}%</span>
            </div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
            </div>
        </div>
    )
}
