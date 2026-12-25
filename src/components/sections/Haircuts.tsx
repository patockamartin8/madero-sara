import Link from "next/link";
import { formatPrice, haircuts, servicePages } from "@/data/site";
import { CallLink, EmailLink } from "@/components/ui/Actions";

export function Haircuts() {
    return (
        <section id="holicstvi" className="section on-dark bg-moss text-paper">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
                <div className="contents lg:block">
                    <div>
                        <h2 className="text-title">Kadeřnictví pro dámy, pány i&nbsp;děti</h2>
                        <p className="mt-5 max-w-[40ch] text-lead text-linen">
                            Stříhám klasicky, za sucha. Objednat se můžete telefonicky nebo e-mailem.
                        </p>
                        <Link
                            href={servicePages.haircuts.path}
                            className="mt-3 inline-flex min-h-12 items-center text-lg font-semibold underline decoration-honey decoration-2 underline-offset-8 transition-colors hover:text-honey"
                        >
                            Více o kadeřnictví
                        </Link>
                    </div>
                    <div className="order-last flex flex-wrap gap-3 lg:mt-9">
                        <CallLink variant="primary" className="grow max-sm:px-4 sm:grow-0">
                            {servicePages.haircuts.order}
                        </CallLink>
                        <EmailLink variant="onDark" className="grow max-sm:px-4 sm:grow-0" />
                    </div>
                </div>
                <ul className="grid gap-6 self-center text-xl leading-snug font-medium lg:gap-8 lg:text-3xl">
                    {haircuts.map((cut) => (
                        <li key={cut.name} className="flex items-baseline justify-between gap-x-6 max-[20rem]:flex-wrap">
                            <span className="min-w-0">{cut.name}</span>
                            <span className="shrink-0 text-honey tabular-nums">{formatPrice(cut.price)}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
