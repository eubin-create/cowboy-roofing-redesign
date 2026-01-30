import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AEODirectAnswer() {
    return (
        <section className="py-24 bg-white relative overflow-hidden border-y border-primary/10">
            {/* Subtle Pattern Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230a2240' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

            <div className="container relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col items-center text-center space-y-6 mb-16">
                        <div className="flex items-center gap-4">
                            <div className="h-px w-12 bg-accent" />
                            <Badge className="bg-accent text-white rounded-none px-6 py-1.5 uppercase tracking-[0.2em] font-black italic shadow-lg shadow-accent/20">
                                The Quick Answer
                            </Badge>
                            <div className="h-px w-12 bg-accent" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black font-display text-primary uppercase tracking-tighter leading-none">
                            Houston Roof Replacement: <br /> <span className="text-accent underline decoration-8 decoration-accent/10 underline-offset-8">Cost & Process</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
                        <div className="md:col-span-7 flex flex-col justify-center space-y-10">
                            <div className="p-10 bg-[#0a2240]/5 border-l-[12px] border-accent rounded-r-[3rem] shadow-xl shadow-primary/5 italic relative">
                                <div className="absolute -top-4 -left-4 text-accent/20 text-8xl font-serif">"</div>
                                <p className="text-2xl md:text-3xl font-black text-primary leading-tight">
                                    "A new roof in Houston typically costs between <span className="text-accent underline decoration-4 decoration-accent/20 underline-offset-4">$12,500 and $22,500</span>.
                                    Our virtual engine gives you a <span className="text-accent">virtually instant</span> precision estimate—zero pressure."
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    "Average 2.5k sq ft roof: $14,500",
                                    "Standard install time: 1-2 Days",
                                    "Satellite accuracy: 99.8%",
                                    "Warranty: 50-Year Material"
                                ].map((stat, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center">
                                            <Check className="w-4 h-4 text-accent" />
                                        </div>
                                        <span className="text-sm font-black text-primary/70 uppercase tracking-tight">{stat}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-5 flex flex-col gap-6 justify-center">
                            <Link href="/pricing-estimator" className="group p-8 bg-[#0a2240] rounded-[2rem] text-white hover:bg-[#b3191d] transition-all duration-500 shadow-2xl shadow-primary/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                                    <Check className="w-12 h-12" />
                                </div>
                                <h3 className="text-xl font-black uppercase tracking-tight mb-3 flex items-center justify-between text-white">
                                    Pricing Estimator
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                                </h3>
                                <p className="text-sm font-medium text-white/70 italic leading-relaxed">Calculate your exact investment based on neighborhood averages and material choice.</p>
                            </Link>
                            <Link href="/roof-replacement-cost" className="group p-8 bg-white border-2 border-primary/5 rounded-[2rem] text-primary hover:border-accent/40 transition-all duration-500 shadow-xl shadow-primary/5">
                                <h3 className="text-xl font-black uppercase tracking-tight mb-3 flex items-center justify-between">
                                    Full Cost Guide
                                    <ArrowRight className="w-6 h-6 text-accent group-hover:translate-x-2 transition-transform" />
                                </h3>
                                <p className="text-sm font-medium text-muted-foreground italic leading-relaxed">Read our definitive guide on Houston roofing costs, hidden fees, and insurance claims.</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
