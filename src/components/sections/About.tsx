import Image from "next/image";
import { CallLink, InstagramLink } from "@/components/ui/Actions";
import { site } from "@/data/site";
import photo from "@/images/sara.webp";

export function About() {
    return (
        <section id="sara" className="section on-dark bg-moss text-paper">
            {/* On phones a small portrait sits beside the heading, the text runs below both. */}
            <div className="wrap grid grid-cols-[min(38%,12rem)_minmax(0,1fr)] items-center gap-x-5 gap-y-6 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-x-20">
                <div className="relative aspect-3/4 overflow-hidden rounded-2xl md:rounded-3xl">
                    <Image
                        src={photo}
                        alt="Sára při masáži dřevěným válečkem, vedle ní je vozík s dalšími nástroji"
                        fill
                        sizes="(min-width: 64rem) 22rem, (min-width: 48rem) 20rem, 12rem"
                        className="object-cover"
                    />
                </div>
                <div className="contents md:block">
                    <h2 className="text-title">Kdo vás bude masírovat</h2>
                    <div className="col-span-2 md:mt-5">
                        <p className="max-w-[44ch] text-lead text-linen">
                            Jmenuji se {site.owner}. V&nbsp;Jaroměřicích nad&nbsp;Rokytnou dělám maderoterapii, klasické
                            masáže i&nbsp;masáže lávovými kameny.
                        </p>
                        <p className="mt-4 max-w-[44ch] text-lead text-linen">
                            Nevíte, kterou masáž vybrat? Zavolejte mi a&nbsp;poradím vám.
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-8">
                            <CallLink variant="primary" className="max-lg:hidden">
                                Zavolat Sáře
                            </CallLink>
                            <InstagramLink className="text-lg hover:text-honey">Sledujte mě na Instagramu</InstagramLink>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
