import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { ProcessSection } from "@/components/home/ProcessSection";

export const metadata: Metadata = {
    title: "Virtual Roofing Process | How We Do It Differently",
    description: "Compare traditional roofing estimates vs. Cowboy's virtual-first process. No salesmen, no climbing, just virtually instant professional aerial results.",
};

export default function OurProcessPage() {
    return (
        <Layout>
            <div className="py-24 bg-white">
                <div className="container space-y-12 text-center mb-16">
                    <Badge className="bg-[#0a2240] text-accent font-black rounded-none px-6 py-2 uppercase tracking-[0.2em]">
                        Radical Transparency
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter">
                        The <span className="text-[#b3191d] italic">Cowboy</span> Way
                    </h1>
                    <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto">
                        We've eliminated the friction of traditional contracting. No more waiting around for salespeople.
                        No more high-pressure pitches. Just professional technology and quality craftsmanship.
                    </p>
                </div>

                {/* Re-using the existing ProcessSection component as it already follows a steps-based approach */}
                <ProcessSection />

                <div className="container mt-24 space-y-12">
                    <div className="p-10 bg-[#0a2240] text-white rounded-3xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -rotate-45 translate-x-12 -translate-y-12" />
                        <h2 className="text-3xl font-black font-display uppercase tracking-tight italic mb-6 text-accent">Why Virtual-First?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm font-bold leading-relaxed text-gray-300">
                            <p>
                                <span className="text-white block mb-2 uppercase tracking-widest text-xs font-black">Accuracy</span>
                                Satellite imagery allows us to calculate your roof area down to the square inch, ensuring an exact quote with zero "surprise" surcharges during installation.
                            </p>
                            <p>
                                <span className="text-white block mb-2 uppercase tracking-widest text-xs font-black">Convenience</span>
                                Most Houstonians work. You shouldn't have to take half a day off to meet a quote rep. We deliver your results via Zoom and email virtually instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
