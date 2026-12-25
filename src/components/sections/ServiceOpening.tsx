import { bindShortWords, formatPrice } from "@/data/site";
import { CallLink, EmailLink } from "@/components/ui/Actions";

type ServiceOpeningProps = {
    title: React.ReactNode;
    lead: React.ReactNode;
    order: string;
    services: readonly { name: string; price: number; summary?: string }[];
};

/** Opening of a service page: the price list takes the place the photo has on the home page. */
export function ServiceOpening({ title, lead, order, services }: ServiceOpeningProps) {
    return (
        <section className="bg-linen">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 pt-6 pb-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-x-14 lg:pt-10 lg:pb-24">
                <div>
                    <h1 className="text-display max-lg:max-w-[17ch]">{title}</h1>
                    <p className="mt-4 max-w-[42ch] text-lead text-ink-soft lg:mt-6">{lead}</p>
                    <div id="hero-akce" className="mt-6 flex flex-wrap gap-3 lg:mt-9">
                        <CallLink variant="primary" className="grow max-sm:px-4 sm:grow-0">
                            {order}
                        </CallLink>
                        <EmailLink className="grow max-sm:px-4 sm:grow-0" />
                    </div>
                </div>

                <div className="rounded-3xl bg-moss px-6 py-8 text-paper sm:px-10 sm:py-10 lg:px-12 lg:py-14">
                    <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-3xl">Ceník</h2>
                    <ul className="mt-6 grid gap-6 lg:mt-8 lg:gap-7">
                        {services.map((service) => (
                            <li key={service.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6">
                                <h3 className="text-xl leading-snug lg:text-2xl">{service.name}</h3>
                                <p className="text-xl leading-snug font-semibold text-honey tabular-nums lg:text-2xl">
                                    {formatPrice(service.price)}
                                </p>
                                {service.summary && (
                                    <p className="col-span-2 mt-1.5 max-w-[44ch] text-linen">{bindShortWords(service.summary)}</p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
