import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { TreatmentPicker } from "@/components/sections/TreatmentPicker";
import { Maderotherapy } from "@/components/sections/Maderotherapy";
import { PriceList } from "@/components/sections/PriceList";
import { Haircuts } from "@/components/sections/Haircuts";
import { Nails } from "@/components/sections/Nails";
import { BeforeVisit } from "@/components/sections/BeforeVisit";
import { Contact } from "@/components/sections/Contact";

export const metadata = pageMetadata({
    path: "/",
    title: "Masáže, kadeřnictví a nehty Jaroměřice nad Rokytnou",
    description:
        "Studio Sára v Jaroměřicích nad Rokytnou: klasické masáže, lávové kameny, maderoterapie, stříhání i manikúra s gel lakem. Termíny po domluvě, parkování zdarma.",
});

export default function Home() {
    return (
        <>
            <Hero />
            <TreatmentPicker />
            <Maderotherapy />
            <PriceList />
            <Haircuts />
            <Nails />
            <BeforeVisit />
            <Contact />
        </>
    );
}
