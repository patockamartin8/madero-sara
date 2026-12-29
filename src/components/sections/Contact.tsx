import { site } from "@/data/site";
import { InstagramLink } from "@/components/ui/Actions";
import { ButtonLink } from "@/components/ui/Button";
import { MapEmbed } from "@/components/ui/MapEmbed";

const directions = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export function Contact() {
    return (
        <section id="kontakt" className="section bg-blush">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:gap-20">
                <div>
                    <h2 className="text-title">Kde mě najdete</h2>
                    <address className="mt-6 not-italic">
                        <p className="text-lead">
                            {site.address.street}
                            <br />
                            {site.address.zip} {site.address.city}
                        </p>
                        <p className="mt-4 lg:mt-7">
                            <a
                                href={site.phone.href}
                                className="inline-flex min-h-12 items-center text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] leading-tight font-semibold tracking-tight tabular-nums underline decoration-clay decoration-3 underline-offset-[0.18em] transition-colors hover:text-mauve"
                            >
                                {site.phone.label}
                            </a>
                        </p>
                        <p className="mt-2">
                            <a
                                href={site.email.href}
                                className="inline-flex min-h-12 items-center text-lead font-medium [overflow-wrap:anywhere] underline decoration-clay decoration-2 underline-offset-[0.3em] transition-colors hover:text-mauve"
                            >
                                {site.email.label}
                            </a>
                        </p>
                        <p>
                            <InstagramLink className="text-lead hover:text-mauve" />
                        </p>
                    </address>
                    <ButtonLink href={directions} target="_blank" rel="noopener noreferrer" className="mt-7">
                        Navigovat ke studiu
                        <span className="sr-only">, otevře Google Maps v novém okně</span>
                    </ButtonLink>
                </div>
                <MapEmbed />
            </div>
        </section>
    );
}
