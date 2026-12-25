import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { Rating } from "@/components/sections/Rating";
import { TreatmentPicker } from "@/components/sections/TreatmentPicker";
import { Maderotherapy } from "@/components/sections/Maderotherapy";
import { PriceList } from "@/components/sections/PriceList";
import { Haircuts } from "@/components/sections/Haircuts";
import { Nails } from "@/components/sections/Nails";
import { About } from "@/components/sections/About";
import { BeforeVisit } from "@/components/sections/BeforeVisit";
import { Contact } from "@/components/sections/Contact";

export const metadata = pageMetadata({
    path: "/",
    title: "Masáže a maderoterapie Jaroměřice nad Rokytnou",
    description:
        "Uvolněte ztuhlá záda nebo si dopřejte hodinu jen pro sebe. Klasické masáže, lávové kameny a maderoterapie v Jaroměřicích nad Rokytnou, parkování zdarma.",
});

export default function Home() {
    return (
        <>
            <Hero />
            <Rating className="pb-8 lg:pb-12" />
            <About />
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
