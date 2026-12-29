"use client";

import { useState } from "react";
import { bindShortWords, formatMinutes, formatPrice, needs } from "@/data/site";
import { BookLink } from "@/components/ui/Actions";

export function TreatmentPicker() {
    const [selected, setSelected] = useState(needs[0].id);
    const need = needs.find((item) => item.id === selected) ?? needs[0];

    return (
        <section id="masaze" className="section">
            <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[5fr_6fr] lg:gap-20">
                <fieldset className="min-w-0">
                    <legend>
                        <h2 className="max-w-[14ch] text-title">Vyberte masáž podle toho, co potřebujete</h2>
                    </legend>
                    <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(max(7.5rem,40%),1fr))] gap-2.5 lg:mt-10">
                        {needs.map((item) => (
                            <label
                                key={item.id}
                                className="flex min-h-16 items-center justify-center rounded-2xl bg-blush px-3 py-3 text-center text-lg leading-tight font-medium transition-colors hover:bg-blush-deep has-checked:bg-plum has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-mauve lg:min-h-20 lg:text-xl"
                            >
                                <input
                                    type="radio"
                                    name="potreba"
                                    value={item.id}
                                    checked={item.id === selected}
                                    onChange={() => setSelected(item.id)}
                                    className="sr-only"
                                />
                                {item.label}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div aria-live="polite" className="min-h-60 min-w-0 lg:min-h-80 lg:self-center">
                    <div key={need.id} className="motion-safe:animate-answer">
                        <ul className="grid gap-6">
                            {need.treatments.map((treatment) => (
                                <li key={treatment.id}>
                                    <h3 className="text-2xl leading-tight font-semibold tracking-tight lg:text-4xl">
                                        {treatment.name}
                                    </h3>
                                    <p className="mt-1.5 text-xl font-medium text-mauve tabular-nums lg:text-2xl">
                                        {formatMinutes(treatment.minutes)} za {formatPrice(treatment.price)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 max-w-[44ch] text-lead text-ink-soft">{bindShortWords(need.reason)}</p>
                        <BookLink className="mt-8 max-lg:hidden" />
                    </div>
                </div>
            </div>
        </section>
    );
}
