import { bindShortWords, formatMinutes, formatPrice, priceList } from "@/data/site";
import { BookLink } from "@/components/ui/Actions";

export function PriceList() {
    return (
        <section id="cenik" className="section">
            <div className="wrap lg:grid lg:grid-cols-[4fr_7fr] lg:gap-20">
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <h2 className="text-title">Ceník masáží</h2>
                    <BookLink className="mt-8 max-lg:hidden" />
                </div>
                <div>
                    <ul className="mt-9 grid gap-9 lg:mt-1 lg:gap-12">
                        {priceList.map((treatment) => (
                            <li key={treatment.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6">
                                <h3 className="text-xl leading-snug font-semibold tracking-tight lg:text-2xl">
                                    {treatment.name}
                                </h3>
                                <p className="text-right text-xl leading-snug font-semibold tabular-nums lg:text-2xl">
                                    {formatPrice(treatment.price)}
                                    <span className="block text-base font-medium text-sage">
                                        {formatMinutes(treatment.minutes)}
                                    </span>
                                </p>
                                <p className="col-span-2 mt-2 max-w-[56ch] text-ink-soft lg:col-span-1 lg:-mt-3">
                                    {bindShortWords(treatment.description)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
