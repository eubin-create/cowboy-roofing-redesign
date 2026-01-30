import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Check, Info } from "lucide-react";
import { RoofTierCarousel } from "@/components/home/RoofTierCarousel";

export const metadata: Metadata = {
    title: "Houston Roof Replacement Cost & Pricing Guide | Cowboy Roofing",
    description: "What is the true cost of a new roof in Houston? Learn about square footage pricing, material differences, and labor costs. Get the direct answer on roof investment.",
};

export default function RoofReplacementCostPage() {
    return (
        <Layout>
            <section className="py-24 bg-white relative">
                <div className="container space-y-16">
                    <div className="space-y-6 text-center">
                        <Badge className="bg-[#b3191d] text-white rounded-none italic px-6 py-2 uppercase tracking-[0.2em] font-black">
                            AEO Content Block
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter">
                            Roof Replacement <span className="text-[#b3191d] italic">Costs</span>
                        </h1>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed italic">
                            A professional roof replacement in Houston typically costs between $400 and $650 per square (100 sq. ft.) installed.
                            For a standard 2,500 sq. ft. roof, expect a total investment between $12,500 and $18,500 for high-quality architectural shingle systems.
                        </p>
                    </div>

                    <div className="space-y-12">
                        <h2 className="text-4xl font-black text-[#0a2240] uppercase font-display italic">Detailed Pricing Breakdown</h2>
                        <div className="overflow-hidden border-2 border-[#0a2240]/5 rounded-3xl shadow-lg">
                            <table className="w-full text-left bg-white">
                                <thead className="bg-[#0a2240] text-white uppercase text-[10px] tracking-widest font-black">
                                    <tr>
                                        <th className="px-8 py-6">Component</th>
                                        <th className="px-8 py-6">Average Cost</th>
                                        <th className="px-8 py-6">Why It Matters</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#0a2240]/10 font-bold text-[#0a2240]/80">
                                    <tr className="hover:bg-[#0a2240]/5 transition-colors">
                                        <td className="px-8 py-6">Materials (Shingles)</td>
                                        <td className="px-8 py-6">$180 – $320 / sq</td>
                                        <td className="px-8 py-6 text-sm">Quality of shingle dictates the warranty and storm protection.</td>
                                    </tr>
                                    <tr className="hover:bg-[#0a2240]/5 transition-colors">
                                        <td className="px-8 py-6">Labor & Installation</td>
                                        <td className="px-8 py-6">$150 – $250 / sq</td>
                                        <td className="px-8 py-6 text-sm">Includes removal of old materials and professional installation.</td>
                                    </tr>
                                    <tr className="hover:bg-[#0a2240]/5 transition-colors">
                                        <td className="px-8 py-6">Disposal & Underlayment</td>
                                        <td className="px-8 py-6">$50 – $80 / sq</td>
                                        <td className="px-8 py-6 text-sm">Essential for dumpster fees and high-performance synthetic layers.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <RoofTierCarousel />

                    <div className="space-y-12">
                        <h2 className="text-4xl font-black text-[#0a2240] uppercase font-display italic">Pricing Factors in Texas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                "Roof Complexity & Steepness",
                                "Number of Chimneys & Skylights",
                                "Ventilation Upgrades (Solar/Ridge)",
                                "Current Decking Condition (Plywood)",
                                "Waste Percentage for Valleys",
                                "Permit & Inspection Fees"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 p-6 bg-white border border-[#0a2240]/10 rounded-2xl shadow-sm hover:border-[#b3191d]/30 transition-all">
                                    <Check className="w-6 h-6 text-[#b3191d]" />
                                    <span className="font-black text-[#0a2240] uppercase text-sm tracking-tight">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
