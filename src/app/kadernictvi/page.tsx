import { BeforeVisit } from "@/components/sections/BeforeVisit";
import { Contact } from "@/components/sections/Contact";
import { Notes } from "@/components/sections/Notes";
import { ServiceOpening } from "@/components/sections/ServiceOpening";
import { haircuts, servicePages } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const lowestPrice = Math.min(...haircuts.map((cut) => cut.price));

export const metadata = pageMetadata({
    path: servicePages.haircuts.path,
    title: `Kadeřnictví Jaroměřice nad Rokytnou, střihy od ${lowestPrice} Kč`,
    description: `Dámské, pánské i dětské stříhání za sucha v Jaroměřicích nad Rokytnou od ${lowestPrice} Kč. Termíny po domluvě, klidně pro celou rodinu najednou. Parkování zdarma.`,
});

export default function HaircutsPage() {
    return (
        <>
            <ServiceOpening
                title={<>Kadeřnictví v&nbsp;Jaroměřicích nad&nbsp;Rokytnou</>}
                lead={<>Stříháme klasicky, za sucha. Dámy, pány i&nbsp;děti.</>}
                order={servicePages.haircuts.order}
                services={haircuts}
            />
            <Notes
                notes={[
                    {
                        title: "Stříhání za sucha",
                        text: "Střih je bez mytí a foukání. Přijďte prosím s čistými a suchými vlasy.",
                    },
                    {
                        title: "Celá rodina najednou",
                        text: "Když vás přijde víc, řekněte to při objednání. Domluvíme termíny hned za sebou, ať nemusíte jezdit dvakrát.",
                    },
                ]}
            />
            <BeforeVisit booking="Na stříhání se objednáte telefonicky nebo e-mailem." />
            <Contact />
        </>
    );
}
