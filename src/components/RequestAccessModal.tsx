"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface RequestAccessModalProps {
    children?: React.ReactNode;
    defaultOpen?: boolean;
}

export function RequestAccessModal({ children }: RequestAccessModalProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            organization: formData.get("organization"),
            reason: formData.get("reason"),
            type: "institutional_access_request",
            status: "pending",
            createdAt: serverTimestamp(),
        };

        try {
            await addDoc(collection(db, "access_requests"), data);
            setSubmitted(true);
            setTimeout(() => {
                setOpen(false);
                setSubmitted(false);
            }, 3000);
        } catch (error) {
            console.error("Error submitting request:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                {submitted ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                            <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-center">Request Received</h3>
                        <p className="text-center text-sm text-gray-400">Our Institutional Sales team will contact you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>Request Institutional Access</DialogTitle>
                            <DialogDescription>
                                Join the network of accredited investors and hedge funds powering the NEIG.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" name="name" placeholder="John Doe" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Work Email</Label>
                                <Input id="email" name="email" type="email" placeholder="john@hedgefund.com" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="organization">Organization</Label>
                                <Input id="organization" name="organization" placeholder="Acme Capital" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="reason">Investment Focus</Label>
                                <Textarea id="reason" name="reason" placeholder="Briefly describe your investment thesis..." />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={loading} className="w-full">
                                {loading ? "Submitting..." : "Submit Request"}
                            </Button>
                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
