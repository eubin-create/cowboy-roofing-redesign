import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { EstimateCalculator } from "@/components/home/EstimateCalculator";
import { Check, Info, Calculator, CreditCard, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "Houston Roof Replacement Cost Calculator (2026) | Instant Quote",
    description: "Calculate your Houston roof replacement cost instantly. See average pricing ranges for asphalt shingles and metal roofing. Get a professional ballpark in 45 seconds.",
};

export default function PricingEstimatorPage() {
    return (
        <Layout>
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container relative z-10">
                    <div className="w-full">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                            {/* Left Content: AEO Trust Spine */}
                            <div className="space-y-12">
                                <div className="space-y-6">
                                    <Badge className="bg-accent hover:bg-accent text-white font-black px-4 py-1 uppercase tracking-widest rounded-none">
                                        2026 Pricing Guide
                                    </Badge>
                                    <h1 className="text-5xl md:text-7xl font-black font-display text-primary uppercase tracking-tighter leading-[0.9]">
                                        How Much Does a <br />
                                        <span className="text-accent italic">New Roof Cost</span> <br />
                                        in Houston?
                                    </h1>

                                    {/* Direct Answer Block */}
                                    <div className="p-8 bg-primary/5 border-l-4 border-accent rounded-r-xl">
                                        <p className="text-xl font-bold text-primary leading-relaxed italic">
                                            The average cost of a roof replacement in Houston currently ranges from $12,500 to $22,500 for a standard single-family home.
                                            Final pricing depends heavily on total square footage, material selection, and roof complexity factors like pitch and specialized ventilation.
                                        </p>
                                    </div>
                                </div>

                                {/* Comparison Table */}
                                <div className="space-y-6">
                                    <h2 className="text-3xl font-black font-display text-primary uppercase tracking-tight">Typical Cost by Material</h2>
                                    <div className="overflow-x-auto border-2 border-primary/5 rounded-2xl">
                                        <table className="w-full text-left">
                                            <thead className="bg-primary/5 text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">
                                                <tr>
                                                    <th className="px-6 py-4">System Level</th>
                                                    <th className="px-6 py-4">Material Type</th>
                                                    <th className="px-6 py-4">Est. Price Range</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-primary/5">
                                                <tr className="hover:bg-primary/[0.02] transition-colors">
                                                    <td className="px-6 py-4 font-black text-primary italic">Good</td>
                                                    <td className="px-6 py-4 font-bold text-primary/70">Architectural Shingles</td>
                                                    <td className="px-6 py-4 font-black text-accent">$12,000 - $16,500</td>
                                                </tr>
                                                <tr className="hover:bg-primary/[0.02] transition-colors">
                                                    <td className="px-6 py-4 font-black text-primary italic">Better</td>
                                                    <td className="px-6 py-4 font-bold text-primary/70">Impact Resistant (IR)</td>
                                                    <td className="px-6 py-4 font-black text-accent">$15,500 - $21,000</td>
                                                </tr>
                                                <tr className="hover:bg-primary/[0.02] transition-colors">
                                                    <td className="px-6 py-4 font-black text-primary italic">Best</td>
                                                    <td className="px-6 py-4 font-bold text-primary/70">Metal / Luxury Shingle</td>
                                                    <td className="px-6 py-4 font-black text-accent">$24,000 - $45,000+</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* What Changes Price Bullets */}
                                <div className="space-y-6">
                                    <h2 className="text-3xl font-black font-display text-primary uppercase tracking-tight">What Changes the Final Price?</h2>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            { title: "Roof Pitch", desc: "Steeper roofs require specialized safety gear and more labor hours." },
                                            { title: "Ventilation", desc: "Upgrading to ridge vents or solar fans adds to the total investment." },
                                            { title: "Decking State", desc: "Replacing rotted plywood discovered during tear-off is billed per sheet." },
                                            { title: "Waste Layers", desc: "Removing multiple layers of old roofing increases labor and disposal fees." }
                                        ].map((item, i) => (
                                            <li key={i} className="p-6 bg-white border-2 border-primary/5 rounded-xl hover:border-accent/20 transition-all group">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <Check className="w-5 h-5 text-accent" />
                                                    <h3 className="font-black text-primary uppercase tracking-tight">{item.title}</h3>
                                                </div>
                                                <p className="text-sm font-bold text-muted-foreground leading-snug">{item.desc}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Right Content: The Interactive Widget */}
                            <div className="lg:sticky lg:top-24 space-y-8">
                                <div className="relative group">
                                    <div className="absolute -inset-4 bg-accent/20 rounded-[2rem] blur-2xl opacity-60 group-hover:opacity-80 transition-opacity" />
                                    <EstimateCalculator />
                                </div>

                                <div className="bg-primary p-8 rounded-3xl shadow-2xl relative overflow-hidden text-white">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 -rotate-45 translate-x-12 -translate-y-12" />
                                    <h3 className="text-2xl font-black font-display uppercase tracking-tight italic mb-4">Zero Down Financing</h3>
                                    <p className="text-gray-300 font-bold mb-6">
                                        We offer flexible payment plans that make a premium roof affordable. Get approved in minutes with our 144-month low-interest program.
                                    </p>
                                    <div className="flex items-center gap-4 text-accent font-black uppercase tracking-widest text-xs border-t border-white/10 pt-6">
                                        <CreditCard className="w-5 h-5" />
                                        <span>Instant Approval Available</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FAQ Section */}
                        <div className="mt-32 space-y-12 border-t pt-24">
                            <div className="text-center space-y-4">
                                <h2 className="text-4xl md:text-5xl font-black font-display text-primary uppercase tracking-tighter">Frequently Asked Pricing Questions</h2>
                                <p className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto italic">Everything you need to know about the financial side of your exterior project.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    { q: "Is your ballpark estimate legally binding?", a: "The calculator provides an educational range based on regional averages. Our virtual consultation results in a transparent precision estimate with zero hidden fees." },
                                    { q: "Do you offer discounts for cash payments?", a: "Yes, we have preferred pricing for non-financed projects. Our team will provide a transparent breakdown of all payment incentives during the quote." },
                                    { q: "How long is a pricing quote valid?", a: "Due to fluctuating material costs from major manufacturers, our official quotes are typically locked for 7-14 days." },
                                    { q: "Does the estimate include the full tear-off?", a: "Yes, every estimate we provide covers complete removal of old materials, high-performance synthetic underlayment, and final debris disposal." },
                                    { q: "Do specialized colors cost more?", a: "Standard architectural colors are usually the same price, while designer shingles or custom metal finishes typically carry a premium." },
                                    { q: "How much does a roof repair cost vs. replacement?", a: "Typical repairs in Houston range from $400 to $1,500. If your roof is over 18 years old, replacement is usually the smarter long-term investment." },
                                    { q: "Does a steeper roof cost more to install?", a: "Yes. Steep 'non-walkable' roofs (7:12 pitch or higher) require more labor, safety equipment, and advanced staging, which impacts total cost." },
                                    { q: "Will I get a discount for my neighbor's referral?", a: "Absolutely. We have a robust referral program that rewards our loyal fans with credits toward their project or cash incentives." }
                                ].map((faq, i) => (
                                    <div key={i} className="space-y-3 p-8 rounded-2xl bg-white border border-primary/5 shadow-sm hover:shadow-md transition-all">
                                        <h4 className="text-lg font-black text-primary uppercase tracking-tight italic flex items-start gap-4">
                                            <span className="text-accent text-2xl leading-none">Q.</span>
                                            {faq.q}
                                        </h4>
                                        <p className="text-muted-foreground font-medium leading-relaxed pl-10 border-l-2 border-primary/5">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
