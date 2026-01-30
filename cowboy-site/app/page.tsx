import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { LandscapingSection } from "@/components/home/LandscapingSection";
import { StatsSection } from "@/components/home/StatsSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { RedesignShowcase } from "@/components/home/RedesignShowcase";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TrustBuilders } from "@/components/home/TrustBuilders";
import { SchemaMarkup } from "@/components/seo/SchemaMarkup";
import { AEODirectAnswer } from "@/components/home/AEODirectAnswer";
import { PricingEngine } from "@/components/home/PricingEngine";
import { WhatHappensNext } from "@/components/home/WhatHappensNext";
import { BrandShields } from "@/components/home/BrandShields";

export default function Home() {
    return (
        <Layout>
            <SchemaMarkup />

            {/* 1. Hook + Utility */}
            <HeroSection />

            {/* 2. Instant Authority Validation */}
            <BrandShields />

            {/* 3. AEO Clarity + Education */}
            <AEODirectAnswer />

            <div className="container py-4 text-right">
                <p className="text-[10px] font-black text-primary/30 uppercase tracking-widest italic flex items-center justify-end gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Knowledge Base Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
            </div>

            {/* 4. Social Proof (Scale) */}
            <StatsSection />

            {/* 5. The Decision Matrix (Combined Pricing/Protection) */}
            <PricingEngine />

            {/* 6. Fear Neutralization (Pathway) */}
            <WhatHappensNext />

            {/* 7. Methodology (Seller-Free Advantage) */}
            <ProcessSection />

            {/* 8. The "Cowboy Standard" Values */}
            <TrustBuilders />

            {/* 9. Visual Proof (Before/After) */}
            <RedesignShowcase />

            {/* 10. Social Proof (Human) */}
            <TestimonialsSection />

            {/* 11. Legacy Validation */}
            <AboutPreview />

            {/* 12. Secondary Services (Upsell) */}
            <LandscapingSection />

            {/* 13. Objection Handling */}
            <FAQSection />

            {/* 14. Final Close */}
            <CTASection />
        </Layout>
    );
}
