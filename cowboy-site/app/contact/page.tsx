import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { ContactForm } from "@/components/contact/ContactForm";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { WhatHappensNext } from "@/components/home/WhatHappensNext";

export const metadata: Metadata = {
    title: "Contact Cowboy Roofing | Houston's Virtual-First Roofers",
    description: "Ready for a new roof? Contact Houston's trusted virtual-first roofing team. Get your aerial estimate virtually instantly or schedule a phone consultation.",
};

export default function ContactPage() {
    return (
        <Layout>
            <section className="py-24 bg-white relative">
                <div className="container">
                    <div className="text-center space-y-6 mb-20">
                        <Badge className="bg-[#b3191d] text-white rounded-none px-6 py-2 uppercase tracking-[0.2em] font-black italic">
                            Fast Response Guaranteed
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter leading-none">
                            Let's Talk <span className="text-[#b3191d] italic">Precision.</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            No salespeople. No pressure. Just expert advice and transparent pricing for your Houston home.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
                        {/* Main Contact Section */}
                        <div className="lg:col-span-3 space-y-12">
                            <div className="p-8 bg-primary/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm mb-12 italic">
                                <p className="text-xl font-bold text-primary leading-relaxed">
                                    We respond to all Houston roofing inquiries virtually instantly during business hours.
                                    Fill out the form below to receive your satellite aerial measurement and ballpark pricing range.
                                </p>
                            </div>
                            <ContactForm />
                        </div>

                        {/* Sidebar Info */}
                        <div className="lg:col-span-2 space-y-10 lg:sticky lg:top-24">
                            <div className="p-10 bg-[#0a2240] rounded-3xl text-white shadow-2xl space-y-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -rotate-45 translate-x-12 -translate-y-12" />
                                <h2 className="text-3xl font-black font-display uppercase tracking-tight italic text-accent">Office Details</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <Phone className="w-6 h-6 text-accent shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Call/Text</p>
                                            <p className="text-xl font-black">(713) 555-0123</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Mail className="w-6 h-6 text-accent shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Email</p>
                                            <p className="text-xl font-black">estimates@cowboyroofing.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <MapPin className="w-6 h-6 text-accent shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Headquarters</p>
                                            <p className="text-gray-300 font-bold leading-snug">123 Main Street<br />Houston, TX 77007</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Clock className="w-6 h-6 text-accent shrink-0" />
                                        <div>
                                            <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">Operations</p>
                                            <p className="text-gray-300 font-bold leading-snug">Mon — Fri: 8AM - 6PM<br />Emergency: 24/7</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 border-2 border-primary/5 rounded-3xl space-y-6">
                                <h3 className="text-xl font-black font-display uppercase tracking-tight text-primary">Trust Pillars</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary/70">
                                        <ShieldCheck className="w-5 h-5 text-accent" />
                                        Fully Licensed & Insured
                                    </div>
                                    <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary/70">
                                        <ShieldCheck className="w-5 h-5 text-accent" />
                                        10-Year Workmanship Warranty
                                    </div>
                                    <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-primary/70">
                                        <ShieldCheck className="w-5 h-5 text-accent" />
                                        Storm Damage Experts
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <WhatHappensNext />
        </Layout>
    );
}
