"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/Button";
import {
    askAgain,
    loadAnalytics,
    readConsent,
    removeAnalyticsCookies,
    saveConsent,
    subscribeToConsent,
} from "@/lib/analytics";

/** Its tallest size including the gap below it. */
const BAR_HEIGHT = 180;

const onServer = () => "unknown" as const;

/** Asks before anything is measured. Both answers look the same and take one tap. */
export function CookieConsent() {
    const consent = useSyncExternalStore(subscribeToConsent, readConsent, onServer);

    const [hasRoom, setHasRoom] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (consent === "granted") loadAnalytics();
        if (consent === "denied") removeAnalyticsCookies();
    }, [consent]);

    // On a small phone the question would cover the booking buttons, so it waits until they scroll above it.
    useEffect(() => {
        const keepClear = document.getElementById("hero-akce") ?? document.querySelector("header");
        if (consent !== null || hasRoom || !keepClear) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.boundingClientRect.bottom <= innerHeight - BAR_HEIGHT) setHasRoom(true);
            },
            { rootMargin: `0px 0px -${BAR_HEIGHT}px`, threshold: [0, 1] },
        );
        observer.observe(keepClear);
        return () => observer.disconnect();
    }, [consent, hasRoom, pathname]);

    if (consent !== null || !hasRoom) return null;

    return (
        <section
            aria-label="Souhlas s cookies"
            className="fixed inset-x-0 bottom-0 z-40 bg-paper px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-12px_rgb(46_42_32/0.4)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md sm:rounded-3xl sm:p-6"
        >
            <p className="text-base leading-snug">
                Můžu pomocí cookies od Googlu měřit, co lidi na webu zajímá?{" "}
                <Link href="/soukromi" className="py-3.5 underline decoration-honey-deep decoration-2 underline-offset-4">
                    Podrobnosti
                </Link>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button type="button" onClick={() => saveConsent("denied")} className={buttonClass("outline")}>
                    Odmítnout
                </button>
                <button type="button" onClick={() => saveConsent("granted")} className={buttonClass("outline")}>
                    Povolit
                </button>
            </div>
        </section>
    );
}

export function CookieSettings() {
    return (
        <button type="button" onClick={askAgain} className={buttonClass("outline")}>
            Změnit nastavení cookies
        </button>
    );
}
