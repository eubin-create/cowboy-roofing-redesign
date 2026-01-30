"use client";

import { motion } from "framer-motion";
import { Mail, ZoomIn, FileText, CheckCircle } from "lucide-react";

const steps = [
    {
        icon: <Mail className="w-6 h-6" />,
        title: "Instant Confirmation",
        description: "You'll receive a summary of your request and a link to upload photos if you have them (not required)."
    },
    {
        icon: <ZoomIn className="w-6 h-6" />,
        title: "Aerial Analysis",
        description: "Our team runs your address through our satellite engine. No climbing, no doorbell ringing, no disruption."
    },
    {
        icon: <FileText className="w-6 h-6" />,
        title: "Transparent Results",
        description: "Within an hour, we'll email you a detailed price range and product comparison guide."
    },
    {
        icon: <CheckCircle className="w-6 h-6" />,
        title: "You Decide",
        description: "No follow-up pressure. If you like the numbers, you can schedule a 15-min call to finalize details."
    }
];

export function WhatHappensNext() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <span className="text-accent font-black uppercase tracking-[0.2em] text-xs px-4 py-1.5 bg-accent/5 rounded-full border border-accent/10">
                            The Trust Journey
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-primary uppercase font-display tracking-tight">
                            What Happens <span className="text-accent italic">After You Submit?</span>
                        </h2>
                        <p className="text-lg text-muted-foreground italic">
                            We've eliminated the "form fear." Here is exactly how we respect your time.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative p-6 rounded-2xl border border-primary/5 hover:border-accent/20 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all mb-6">
                                    {step.icon}
                                </div>
                                <h3 className="text-lg font-black text-primary uppercase mb-2 tracking-tight">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 -right-4 w-8 h-[2px] bg-primary/5" />
                                )}
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-16 p-8 rounded-[2rem] bg-secondary/30 border border-primary/5 text-center">
                        <p className="text-sm font-bold text-primary italic uppercase tracking-widest">
                            "The #1 goal is to give you control. No sales pitch, just precision data."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
