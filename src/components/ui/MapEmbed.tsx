"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/data/site";
import { buttonClass } from "@/components/ui/Button";

const src = `https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=15&hl=cs&output=embed`;

/** Google Maps loads only on request: no third-party cookies or trapped scrolling before that. */
export function MapEmbed() {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className="grid min-h-44 place-items-center overflow-hidden rounded-3xl bg-blush-deep lg:min-h-[28rem]">
            {loaded ? (
                <iframe
                    src={src}
                    title="Mapa: Masáže Sára, Březinova 869, Jaroměřice nad Rokytnou"
                    allowFullScreen
                    className="h-full min-h-72 w-full border-0 lg:min-h-[28rem]"
                />
            ) : (
                <div className="px-6 py-8 text-center">
                    <button type="button" onClick={() => setLoaded(true)} className={buttonClass("outline")}>
                        <MapPin aria-hidden size={19} strokeWidth={2.25} />
                        Zobrazit mapu
                    </button>
                    <p className="mt-3 text-base">Načte se z&nbsp;Google Maps.</p>
                </div>
            )}
        </div>
    );
}
