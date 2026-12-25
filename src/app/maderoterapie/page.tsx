import Image from "next/image";
import { BeforeVisit } from "@/components/sections/BeforeVisit";
import { Contact } from "@/components/sections/Contact";
import { Notes } from "@/components/sections/Notes";
import { Rating } from "@/components/sections/Rating";
import { BookLink, CallLink } from "@/components/ui/Actions";
import { formatMinutes, formatPrice, servicePages, treatments } from "@/data/site";
import photo from "@/images/sara.webp";
import { pageMetadata } from "@/lib/metadata";

const { minutes, price } = treatments.maderotherapy;

export const metadata = pageMetadata({
    path: servicePages.maderotherapy.path,
    title: "Maderoterapie Jaroměřice nad Rokytnou",
    description: `Masáž celého těla dřevěnými zvony a válečky v Jaroměřicích nad Rokytnou, ${minutes} minut za ${price} Kč. Jak maderoterapie probíhá a pro koho není vhodná.`,
});

export default function MaderotherapyPage() {
    return (
        <>
            <section className="bg-linen">
                <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-7 pt-6 pb-10 md:grid-cols-[minmax(0,1fr)_20rem] md:items-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-20 lg:pt-10 lg:pb-24">
                    <div>
                        <h1 className="text-display max-lg:max-w-[17ch]">
                            Maderoterapie v&nbsp;Jaroměřicích nad&nbsp;Rokytnou
                        </h1>
                        <p className="mt-4 max-w-[42ch] text-lead text-ink-soft lg:mt-6">
                            Masáž celého těla dřevěnými zvony a&nbsp;válečky. Kombinuji klasickou a&nbsp;brazilskou
                            techniku.
                        </p>
                        <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums lg:text-3xl">
                            {formatMinutes(minutes)} za {formatPrice(price)}
                        </p>
                        <div id="hero-akce" className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                            <BookLink className="grow sm:grow-0" />
                            <CallLink className="grow sm:grow-0" />
                        </div>
                    </div>
                    <div className="relative aspect-4/3 w-full max-w-[26rem] md:aspect-3/4 overflow-hidden rounded-3xl shadow-[0_24px_48px_-24px_rgb(46_42_32/0.45)]">
                        <Image
                            src={photo}
                            alt="Sára při maderoterapii masíruje dřevěným válečkem, vedle ní je vozík s dalšími nástroji"
                            fill
                            preload
                            fetchPriority="high"
                            sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 20rem, 92vw"
                            className="object-cover object-[50%_4%]"
                        />
                    </div>
                </div>
            </section>
            <Rating />
            <Notes
                notes={[
                    {
                        title: "Jak probíhá",
                        text: "Nejdřív si řekneme, co od masáže čekáte a jestli je pro vás vhodná. Pak střídám dřevěné zvony a válečky různých tvarů a postupně projdu celé tělo.",
                    },
                    {
                        title: "Co od ní čekat",
                        text: "Zaměřuje se na projevy celulitidy. Může podpořit prokrvení a pokožka po ní může působit pevněji. U každého se to ale projeví jinak.",
                    },
                    {
                        title: "Kolikrát přijít",
                        text: "Záleží na tom, s čím přicházíte. Při první návštěvě se domluvíme, jestli a jak často má smysl pokračovat.",
                    },
                    {
                        title: "Pro koho není vhodná",
                        text: "Pro těhotné, při trombóze nebo poruše srážlivosti krve, s infekcí, ekzémem nebo nezahojenou jizvou. S křečovými žílami nebo onkologickým onemocněním se nejdřív poraďte s lékařem.",
                    },
                ]}
            />
            <BeforeVisit booking="Masáž si rezervujete na Notinu nebo telefonicky." />
            <Contact />
        </>
    );
}
