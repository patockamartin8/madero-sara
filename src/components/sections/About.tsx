import Image from "next/image";
import { CallLink } from "@/components/ui/Actions";
import { site } from "@/data/site";
import photo from "@/images/sara.webp";

export function About() {
    return (
        <section id="sara" className="section on-dark bg-moss text-paper">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[20rem_minmax(0,1fr)] md:items-center md:gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-20">
                <div className="relative aspect-3/4 w-full max-w-[26rem] overflow-hidden rounded-3xl">
                    <Image
                        src={photo}
                        alt="Sára při masáži dřevěným válečkem, vedle ní je vozík s dalšími nástroji"
                        fill
                        sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 20rem, 92vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h2 className="text-title">Kdo vás bude masírovat</h2>
                    <p className="mt-5 max-w-[44ch] text-lead text-linen">
                        Jmenuji se {site.owner}. V&nbsp;Jaroměřicích nad&nbsp;Rokytnou dělám masáže, maderoterapii
                        i&nbsp;stříhání.
                    </p>
                    <p className="mt-4 max-w-[44ch] text-lead text-linen">
                        Nevíte, kterou masáž vybrat? Zavolejte mi a&nbsp;poradím vám.
                    </p>
                    <CallLink variant="primary" className="mt-8 max-sm:w-full">
                        Zavolat Sáře
                    </CallLink>
                </div>
            </div>
        </section>
    );
}
