"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Zap } from "lucide-react";

const brands = [
    {
        name: "GAF",
        status: "Master Elite® Contractor",
        description: "Only 2% of roofing contractors in North America have achieved GAF Master Elite® status.",
        features: ["Lifetime Warranties", "Master Elite Installation", "LayerLock™ Tech"]
    },
    {
        name: "F-Wave",
        status: "Authorized Installer",
        description: "Zero asphalt, Class 4 hail resistance, and hurricane interlocking technology.",
        features: ["Class 4 Hail Rating", "Commercial Grade", "Synthetic Tech"]
    },
    {
        name: "DECRA",
        status: "Stone Coated Steel",
        description: "The luxury of tile and slate with the legendary strength of steel.",
        features: ["50-Year Warranty", "Fire Resistance", "Premium Curb Appeal"]
    }
];

export function BrandShields() {
    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

            <div className="container relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                    <span className="text-accent font-black uppercase tracking-[0.2em] text-xs">Certified Excellence</span>
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase font-display tracking-tight">
                        We Only Install <span className="text-accent italic">Elite Performance</span> Brands
                    </h2>
                    <p className="text-lg text-white/70 italic leading-relaxed">
                        Your home deserves more than 'standard.' We partner with the world's leading manufacturers to provide lifetime protection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {brands.map((brand, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 hover:border-accent/50 transition-all duration-500 group relative"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform">
                                <Award className="w-12 h-12 text-white" />
                            </div>

                            <h3 className="text-3xl font-black text-white mb-1 uppercase tracking-tighter">{brand.name}</h3>
                            <p className="text-accent font-black text-[10px] uppercase tracking-[0.3em] mb-6">{brand.status}</p>

                            <p className="text-white/60 text-sm mb-8 leading-relaxed italic">
                                "{brand.description}"
                            </p>

                            <div className="space-y-3">
                                {brand.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                                            <ShieldCheck className="w-3 h-3 text-white" />
                                        </div>
                                        <span className="text-xs font-black text-white/80 uppercase tracking-widest">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-12 opacity-50">
                    {/* Placeholder for real logos later if needed, but text-based branding works well here */}
                    {["MALARKEY", "OWENS CORNING", "CERTAINTEED", "ATAS INTERNATIONAL"].map(m => (
                        <span key={m} className="text-white font-black text-[10px] uppercase tracking-[0.4em]">{m}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
