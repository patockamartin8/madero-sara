import Image from "next/image";
import photo from "@/images/drevene-nastroje.webp";

const benefits = [
    "Zaměřuje se na projevy celulitidy",
    "Tvaruje postavu a zpevňuje kůži",
    "Rozproudí lymfatický systém",
];

export function Maderotherapy() {
    return (
        <section id="maderoterapie" className="section bg-linen">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-2 md:items-center md:gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
                <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
                    <Image
                        src={photo}
                        alt="Dřevěné zvony, ozubené válečky a sloupek lávových kamenů na masážním lehátku"
                        fill
                        sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 50vw, 92vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h2 className="text-title">Maderoterapie je masáž dřevěnými nástroji</h2>
                    <p className="mt-5 max-w-[46ch] text-lead text-ink-soft">
                        Pracujeme se zvony a&nbsp;válečky a&nbsp;kombinujeme klasickou a&nbsp;brazilskou techniku.
                    </p>
                    <ul className="mt-8 grid gap-4 text-xl leading-snug font-medium">
                        {benefits.map((benefit) => (
                            <li key={benefit}>{benefit}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
