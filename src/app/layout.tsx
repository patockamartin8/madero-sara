import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ActionBar } from "@/components/layout/ActionBar";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { StructuredData } from "@/components/seo/StructuredData";
import { site } from "@/data/site";

const figtree = Figtree({
    subsets: ["latin", "latin-ext"],
    variable: "--font-figtree",
});

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s | ${site.name}` },
    robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = {
    themeColor: "#f0e4cf",
    viewportFit: "cover",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="cs" data-scroll-behavior="smooth" className={figtree.variable}>
            <body className="font-sans antialiased">
                <StructuredData />
                <Header />
                <main>{children}</main>
                <Footer />
                <ActionBar />
                <CookieConsent />
            </body>
        </html>
    );
}
