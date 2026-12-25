import type { Metadata } from "next";
import { site } from "@/data/site";

/** Title, description, canonical address and share preview of one page. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
    const fullTitle = `${title} | ${site.name}`;

    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "cs_CZ",
            url: path,
            siteName: site.name,
            title: fullTitle,
            description,
            images: [
                {
                    url: "/images/og-image.jpg",
                    width: 1200,
                    height: 630,
                    alt: `Masážní lehátko s dřevěnými nástroji a krb ve studiu ${site.name}`,
                },
            ],
        },
        twitter: { card: "summary_large_image", title: fullTitle, description },
    };
}
