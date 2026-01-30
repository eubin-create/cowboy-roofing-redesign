"use client";

import * as React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, ShieldCheck, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

import goodImage from "@/public/assets/gutters-service.jpg";
import betterImage from "@/public/assets/roof-repair.jpg";
import bestImage from "@/public/assets/metal-roofing.jpg";

const tiers = [
    {
        level: "GOOD",
        name: "The Value Pro",
        subtitle: "Professional Protection",
        description: "Reliable protection that doesn't break the bank. Perfect for rentals or short-term ownership.",
        material: "Standard Architectural Shingles",
        price: "$12,500+",
        monthly: "From $199/mo",
        warranty: "30-Year Material / 5-Year Labor",
        color: "bg-blue-600/10",
        image: goodImage,
        icon: <Zap className="w-6 h-6 text-blue-600" />,
        features: [
            "110 MPH Wind Rating",
            "Class A Fire Rating",
            "CertainTeed Landmark Shingles",
            "Synthetic Underlayment"
        ],
        action: "Get Good Details"
    },
    {
        level: "BETTER",
        name: "The Houston Standard",
        subtitle: "Impact Resistant System",
        description: "Our #1 most popular system. Enhanced durability and curb appeal for the typical Texas storm season.",
        material: "GAF Timberline® HDZ Lifetime Shingles",
        price: "$15,800+",
        monthly: "From $249/mo",
        warranty: "50-Year Material / 25-Year Labor",
        color: "bg-accent/10",
        image: betterImage,
        icon: <Star className="w-6 h-6 text-accent" />,
        featured: true,
        features: [
            "GAF Master Elite Installation",
            "StainGuard Plus™ Algae Protection",
            "LayerLock™ Technology (130 MPH)",
            "Class 3 or 4 Hail Resistance"
        ],
        action: "Lock In My Range"
    },
    {
        level: "BEST",
        name: "The Ultimate Shield",
        subtitle: "Luxury / Lifetime Metal",
        description: "The 'Buy It Once' solution. Maximum energy efficiency and lifetime resistance to hurricane-force winds.",
        material: "F-Wave REVIA® or Stone Coated Steel",
        price: "$24,500+",
        monthly: "From $399/mo",
        warranty: "Lifetime Material / Lifetime Labor",
        color: "bg-primary/10",
        image: bestImage,
        icon: <ShieldCheck className="w-6 h-6 text-primary" />,
        features: [
            "Lifetime Non-Prorated Warranty",
            "Zero-Asphalt Synthetic Technology",
            "Hurricane-Proof Interlocking System",
            "Maximum Insurance Discounts"
        ],
        action: "Explore Luxury"
    }
];

export function PricingEngine() {
    return (
        <section className="py-32 bg-white relative overflow-hidden" id="pricing">
            <div className="container relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
                    <Badge className="bg-primary hover:bg-primary text-white font-black px-6 py-2 uppercase tracking-[0.2em] rounded-none">
                        Transparent Pricing Engine
                    </Badge>
                    <h2 className="text-5xl md:text-7xl font-black font-display text-primary uppercase tracking-tighter">
                        Good, Better, <span className="text-accent italic">Forever.</span>
                    </h2>
                    <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto italic">
                        "The smartest way to buy a roof in Texas." We've simplified thousands of variables into three high-performance systems. Choose your protection level.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {tiers.map((tier) => (
                        <Card
                            key={tier.name}
                            className={`relative flex flex-col h-full transition-all duration-500 hover:shadow-[0_40px_80px_rgba(10,34,64,0.15)] border-2 ${tier.featured ? "border-accent shadow-2xl md:scale-105 z-20" : "border-primary/10 shadow-sm"} rounded-[2.5rem] overflow-hidden group bg-white`}
                        >
                            {tier.featured && (
                                <div className="bg-accent text-white px-8 py-3 font-black text-[10px] uppercase tracking-widest shadow-lg italic text-center">
                                    Cowboy's Choice • Most Popular in Houston
                                </div>
                            )}

                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={tier.image}
                                    alt={tier.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                                <div className="absolute bottom-6 left-8 flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                                        {tier.icon}
                                    </div>
                                    <div>
                                        <Badge className="bg-white/20 hover:bg-white/20 text-white backdrop-blur-md mb-1 font-black uppercase text-[10px] border-white/20">{tier.level}</Badge>
                                        <h3 className="text-2xl font-black text-white uppercase tracking-tight font-display italic">{tier.name}</h3>
                                    </div>
                                </div>
                            </div>

                            <CardHeader className="p-8 pb-4">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-accent uppercase tracking-widest">{tier.subtitle}</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-black text-primary font-display tracking-tighter italic">{tier.monthly}</span>
                                    </div>
                                    <p className="text-xs font-bold text-muted-foreground">Or {tier.price} Full Replacement</p>
                                </div>
                            </CardHeader>

                            <CardContent className="p-8 pt-4 flex-1 space-y-8">
                                <p className="text-sm font-medium text-muted-foreground leading-relaxed italic">
                                    {tier.description}
                                </p>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest border-b border-primary/5 pb-2">Included Features</p>
                                    <ul className="space-y-4">
                                        {tier.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3">
                                                <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5 border border-accent/20">
                                                    <Check className="w-3 h-3 text-accent" strokeWidth={4} />
                                                </div>
                                                <span className="text-xs font-black text-primary uppercase tracking-tight italic">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-6 border-t border-primary/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] font-black text-primary/40 uppercase tracking-widest italic">Protection Lock</span>
                                        <ShieldCheck className="w-4 h-4 text-accent" />
                                    </div>
                                    <p className="text-xs font-black text-primary uppercase italic">{tier.warranty}</p>
                                </div>
                            </CardContent>

                            <CardFooter className="p-8 pt-0">
                                <Button
                                    className={`w-full h-16 text-lg font-black uppercase tracking-widest rounded-2xl group-hover:scale-[1.02] transition-all shadow-xl ${tier.featured ? "bg-accent hover:bg-accent/90 text-white shadow-accent/20" : "bg-primary hover:bg-primary/95 text-white shadow-primary/20"}`}
                                    asChild
                                >
                                    <Link href="/contact" className="gap-2">
                                        {tier.action} <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="mt-20 text-center bg-primary p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 -rotate-45 translate-x-12 -translate-y-12" />
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 text-white relative z-10">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-3xl bg-accent flex items-center justify-center shadow-2xl shadow-accent/40 rotate-12">
                                <Info className="w-8 h-8 text-white" />
                            </div>
                            <div className="text-left">
                                <span className="text-3xl font-black font-display uppercase tracking-tight italic block leading-none">The Precision Guarantee</span>
                                <span className="text-accent text-sm font-black uppercase tracking-widest">Included In Every Estimate</span>
                            </div>
                        </div>
                        <p className="text-gray-300 font-bold max-w-xl text-left border-l-4 border-accent pl-10 italic leading-relaxed">
                            Complete tear-off, full decking inspection, Ice & Water shield in all valleys, pipe boot replacement, and our signature magnetic debris sweep. No hidden fees. Just Texas-bred quality.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
