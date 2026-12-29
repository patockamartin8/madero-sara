import { priceList, site } from "@/data/site";

const prices = priceList.map((treatment) => treatment.price);
const home = `${site.url}/`;

export function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                // Google takes the site name shown in results from here.
                "@type": "WebSite",
                "@id": `${home}#website`,
                name: site.name,
                alternateName: site.nameOnNotino,
                url: home,
                inLanguage: "cs",
                publisher: { "@id": `${home}#business` },
            },
            {
                // schema.org has no type for a massage studio, so the general one covers it.
                "@type": "HealthAndBeautyBusiness",
                "@id": `${home}#business`,
                name: site.name,
                alternateName: site.nameOnNotino,
                description:
                    "Maderoterapie, klasické masáže a masáže lávovými kameny v Jaroměřicích nad Rokytnou. Termíny po domluvě.",
                url: home,
                telephone: site.phone.href.replace("tel:", ""),
                email: site.email.label,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: site.address.street,
                    addressLocality: site.address.city,
                    postalCode: site.address.zip,
                    addressCountry: "CZ",
                },
                geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
                image: `${site.url}/images/og-image.jpg`,
                logo: `${site.url}/images/logo.png`,
                priceRange: `${Math.min(...prices)}–${Math.max(...prices)} Kč`,
                currenciesAccepted: "CZK",
                paymentAccepted: "Hotově, QR platba",
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Masáže a maderoterapie",
                    url: `${home}#cenik`,
                    itemListElement: priceList.map((treatment) => ({
                        "@type": "Offer",
                        price: treatment.price,
                        priceCurrency: "CZK",
                        itemOffered: { "@type": "Service", name: treatment.name, description: treatment.description },
                    })),
                },
                sameAs: [site.notino, site.instagram.href],
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
