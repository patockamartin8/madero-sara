import { site } from "@/data/site";

export type Consent = "granted" | "denied";

const KEY = "souhlas-mereni";
const YEAR = 365 * 24 * 60 * 60 * 1000;

const listeners = new Set<() => void>();
/** Keeps the answer for this visit when the browser refuses to store it. */
let answer: Consent | null = null;
let loaded = false;

const notify = () => listeners.forEach((listener) => listener());

export function subscribeToConsent(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
}

/** The visitor's answer, or null when we should ask (again after a year). */
export function readConsent(): Consent | null {
    if (answer) return answer;
    try {
        const stored = JSON.parse(localStorage.getItem(KEY) ?? "null");
        return stored && Date.now() - stored.at < YEAR ? stored.choice : null;
    } catch {
        return null;
    }
}

export function saveConsent(choice: Consent) {
    answer = choice;
    try {
        localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
    } catch {}
    // Only a reload stops Google once it runs.
    if (choice === "denied" && loaded) location.reload();
    else notify();
}

/** Shows the question again. */
export function askAgain() {
    answer = null;
    try {
        localStorage.removeItem(KEY);
    } catch {}
    notify();
}

/** Call on a page where Google does not run, it writes its cookies again when a page closes. */
export function removeAnalyticsCookies() {
    for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (!name.startsWith("_ga")) continue;
        document.cookie = `${name}=; Max-Age=0; path=/`;
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname}`;
    }
}

declare global {
    interface Window {
        dataLayer?: unknown[];
    }
}

/** Loads Google Tag Manager. Call only after consent; previews and localhost are never measured. */
export function loadAnalytics() {
    if (loaded || location.hostname !== new URL(site.url).hostname) return;
    loaded = true;

    const layer = (window.dataLayer ??= []);
    // Google reads consent commands only from a real `arguments` object, not from an array.
    const gtag: (...args: unknown[]) => void = function () {
        // eslint-disable-next-line prefer-rest-params
        layer.push(arguments);
    };
    gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
    });
    layer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${site.tagManager}`;
    document.head.append(script);
}
