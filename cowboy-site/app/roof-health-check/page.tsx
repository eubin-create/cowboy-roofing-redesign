import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, CheckCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "Roof Health Check Houston | Free Aerial Inspection Guide",
    description: "Is your roof ready for storm season? Get a 21-point virtual roof health check. Learn the signs of roof fatigue and storm damage early.",
};

export default function RoofHealthCheckPage() {
    return (
        <Layout>
            <section className="py-24 bg-white">
                <div className="container space-y-20">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#0a2240] text-accent font-black rounded-none px-6 py-2 uppercase tracking-[0.2em] italic">
                            Preventative Care
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter leading-none">
                            Roof Health <br />
                            <span className="text-[#b3191d] italic">Check-up</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            Don't wait for a leak to discover a problem. Our virtual health check uses high-resolution satellite data to identify issues before they become emergencies.
                        </p>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm italic">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed">
                            A professional roof health check identifies granular signs of wear, including granular loss, shingle lifting, and thermal damage.
                            In Houston's climate, we recommend a preventative inspection every 24 months or immediately following any 50MPH+ wind event.
                        </p>
                    </div>

                    <div className="space-y-12">
                        <h2 className="text-4xl font-black font-display text-primary uppercase tracking-tight italic">Our 21-Point Virtual Audit</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { icon: Search, title: "Surface Integrity", desc: "Checking for hail impacts and thermal cracking in the shingle mat." },
                                { icon: AlertTriangle, title: "Edge Performance", desc: "Inspecting drip edges and rakes for lifting or improper flashing." },
                                { icon: CheckCircle, title: "Ventilation Flow", desc: "Verifying intake and exhaust balance to prevent attic heat buildup." }
                            ].map((item, i) => (
                                <div key={i} className="p-10 border-2 border-primary/5 rounded-3xl hover:bg-primary/5 transition-all text-center group">
                                    <item.icon className="w-12 h-12 text-accent mx-auto mb-6 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-xl font-black font-display text-primary uppercase tracking-tight mb-4">{item.title}</h3>
                                    <p className="text-muted-foreground font-bold text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#0a2240] p-12 rounded-[3rem] text-white space-y-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 -rotate-45 translate-x-12 -translate-y-12" />
                        <h3 className="text-3xl font-black font-display uppercase tracking-tight italic text-accent">Warning Signs for Houstonians</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 italic font-bold">
                            <li className="flex items-center gap-4 text-gray-300 border-b border-white/5 pb-4">
                                <ShieldCheck className="w-5 h-5 text-accent" />
                                Granules in your gutters or downspouts
                            </li>
                            <li className="flex items-center gap-4 text-gray-300 border-b border-white/5 pb-4">
                                <ShieldCheck className="w-5 h-5 text-accent" />
                                Discolored or 'dark' patches on the roof surface
                            </li>
                            <li className="flex items-center gap-4 text-gray-300 border-b border-white/5 pb-4">
                                <ShieldCheck className="w-5 h-5 text-accent" />
                                Interior water spots on ceilings or walls
                            </li>
                            <li className="flex items-center gap-4 text-gray-300 border-b border-white/5 pb-4">
                                <ShieldCheck className="w-5 h-5 text-accent" />
                                Shingles appearing to 'curl' or 'wave'
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
