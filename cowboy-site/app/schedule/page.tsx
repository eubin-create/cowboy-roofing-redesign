import { Metadata } from "next";
import { Layout } from "@/components/layout/Layout";
import { ContactForm } from "@/components/contact/ContactForm";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "Schedule a Virtual Roof Inspection | Fast Results Houston",
    description: "Book your virtual roof inspection today. Get professional aerial measurements and a transparent precision estimate in under an hour.",
};

export default function SchedulePage() {
    return (
        <Layout>
            <section className="py-24 bg-white">
                <div className="container max-w-4xl space-y-16">
                    <div className="text-center space-y-6">
                        <Badge className="bg-[#0a2240] text-accent font-black rounded-none px-6 py-2 uppercase tracking-[0.2em] italic">
                            Priority Booking
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black font-display text-[#0a2240] uppercase tracking-tighter leading-none">
                            Schedule <br />
                            <span className="text-[#b3191d] italic">Inspection</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-bold max-w-2xl mx-auto italic">
                            Pick a time and get your results fast. Our virtual process means zero waiting and total accuracy.
                        </p>
                    </div>

                    <div className="bg-primary/5 p-12 rounded-[3rem] border-2 border-primary/5">
                        <div className="max-w-2xl mx-auto">
                            <ContactForm />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-12">
                        <div className="space-y-2">
                            <p className="text-3xl font-black font-display text-primary">0%</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Sales Pressure</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-3xl font-black font-display text-primary">45m</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Response Time</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-3xl font-black font-display text-primary">100%</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Satellite Accuracy</p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
