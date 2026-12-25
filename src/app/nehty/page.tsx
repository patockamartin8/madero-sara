import { BeforeVisit } from "@/components/sections/BeforeVisit";
import { Contact } from "@/components/sections/Contact";
import { Notes } from "@/components/sections/Notes";
import { ServiceOpening } from "@/components/sections/ServiceOpening";
import { nailCare, servicePages } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const [manicure, gelPolish] = nailCare;

export const metadata = pageMetadata({
    path: servicePages.nails.path,
    title: "Manikúra a gel lak Jaroměřice nad Rokytnou",
    description: `Nehty v Jaroměřicích nad Rokytnou: kombinovaná přístrojová manikúra za ${manicure.price} Kč, s gel lakem za ${gelPolish.price} Kč. Starý gel lak odstraníme zdarma. Termíny po domluvě.`,
});

export default function NailsPage() {
    return (
        <>
            <ServiceOpening
                title={<>Manikúra a&nbsp;gel lak v&nbsp;Jaroměřicích nad&nbsp;Rokytnou</>}
                lead={<>Upravené nehty s&nbsp;gel lakem i&nbsp;bez něj. Starý materiál odstraníme zdarma.</>}
                order={servicePages.nails.order}
                services={nailCare}
            />
            <Notes
                notes={[
                    {
                        title: "Co je kombinovaná manikúra",
                        text: "Kůžička kolem nehtů se upraví jemnou frézkou a dočistí ručními nástroji. Nehty pak vypadají upraveně i bez laku.",
                    },
                    {
                        title: "Máte na nehtech starý gel lak?",
                        text: "Nemusíte ho odstraňovat doma. Řekněte nám o něm při objednání, ať na to počítáme s časem.",
                    },
                ]}
            />
            <BeforeVisit booking="Na manikúru se objednáte telefonicky nebo e-mailem." />
            <Contact />
        </>
    );
}
