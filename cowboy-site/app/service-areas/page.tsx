import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Home, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
    title: "Roofing Service Areas Houston | Cowboy Roofing Locations",
    description: "Cowboy Roofing serves the entire Greater Houston area including The Heights, River Oaks, Memorial, Katy, Sugar Land, and The Woodlands.",
};

const locations = [
    { name: "The Heights", description: "Specializing in historic restoration and premium asphalt shingles." },
    { name: "River Oaks", description: "Luxury roofing systems including designer shingles and standing seam metal." },
    { name: "Memorial", description: "Complete roof replacement for larger estate homes with complex pitches." },
    { name: "West University", description: "Precision installation with minimal neighborhood disruption." },
    { name: "Katy / Cinco Ranch", description: "Storm damage restoration and insurance claim expertise." },
    { name: "Sugar Land", description: "High-performance roofing systems built for coastal humidity." },
    { name: "The Woodlands", description: "Forest-appropriate venting and leaf-protection roofing systems." },
    { name: "Pearland", description: "Fast, local roof replacement with a virtual-first approach." }
];

export default function ServiceAreasPage() {
    return (
        <Layout>
            <section className="py-24 bg-white relative">
                <div className="container space-y-20">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#b3191d] text-white rounded-none px-6 py-2 uppercase tracking-[0.2em] font-black italic">
                            Texas Proud
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter">
                            Service <span className="text-[#b3191d] italic">Areas</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            Whether you're in the heart of Houston or in the surrounding suburbs, our virtual-first precision is only a click away.
                        </p>
                    </div>

                    {/* Direct Answer Block */}
                    <div className="p-10 bg-[#0a2240]/5 border-l-8 border-[#b3191d] rounded-2xl shadow-sm italic">
                        <p className="text-2xl font-bold text-[#0a2240] leading-relaxed">
                            Cowboy Roofing provides premium roof replacement services across the entire Greater Houston area.
                            Our primary service radius extends 50 miles from downtown Houston, covering Harris, Fort Bend, Montgomery, and Brazoria counties.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {locations.map((loc, i) => (
                            <div key={i} className="p-8 border-2 border-primary/5 rounded-3xl hover:border-accent/40 transition-all group bg-white shadow-sm">
                                <MapPin className="w-8 h-8 text-accent mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-xl font-black font-display text-primary uppercase tracking-tight mb-3">{loc.name}</h3>
                                <p className="text-xs font-bold text-muted-foreground leading-relaxed">{loc.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-24 border-t">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-black font-display uppercase tracking-tight italic text-primary">Regional Excellence</h2>
                            <p className="text-lg text-muted-foreground font-medium leading-relaxed italic">
                                Houston's climate is unique. Between the high humidity, intense UV exposure, and hurricane-force winds,
                                your roof needs to be built differently. We only install systems rated for Gulf Coast survival.
                            </p>
                            <div className="space-y-4 font-black uppercase tracking-widest text-xs text-primary/60">
                                <div className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-accent" /> 130MPH Wind Rated Systems</div>
                                <div className="flex items-center gap-3"><Navigation className="w-5 h-5 text-accent" /> Local Houston Knowledge</div>
                                <div className="flex items-center gap-3"><Home className="w-5 h-5 text-accent" /> Virtually Instant Estimate</div>
                            </div>
                        </div>
                        <div className="aspect-video bg-[#0a2240]/5 rounded-[3rem] border-4 border-dashed border-[#0a2240]/10 flex items-center justify-center italic text-[#0a2240]/20 font-black uppercase tracking-widest text-center px-12">
                            Interactive Houston Service Map Coming Soon
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
