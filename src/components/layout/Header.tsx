"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";

export function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const toggle = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setOpen(false);
            toggle.current?.focus();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <header className="relative z-30 bg-linen lg:sticky lg:top-0">
            <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 lg:min-h-20">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full link also scrolls to the top */}
                <a href="/" className="-my-1 py-2.5 text-xl font-semibold tracking-tight lg:text-2xl">
                    {site.name}
                </a>

                <nav aria-label="Hlavní navigace" className="hidden gap-9 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={link.href === pathname ? "page" : undefined}
                            className="py-3 font-medium underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-honey-deep aria-[current=page]:decoration-honey-deep"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <button
                    ref={toggle}
                    type="button"
                    onClick={() => setOpen((value) => !value)}
                    aria-expanded={open}
                    aria-controls="mobilni-menu"
                    className="-mr-3 inline-flex min-h-12 items-center gap-2 px-3 font-medium lg:hidden"
                >
                    {open ? "Zavřít" : "Menu"}
                    {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
                </button>
            </div>

            <nav
                id="mobilni-menu"
                aria-label="Mobilní navigace"
                hidden={!open}
                className="absolute inset-x-0 top-full bg-linen pb-6 shadow-[0_24px_32px_-20px_rgb(46_42_32/0.35)] lg:hidden"
            >
                <ul className="wrap">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={link.href === pathname ? "page" : undefined}
                                onClick={() => setOpen(false)}
                                className="flex min-h-14 items-center text-2xl font-medium underline decoration-transparent decoration-2 underline-offset-8 aria-[current=page]:decoration-honey-deep"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
