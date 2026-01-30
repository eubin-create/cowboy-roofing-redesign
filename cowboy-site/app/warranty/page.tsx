import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Award, Heart, ScrollText } from "lucide-react";

export const metadata: Metadata = {
    title: "Best Roof Warranty Houston | Lifetime Protection Guide",
    description: "Understand the difference between manufacturer and workmanship warranties. Learn about our 'Cowboy's Choice' 50-year non-prorated protection.",
};

export default function WarrantyPage() {
    return (
        <Layout>
            <section className="py-24 bg-white">
                <div className="container space-y-20">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#b3191d] text-white rounded-none px-6 py-2 uppercase tracking-[0.2em] font-black italic">
                            Guaranteed for Decades
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter">
                            The Ironclad <br />
                            <span className="text-[#b3191d] italic">Promise</span>
                        </h1>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm italic">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed">
                            A standard roofing warranty in Houston consists of two parts: a 25-50 year Manufacturer Warranty on the materials
                            and a 5-10 year Workmanship Warranty on the installation. At Cowboy Roofing, our "Better" tier includes
                            a 50-year non-prorated material warranty and a 10-year structural workmanship guarantee.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "Non-Prorated Coverage",
                                desc: "Unlike standard warranties that lose value as the roof ages, our premium tiers maintain 100% replacement value for up to 50 years."
                            },
                            {
                                icon: Award,
                                title: "Wind Resistance",
                                desc: "Materials are rated for up to 130MPH winds, specifically selected for the Gulf Coast's volatile storm patterns."
                            },
                            {
                                icon: ScrollText,
                                title: "Total System Guarantee",
                                desc: "We don't just warrant the shingles; we warrant the entire system—including underlayment, ridge vents, and flashing."
                            },
                            {
                                icon: Heart,
                                title: "Transferability",
                                desc: "Selling your home? Our warranties are transferable, adding significant resale value to your property."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-10 border-2 border-[#0a2240]/5 rounded-3xl hover:bg-[#0a2240]/5 transition-all group">
                                <item.icon className="w-12 h-12 text-[#b3191d] mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-2xl font-black font-display text-[#0a2240] uppercase tracking-tight mb-4">{item.title}</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed italic">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
