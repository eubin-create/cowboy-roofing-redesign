export function SchemaMarkup() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Cowboy Roofing & Exteriors",
        "image": "https://cowboyroofing.com/assets/cowboy-full-logo.png",
        "@id": "https://cowboyroofing.com",
        "url": "https://cowboyroofing.com",
        "telephone": "+17135550123",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Main Street",
            "addressLocality": "Houston",
            "addressRegion": "TX",
            "postalCode": "77007",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 29.7604,
            "longitude": -95.3698
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "08:00",
            "closes": "18:00"
        },
        "sameAs": [
            "https://www.facebook.com/cowboyroofing",
            "https://www.instagram.com/cowboyroofing",
            "https://twitter.com/cowboyroofing"
        ],
        "priceRange": "$$$",
        "potentialAction": {
            "@type": "ReserveAction",
            "target": "https://cowboyroofing.com/contact",
            "name": "Schedule Free Estimate"
        }
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "How much does a roof replacement cost in Houston?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In Houston, a roof replacement typically costs between $400 and $650 per square. For a standard home, this usually ranges from $12,500 to $22,500 depending on materials."
                }
            },
            {
                "@type": "Question",
                "name": "How long does a virtual roof estimate take?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our virtual-first process delivers professional aerial measurements and a fixed-price contract in under 45 minutes via Zoom or email."
                }
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
        </>
    );
}
