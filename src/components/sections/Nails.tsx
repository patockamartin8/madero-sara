import Link from "next/link";
import { bindShortWords, formatPrice, nailCare, servicePages } from "@/data/site";
import { CallLink, EmailLink } from "@/components/ui/Actions";

export function Nails() {
    return (
        <section id="nehty" className="section bg-linen">
            <div className="wrap">
                <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
                    <h2 className="text-title">Manikúra a&nbsp;gel lak</h2>
                    <p className="max-w-[40ch] text-lead text-ink-soft">
                        Upravené nehty s&nbsp;gel lakem i&nbsp;bez něj. Objednat se můžete telefonicky nebo
                        e-mailem.
                    </p>
                </div>
                <ul className="mt-10 grid gap-9 md:grid-cols-2 md:gap-x-10 lg:mt-16 lg:gap-x-20 lg:gap-y-14">
                    {nailCare.map((item) => (
                        <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] content-start gap-x-6">
                            <h3 className="text-xl leading-snug font-semibold tracking-tight lg:text-2xl">
                                {item.name}
                            </h3>
                            <p className="text-right text-xl leading-snug font-semibold tabular-nums lg:text-2xl">
                                {formatPrice(item.price)}
                            </p>
                            {item.description && (
                                <p className="col-span-2 mt-2 max-w-[46ch] text-ink-soft">{bindShortWords(item.description)}</p>
                            )}
                        </li>
                    ))}
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-3 lg:mt-16">
                    <CallLink variant="primary" className="grow max-sm:px-4 sm:grow-0">
                        {servicePages.nails.order}
                    </CallLink>
                    <EmailLink className="grow max-sm:px-4 sm:grow-0" />
                    <Link
                        href={servicePages.nails.path}
                        className="inline-flex min-h-12 items-center text-lg font-semibold underline decoration-honey-deep decoration-2 underline-offset-8 transition-colors hover:text-sage max-sm:w-full sm:ml-4"
                    >
                        Více o manikúře a&nbsp;gel laku
                    </Link>
                </div>
            </div>
        </section>
    );
}
