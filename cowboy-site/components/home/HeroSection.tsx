"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import heroImage from "@/public/assets/roof-repair.jpg";
import { CheckCircle2, ShieldCheck, Clock, Award, ArrowDown, Sparkles } from "lucide-react";
import { EstimateCalculator } from "@/components/home/EstimateCalculator";
import { motion } from "framer-motion";

const neighborhoods = [
  "Houston",
  "River Oaks",
  "The Heights",
  "Memorial",
  "West University",
  "Bellaire",
  "Katy",
  "Sugar Land",
  "Pearland",
  "The Woodlands",
  "Spring"
];

export function HeroSection() {
  const [neighborhoodIndex, setNeighborhoodIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setNeighborhoodIndex((prev) => (prev + 1) % neighborhoods.length);
        setFade(true);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[95vh] flex items-center pt-24 pb-20 overflow-hidden bg-primary">
      {/* Background with Dark Branding Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] scale-110 motion-safe:animate-slow-zoom"
        style={{ backgroundImage: `url(${heroImage.src})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a2240]/95 via-[#0a2240]/85 to-[#0a2240]/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Value Prop */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-accent/20 rounded-full backdrop-blur-xl border border-accent/30 border-l-4 border-l-accent shadow-2xl shadow-accent/20">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              <span className="text-white text-xs font-black uppercase tracking-[0.2em]">
                Houston's #1 Virtual-First Contractor
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-black text-white leading-[0.85] font-display uppercase tracking-tighter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
              THE EASIEST <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">ROOF</span> <br />
              <span className="text-white/40">IN </span>
              <span className={`text-accent italic drop-shadow-[0_5px_5px_rgba(179,25,29,0.3)] transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
                {neighborhoods[neighborhoodIndex].toUpperCase()}.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-bold max-w-2xl italic">
              "We've eliminated the friction of roofing. Get your <span className="text-white underline decoration-accent decoration-2 underline-offset-4">virtually instant</span> aerial estimate—without the sales pitch."
            </p>

            <div className="flex flex-col sm:flex-row gap-8 pt-4">
              <div className="flex flex-col gap-6">
                {[
                  "No-Climb Satellite Measurements",
                  "Transparent Price Ranges",
                  "Zero Down Financing Available"
                ].map((point, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + (i * 0.1) }}
                    key={point}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-lg flex items-center justify-center border border-white/20 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                      <CheckCircle2 className="w-6 h-6 text-accent group-hover:text-white" />
                    </div>
                    <span className="text-lg text-white font-black uppercase tracking-tight">{point}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Calculator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="lg:col-span-5 w-full max-w-md mx-auto lg:ml-auto"
          >
            <div className="relative group p-1 bg-gradient-to-tr from-accent/50 via-transparent to-white/20 rounded-[2.5rem] shadow-2xl">
              <div className="absolute -inset-10 bg-accent/20 rounded-[3rem] blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-1000" />
              <div className="relative bg-[#0a2240]/40 backdrop-blur-3xl rounded-[2.2rem] overflow-hidden border border-white/10">
                <div className="p-8 pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-12 bg-accent rounded-full" />
                    <span className="text-[10px] font-black text-accent uppercase tracking-widest">Pricing Engine v2.0</span>
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">Instant Precision Estimate</h3>
                </div>
                <EstimateCalculator />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
