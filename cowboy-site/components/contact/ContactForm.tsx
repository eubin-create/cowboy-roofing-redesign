"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const services = [
    "Roof Replacement",
    "Roof Repair",
    "Metal Roofing",
    "Emergency Repair",
    "Siding",
    "Windows",
    "Gutters",
];

const timeSlots = [
    "8:00 AM - 10:00 AM",
    "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM",
    "2:00 PM - 4:00 PM",
    "4:00 PM - 6:00 PM",
];

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            toast.success("Thank you! We'll be in touch within 24 hours.");
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                        id="firstName"
                        placeholder="John"
                        required
                        className="bg-white border-primary/20 focus:border-accent"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                        id="lastName"
                        placeholder="Doe"
                        required
                        className="bg-white border-primary/20 focus:border-accent"
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="(713) 555-0123"
                        required
                        className="bg-white border-primary/20 focus:border-accent"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="bg-white border-primary/20 focus:border-accent"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                    id="address"
                    placeholder="123 Main Street, Houston, TX"
                    required
                    className="bg-white border-primary/20 focus:border-accent"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label>Best Day for Estimate *</Label>
                    <Input
                        type="date"
                        required
                        className="bg-white border-primary/20 focus:border-accent"
                    />
                </div>
                <div className="space-y-2">
                    <Label>Best Time of Day *</Label>
                    <Select>
                        <SelectTrigger className="bg-white border-primary/20">
                            <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                            {timeSlots.map((slot) => (
                                <SelectItem key={slot} value={slot}>
                                    {slot}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label>Services Interested In</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                    {services.map((service) => (
                        <div key={service} className="flex items-center gap-2">
                            <Checkbox id={service} />
                            <Label
                                htmlFor={service}
                                className="text-sm font-bold text-primary/70 cursor-pointer"
                            >
                                {service}
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message">Additional Details</Label>
                <Textarea
                    id="message"
                    placeholder="Tell us more about your project..."
                    className="bg-white border-primary/20 min-h-[120px]"
                />
            </div>

            <div className="flex items-start gap-2">
                <Checkbox id="consent" required />
                <Label htmlFor="consent" className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight leading-tight">
                    I agree to receive text messages about my estimate. I can opt-out at any time.
                </Label>
            </div>

            <Button
                type="submit"
                variant="cta"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accent/90 text-white font-black uppercase tracking-widest h-14"
            >
                {isSubmitting ? "Submitting..." : "Get My 45-Min Estimate"}
            </Button>
        </form>
    );
}
