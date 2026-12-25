import { CookieSettings } from "@/components/layout/CookieConsent";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    path: "/soukromi",
    title: "Soukromí a cookies",
    description: "Jaké cookies web Studia Sára používá, co měří Google Analytics a jak souhlas kdykoliv změnit.",
});

const link = "underline decoration-honey-deep decoration-2 underline-offset-4";

const topics = [
    {
        title: "Dokud nic nepovolíte",
        text: "Web vás neměří. V prohlížeči si uloží jen vaši odpověď na otázku o cookies, ať se neptá pořád dokola. Po roce se zeptá znovu.",
    },
    {
        title: "Když měření povolíte",
        text: "Google Analytics uloží do prohlížeče cookies, jejichž název začíná _ga. Vydrží nejvýš dva roky. Google pak dostává údaje o tom, které stránky si prohlížíte, na co klikáte, jaké máte zařízení a přibližně odkud jste. Slouží mi to jen ke zlepšování webu, ne k reklamě.",
    },
    {
        title: "Mapa a odkazy jinam",
        text: "Mapa Google se načte, až když klepnete na Zobrazit mapu. Notino a Instagram jsou samostatné weby s vlastními pravidly.",
    },
    {
        title: "Vaše práva",
        text: "Souhlas můžete kdykoliv odvolat tlačítkem níže. Můžete se také zeptat, jaké údaje o vás mám, nechat je opravit nebo smazat a podat stížnost u Úřadu pro ochranu osobních údajů.",
    },
];

export default function PrivacyPage() {
    return (
        <section className="section">
            <div className="wrap">
                <h1 className="text-display">Soukromí a&nbsp;cookies</h1>
                <div className="mt-8 grid max-w-[62ch] gap-8 lg:mt-12">
                    {topics.map((topic) => (
                        <div key={topic.title}>
                            <h2 className="text-2xl leading-tight font-semibold tracking-tight">{topic.title}</h2>
                            <p className="mt-2 text-ink-soft">{topic.text}</p>
                        </div>
                    ))}
                    <div>
                        <h2 className="text-2xl leading-tight font-semibold tracking-tight">Kdo za údaje odpovídá</h2>
                        <p className="mt-2 text-ink-soft">
                            {site.owner}, {site.address.street}, {site.address.zip} {site.address.city},{" "}
                            <a href={site.email.href} className={link}>
                                {site.email.label}
                            </a>
                            . Měření zajišťuje Google Ireland Limited a&nbsp;údaje může zpracovávat i&nbsp;mimo
                            Evropskou unii, viz{" "}
                            <a
                                href="https://policies.google.com/privacy?hl=cs"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={link}
                            >
                                zásady Googlu
                                <span className="sr-only">, otevře se v novém okně</span>
                            </a>
                            .
                        </p>
                    </div>
                    <div>
                        <CookieSettings />
                    </div>
                </div>
            </div>
        </section>
    );
}
