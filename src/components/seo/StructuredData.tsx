import { haircuts, nailCare, priceList, servicePages, site } from "@/data/site";

type Service = { name: string; price: number; description?: string };

const catalog = (name: string, path: string, services: readonly Service[]) => ({
    "@type": "OfferCatalog",
    name,
    url: `${site.url}${path}`,
    itemListElement: services.map((service) => ({
        "@type": "Offer",
        price: service.price,
        priceCurrency: "CZK",
        itemOffered: { "@type": "Service", name: service.name, description: service.description },
    })),
});

const prices = [...priceList, ...haircuts, ...nailCare].map((service) => service.price).filter(Boolean);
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
                alternateName: site.formerNames,
                url: home,
                inLanguage: "cs",
                publisher: { "@id": `${home}#business` },
            },
            {
                // schema.org has no type for a massage studio, so the general one covers it.
                "@type": ["HealthAndBeautyBusiness", "HairSalon", "NailSalon"],
                "@id": `${home}#business`,
                name: site.name,
                alternateName: site.formerNames,
                description:
                    "Masáže, maderoterapie, stříhání a manikúra s gel lakem v Jaroměřicích nad Rokytnou. Termíny po domluvě.",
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
                    name: "Služby a ceny",
                    itemListElement: [
                        catalog("Masáže", "/#cenik", priceList),
                        catalog("Kadeřnictví", servicePages.haircuts.path, haircuts),
                        catalog("Manikúra a gel lak", servicePages.nails.path, nailCare),
                    ],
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
