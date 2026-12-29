import Image from "next/image";
import Link from "next/link";
import { BookLink } from "@/components/ui/Actions";
import { formatMinutes, formatPrice, maderotherapyPath, treatments } from "@/data/site";
import photo from "@/images/studio-cele.webp";

const { minutes, price } = treatments.maderotherapy;

export function Maderotherapy() {
    return (
        <section id="maderoterapie" className="section bg-blush">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-2 md:items-center md:gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
                <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
                    <Image
                        src={photo}
                        alt="Celé studio: masážní lehátko s dřevěnými nástroji, okno, krb a dvě křesla"
                        fill
                        sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 50vw, 92vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h2 className="text-title">Maderoterapie je masáž dřevěnými nástroji</h2>
                    <p className="mt-5 max-w-[46ch] text-lead text-ink-soft">
                        Pracuji se zvony a&nbsp;válečky a&nbsp;kombinuji klasickou a&nbsp;brazilskou techniku.
                        Zaměřuji se hlavně na projevy celulitidy a&nbsp;pokožka po ní může působit pevněji.
                    </p>
                    <p className="mt-6 text-2xl font-semibold tracking-tight tabular-nums lg:text-3xl">
                        {formatMinutes(minutes)} za {formatPrice(price)}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-8">
                        <BookLink className="grow sm:grow-0" />
                        <Link
                            href={maderotherapyPath}
                            className="inline-flex min-h-12 items-center text-lg font-semibold underline decoration-clay-deep decoration-2 underline-offset-8 transition-colors hover:text-mauve max-sm:w-full"
                        >
                            Více o&nbsp;maderoterapii
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
