import { bindShortWords } from "@/data/site";

const everyVisit = [
    { term: "Platba", detail: "Hotově nebo přes QR kód." },
    { term: "Parkování", detail: "Přímo u domu, zdarma." },
];

export function BeforeVisit({
    booking = "Masáž si rezervujete na Notinu nebo telefonicky, stříhání a nehty telefonicky nebo e-mailem.",
}: {
    booking?: string;
}) {
    const facts = [{ term: "Termín", detail: `Kdykoliv po domluvě. ${booking}` }, ...everyVisit];

    return (
        <section className="section">
            <div className="wrap lg:grid lg:grid-cols-[4fr_7fr] lg:gap-20">
                <h2 className="text-title">Než přijdete</h2>
                <dl className="mt-8 grid gap-7 lg:mt-1 lg:gap-9">
                    {facts.map((fact) => (
                        <div key={fact.term} className="lg:grid lg:grid-cols-[11rem_1fr]">
                            <dt className="text-xl font-semibold tracking-tight lg:text-2xl">{fact.term}</dt>
                            <dd className="mt-1 max-w-[44ch] text-lead text-ink-soft lg:mt-0">{bindShortWords(fact.detail)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
