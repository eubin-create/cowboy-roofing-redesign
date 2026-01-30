import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Star, Zap, Wind, ShieldCheck } from "lucide-react";
import { RoofTierCarousel } from "@/components/home/RoofTierCarousel";

export const metadata: Metadata = {
    title: "Best Roof for My House Houston | Comparison Guide",
    description: "Compare asphalt shingles vs. metal roofing for Houston weather. Find the best roofing system based on longevity, cost, and energy efficiency.",
};

export default function BestRoofForMePage() {
    return (
        <Layout>
            <section className="py-24 bg-white">
                <div className="container space-y-20">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#b3191d] text-white rounded-none px-6 py-2 uppercase tracking-[0.2em] font-black italic">
                            Product Guide
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter leading-none">
                            Which Roof <br />
                            <span className="text-[#b3191d] italic">Is Best?</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            Every home in Houston is different. Choosing the right material requires balancing upfront cost against long-term durability.
                        </p>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm italic">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed">
                            For most Houston homeowners, Architectural Shingles offer the best balance of cost and performance.
                            However, if you plan on staying in your home for 20+ years, a Metal Roof is the "best" choice due to its superior
                            energy efficiency and lifetime wind resistance in Gulf Coast conditions.
                        </p>
                    </div>

                    <div className="space-y-12">
                        <h2 className="text-4xl font-black font-display text-primary uppercase tracking-tight italic">Material Comparison Table</h2>
                        <div className="overflow-hidden border-2 border-primary/5 rounded-[2rem] shadow-xl">
                            <table className="w-full text-left bg-white">
                                <thead className="bg-[#0a2240] text-white uppercase text-[10px] tracking-widest font-black">
                                    <tr>
                                        <th className="px-8 py-6">Feature</th>
                                        <th className="px-8 py-6">Asphalt Shingle</th>
                                        <th className="px-8 py-6">Standing Seam Metal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-primary/10 font-bold text-primary/80">
                                    <tr className="hover:bg-primary/5 transition-colors">
                                        <td className="px-8 py-6">Lifespan</td>
                                        <td className="px-8 py-6 italic">20-25 Years</td>
                                        <td className="px-8 py-6 text-accent italic">50-70 Years</td>
                                    </tr>
                                    <tr className="hover:bg-primary/5 transition-colors">
                                        <td className="px-8 py-6">Upfront Cost</td>
                                        <td className="px-8 py-6 text-accent italic">$</td>
                                        <td className="px-8 py-6 italic">$$$</td>
                                    </tr>
                                    <tr className="hover:bg-primary/5 transition-colors">
                                        <td className="px-8 py-6">Heat Reflection</td>
                                        <td className="px-8 py-6 italic">Moderate</td>
                                        <td className="px-8 py-6 text-accent italic">Excellent</td>
                                    </tr>
                                    <tr className="hover:bg-primary/5 transition-colors">
                                        <td className="px-8 py-6">Wind Rating</td>
                                        <td className="px-8 py-6 italic">110-130 MPH</td>
                                        <td className="px-8 py-6 text-accent italic">140+ MPH</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <RoofTierCarousel />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6 p-10 bg-primary/5 rounded-3xl border border-primary/10">
                            <h3 className="text-2xl font-black font-display uppercase tracking-tight flex items-center gap-4 text-primary">
                                <Zap className="w-6 h-6 text-accent" />
                                The Budget Hero
                            </h3>
                            <p className="text-muted-foreground font-medium leading-relaxed italic">
                                **Architectural Shingles** are the go-to in neighborhoods like Katy and Sugar Land. They look great, handle the heat,
                                and are significantly easier on the wallet initially. We use high-performance synthetic underlayment to beef up their protection.
                            </p>
                        </div>
                        <div className="space-y-6 p-10 bg-accent/5 rounded-3xl border border-accent/10">
                            <h3 className="text-2xl font-black font-display uppercase tracking-tight flex items-center gap-4 text-primary">
                                <Star className="w-6 h-6 text-accent" />
                                The Legacy System
                            </h3>
                            <p className="text-muted-foreground font-medium leading-relaxed italic">
                                **Metal Roofing** is the "buy it once" solution. Popular in The Heights and Memorial, it pays for itself in about 12 years
                                through lower energy bills (up to 30% savings) and insurance premium reductions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
