export default function WorkerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-black w-full">
            {children}
        </div>
    )
}
