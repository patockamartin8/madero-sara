import { Star } from "lucide-react";
import { site } from "@/data/site";

/** Rating from Notino right below the opening, linked to the reviews themselves. */
export function Rating({ className = "" }: { className?: string }) {
    const { value, count } = site.rating;

    return (
        <aside aria-label="Hodnocení" className={`wrap pt-8 lg:pt-12 ${className}`}>
            <a
                href={site.notino}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 flex-wrap items-center gap-x-5 gap-y-1.5"
            >
                <span aria-hidden className="flex gap-1 text-honey-deep">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={26} strokeWidth={0} className="fill-current" />
                    ))}
                </span>
                <span className="text-2xl font-semibold tracking-tight tabular-nums">{value} z&nbsp;5</span>
                <span className="text-lg font-medium underline decoration-honey-deep decoration-2 underline-offset-8 transition-colors group-hover:text-sage">
                    {count} hodnocení na Notinu
                </span>
                <span className="sr-only">, otevře se v novém okně</span>
            </a>
        </aside>
    );
}
