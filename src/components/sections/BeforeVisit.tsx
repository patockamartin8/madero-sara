import { bindShortWords } from "@/data/site";

const facts = [
    { term: "Termín", detail: "Kdykoliv po domluvě. Masáž si rezervujete na Notinu nebo telefonicky." },
    {
        term: "Zdraví",
        detail: "V těhotenství nebo když se s něčím léčíte, mi nejdřív zavolejte. Řekneme si, jestli je pro vás masáž vhodná.",
    },
    { term: "Platba", detail: "Hotově nebo přes QR kód." },
    { term: "Parkování", detail: "Přímo u domu, zdarma." },
];

export function BeforeVisit() {
    return (
        <section className="section on-dark bg-moss text-paper">
            <div className="wrap lg:grid lg:grid-cols-[4fr_7fr] lg:gap-20">
                <h2 className="text-title">Než přijdete na masáž</h2>
                <dl className="mt-8 grid gap-7 lg:mt-1 lg:gap-9">
                    {facts.map((fact) => (
                        <div key={fact.term} className="lg:grid lg:grid-cols-[11rem_1fr]">
                            <dt className="text-xl font-semibold tracking-tight lg:text-2xl">{fact.term}</dt>
                            <dd className="mt-1 max-w-[44ch] text-lead text-linen lg:mt-0">{bindShortWords(fact.detail)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
