import Image from "next/image";
import { BookLink, CallLink } from "@/components/ui/Actions";
import photo from "@/images/studio.webp";

export function Hero() {
    return (
        <section className="bg-linen">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-y-6 pt-2 pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-x-14 lg:pt-10 lg:pb-24">
                {/* On short phones the photo gives way so the buttons stay in the first view. */}
                <div className="relative aspect-4/3 max-h-[max(10rem,100svh-27rem)] w-full overflow-hidden rounded-3xl shadow-[0_24px_48px_-24px_rgb(46_42_32/0.45)] lg:order-last lg:max-h-none">
                    <Image
                        src={photo}
                        alt="Studio Sára: masážní lehátko s dřevěnými nástroji, dřevěné obložení, krb a dvě křesla"
                        fill
                        preload
                        fetchPriority="high"
                        sizes="(min-width: 80rem) 38rem, (min-width: 64rem) 50vw, 92vw"
                        className="object-cover object-[50%_70%] motion-safe:animate-settle"
                    />
                </div>

                <div>
                    <h1 className="text-display max-lg:max-w-[17ch]">
                        Masáže a&nbsp;maderoterapie v&nbsp;Jaroměřicích nad&nbsp;Rokytnou
                    </h1>
                    <p className="mt-4 max-w-[42ch] text-lead text-ink-soft lg:mt-6">
                        Přijďte si odpočinout do studia obloženého dřevem. Nabízíme i&nbsp;stříhání
                        a&nbsp;manikúru.
                    </p>
                    <div id="hero-akce" className="mt-6 flex flex-wrap gap-3 lg:mt-9">
                        <BookLink className="grow sm:grow-0" />
                        <CallLink className="grow sm:grow-0" />
                    </div>
                </div>
            </div>
        </section>
    );
}
