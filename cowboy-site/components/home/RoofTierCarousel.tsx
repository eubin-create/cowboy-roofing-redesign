"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, ShieldCheck, ArrowRight } from "lucide-react";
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
        description: "Reliable protection that doesn't break the bank. Perfect for rentals or short-term ownership.",
        material: "Standard Architectural Shingles",
        price: "$12,500+",
        warranty: "30-Year Material / 5-Year Labor",
        color: "bg-blue-500",
        image: goodImage,
        icon: <Zap className="w-6 h-6" />,
        features: [
            "110 MPH Wind Rating",
            "Class A Fire Rating",
            "Budget-Friendly",
            "Synthetic Underlayment"
        ]
    },
    {
        level: "BETTER",
        name: "The Houston Standard",
        description: "Our #1 most popular system. Enhanced durability and curb appeal for the typical Texas storm season.",
        material: "GAF Timberline® HDZ Lifetime Shingles",
        price: "$15,800+",
        warranty: "50-Year Material / 25-Year Labor",
        color: "bg-accent",
        image: betterImage,
        icon: <Star className="w-6 h-6" />,
        featured: true,
        features: [
            "GAF Master Elite Installation",
            "StainGuard Plus™ Algae Protection",
            "LayerLock™ Technology (130 MPH)",
            "Infinite Wind Warranty"
        ]
    },
    {
        level: "BEST",
        name: "The Ultimate Shield",
        description: "The 'Buy It Once' solution. Maximum energy efficiency and lifetime resistance to hurricane-force winds.",
        material: "F-Wave REVIA® or Stone Coated Steel",
        price: "$24,500+",
        warranty: "Lifetime Material / Lifetime Labor",
        color: "bg-primary",
        image: bestImage,
        icon: <ShieldCheck className="w-6 h-6" />,
        features: [
            "Class 4 Hail Resistance (Highest)",
            "Zero-Asphalt Synthetic Technology",
            "Hurricane-Proof Interlocking System",
            "Maximum Insurance Discounts"
        ]
    }
];

export function RoofTierCarousel() {
    return (
        <div className="container py-12">
            <div className="flex flex-col items-center text-center mb-12 space-y-4">
                <Badge variant="outline" className="border-accent text-accent font-black uppercase tracking-widest px-4 py-1">
                    Compare Systems
                </Badge>
                <h2 className="text-4xl md:text-5xl font-black font-display text-primary uppercase tracking-tighter">
                    Choose Your <span className="text-accent italic">Protection Level</span>
                </h2>
                <p className="max-w-2xl text-muted-foreground font-medium italic">
                    From reliable value to lifetime luxury, we've engineered three standard packages matched for the Houston climate.
                </p>
            </div>

            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                    {tiers.map((tier, index) => (
                        <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                            <div className="p-1">
                                <Card className={`relative h-full overflow-hidden border-2 transition-all duration-500 hover:shadow-2xl ${tier.featured ? 'border-accent shadow-xl scale-105 z-10' : 'border-primary/5 shadow-md'}`}>
                                    {tier.featured && (
                                        <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-bl-2xl">
                                            Most Popular
                                        </div>
                                    )}

                                    <div className={`h-48 relative overflow-hidden flex items-center justify-center`}>
                                        <Image
                                            src={tier.image}
                                            alt={tier.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className={`absolute inset-0 ${tier.color} opacity-40`} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                        <div className="relative text-white drop-shadow-2xl">
                                            {tier.icon}
                                        </div>
                                        <div className="absolute bottom-4 left-6">
                                            <Badge className="bg-white/90 text-primary font-black mb-1">{tier.level}</Badge>
                                            <h3 className="text-white font-black text-xl uppercase tracking-tighter leading-none">{tier.name}</h3>
                                        </div>
                                    </div>

                                    <CardContent className="p-8 space-y-6">
                                        <div className="space-y-2">
                                            <p className="text-primary/60 text-xs font-black uppercase tracking-widest">Starting Investment</p>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-3xl font-black text-primary font-display">{tier.price}</span>
                                                <span className="text-xs text-muted-foreground font-bold italic">Avg 25 SQ</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <p className="text-sm font-medium text-muted-foreground leading-relaxed italic">
                                                {tier.description}
                                            </p>
                                            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                                                <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest mb-1">Primary Material</p>
                                                <p className="text-sm font-bold text-primary">{tier.material}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            {tier.features.map((feature, i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <Check className={`w-4 h-4 ${tier.featured ? 'text-accent' : 'text-primary/40'}`} />
                                                    <span className="text-xs font-bold text-primary/80 uppercase tracking-tight">{feature}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="pt-4 border-t border-primary/5">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-[10px] font-black text-primary/40 uppercase tracking-widest">Warranty Protection</span>
                                                <ShieldCheck className="w-4 h-4 text-accent" />
                                            </div>
                                            <p className="text-xs font-black text-primary uppercase">{tier.warranty}</p>
                                        </div>

                                        <Button className={`w-full font-black uppercase tracking-widest h-12 ${tier.featured ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}`} asChild>
                                            <Link href="/contact">Get {tier.level} Details <ArrowRight className="ml-2 w-4 h-4" /></Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="hidden md:flex justify-center gap-4 mt-8">
                    <CarouselPrevious className="relative translate-y-0 left-0 border-primary/10 text-primary" />
                    <CarouselNext className="relative translate-y-0 right-0 border-primary/10 text-primary" />
                </div>
            </Carousel>
        </div>
    );
}
