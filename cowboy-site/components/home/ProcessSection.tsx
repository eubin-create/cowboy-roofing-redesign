import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ScanSearch, FileCheck2, Hammer, ArrowRight } from "lucide-react";

const steps = [
    {
        icon: ScanSearch,
        title: "1. Precision Analysis",
        description: "No sales reps or high-pressure appointments. We analyze your roof via satellite and deliver a detailed PDF results package."
    },
    {
        icon: FileCheck2,
        title: "2. Strategic Session",
        description: "Join a 15-minute 'Ask Anything' Zoom or phone call. Review Good/Better/Best options and lock in a transparent price range."
    },
    {
        icon: Hammer,
        title: "3. Precision Install",
        description: "A specialized crew handles your roof in 1-2 days. You get photo cloud updates and pay only when the job is perfect."
    }
];

export function ProcessSection() {
    return (
        <section className="py-24 bg-secondary/30 relative overflow-hidden">
            <div className="container relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                        How It Works
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground font-display uppercase tracking-tight">
                        A New Roof Without the <span className="text-primary italic">Headache</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        We've reimagined the roofing experience to be respectful of your time and space.
                        No more waiting around for 4-hour appointment windows.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-muted/0 via-muted to-muted/0" />

                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            <div className="bg-background rounded-2xl p-8 shadow-sm border border-border/50 hover:shadow-lg hover:border-accent/20 transition-all duration-300 h-full flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative bg-white shadow-inner">
                                    <step.icon className="w-10 h-10 text-primary" />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm shadow-md">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-foreground mb-3 font-display uppercase tracking-tight">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-xl px-10 h-16 shadow-2xl shadow-accent/20 hover:shadow-accent/40 transition-all font-black uppercase tracking-widest rounded-2xl" asChild>
                        <Link href="/contact" className="gap-2">
                            Instant Estimate <ArrowRight className="w-6 h-6" />
                        </Link>
                    </Button>
                    <p className="mt-4 text-sm text-muted-foreground">
                        No credit card required • Takes less than 2 minutes
                    </p>
                </div>
            </div>
        </section>
    );
}
