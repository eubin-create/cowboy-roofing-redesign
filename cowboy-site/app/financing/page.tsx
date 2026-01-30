import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Percent, Calendar, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Houston Roof Financing | Zero Down Low Monthly Payments",
    description: "Make your roof replacement affordable with our 144-month low-interest financing. Get approved in minutes for $0 down roofing in Houston.",
};

export default function FinancingPage() {
    return (
        <Layout>
            <section className="py-24 bg-white">
                <div className="container space-y-20">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#0a2240] text-accent font-black rounded-none px-6 py-2 uppercase tracking-[0.2em] italic">
                            Investment Support
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter leading-none">
                            Roofing <br />
                            <span className="text-[#b3191d] italic">Financing</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            A new roof is a major investment. We provide the financial tools to protect your home without draining your savings.
                        </p>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm italic">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed">
                            We offer zero-down roofing financing in Houston with terms up to 144 months.
                            Qualified homeowners can secure a premium roof replacement for as low as $149/month,
                            with instant credit decisions available during your virtual consultation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Percent,
                                title: "Low Interest",
                                desc: "Fixed-rate programs that beat standard credit cards and personal loans."
                            },
                            {
                                icon: Calendar,
                                title: "144 Month Terms",
                                desc: "Extended repayment periods to keep your monthly budget manageable."
                            },
                            {
                                icon: CreditCard,
                                title: "Zero Down",
                                desc: "Start your project with $0 upfront. No deposit required for qualified buyers."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-10 bg-white border-2 border-primary/5 rounded-3xl shadow-sm hover:border-accent/20 transition-all text-center">
                                <item.icon className="w-12 h-12 text-accent mx-auto mb-6" />
                                <h3 className="text-xl font-black font-display text-primary uppercase tracking-tight mb-4">{item.title}</h3>
                                <p className="text-muted-foreground font-bold text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#0a2240] p-12 rounded-[3rem] text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="max-w-3xl space-y-8 relative z-10">
                            <h2 className="text-4xl font-black font-display uppercase tracking-tight italic">How to Get Approved</h2>
                            <div className="space-y-4">
                                {[
                                    "Basic credit check (Soft pull initially)",
                                    "Confirmation of home ownership",
                                    "Brief income verification (where applicable)",
                                    "Approved in as little as 45 seconds"
                                ].map((step, i) => (
                                    <div key={i} className="flex items-center gap-4 py-2 border-b border-white/10 italic">
                                        <CheckCircle className="w-5 h-5 text-accent" />
                                        <span className="font-bold text-lg">{step}</span>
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
