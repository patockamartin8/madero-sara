import type { Metadata } from "next";
import { CallLink } from "@/components/ui/Actions";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Stránka nenalezena", robots: { index: false } };

export default function NotFound() {
    return (
        <section className="section">
            <div className="wrap">
                <h1 className="text-display">Tahle stránka tu není</h1>
                <p className="mt-5 max-w-[42ch] text-lead text-ink-soft">
                    Odkaz je nejspíš starý nebo má překlep. Služby, ceny i&nbsp;kontakt najdete na úvodní stránce.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="/">Na úvodní stránku</ButtonLink>
                    <CallLink />
                </div>
            </div>
        </section>
    );
}
