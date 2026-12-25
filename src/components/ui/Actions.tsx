import { Instagram, Phone } from "lucide-react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";

/** Main action: Notino opens in a new tab, so say it to screen readers. */
export function BookLink({ className }: { className?: string }) {
    return (
        <ButtonLink href={site.notino} target="_blank" rel="noopener noreferrer" className={className}>
            Rezervovat masáž
            <span className="sr-only"> na Notinu, otevře se v novém okně</span>
        </ButtonLink>
    );
}

export function CallLink({
    className,
    variant = "outline",
    children = "Zavolat",
}: {
    className?: string;
    variant?: "primary" | "outline" | "onDark";
    children?: React.ReactNode;
}) {
    return (
        <ButtonLink href={site.phone.href} variant={variant} className={className}>
            <Phone aria-hidden size={19} strokeWidth={2.25} />
            {children}
            <span className="sr-only"> na číslo {site.phone.full}</span>
        </ButtonLink>
    );
}

export function EmailLink({
    className,
    variant = "outline",
    children = "Napsat e-mail",
}: {
    className?: string;
    variant?: "outline" | "onDark";
    children?: React.ReactNode;
}) {
    return (
        <ButtonLink href={site.email.href} variant={variant} className={className}>
            {children}
        </ButtonLink>
    );
}

export function InstagramLink({ className = "", children = site.instagram.label }: { className?: string; children?: React.ReactNode }) {
    return (
        <a
            href={site.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-12 items-center gap-2.5 font-medium underline decoration-honey decoration-2 underline-offset-[0.3em] transition-colors ${className}`}
        >
            <Instagram aria-hidden size={22} strokeWidth={2} className="shrink-0" />
            {children}
            <span className="sr-only">, Instagram, otevře se v novém okně</span>
        </a>
    );
}
