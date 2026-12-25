"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookLink, CallLink, EmailLink } from "@/components/ui/Actions";
import { servicePages } from "@/data/site";

/** Phone only. Appears once the buttons in the opening have scrolled away. */
export function ActionBar() {
    const [visible, setVisible] = useState(false);
    const pathname = usePathname();
    const service = Object.values(servicePages).find((page) => page.path === pathname);

    useEffect(() => {
        const heroActions = document.getElementById("hero-akce");
        if (!heroActions) return;
        const observer = new IntersectionObserver(([entry]) => {
            setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        });
        observer.observe(heroActions);
        return () => observer.disconnect();
    }, [pathname]);

    return (
        <div
            inert={!visible}
            role="group"
            aria-label="Rychlé objednání"
            className={`fixed inset-x-0 bottom-0 z-20 flex flex-wrap gap-2.5 bg-paper px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-12px_rgb(46_42_32/0.3)] transition-[translate,visibility] duration-300 ease-settle motion-reduce:transition-none lg:hidden ${visible ? "visible translate-y-0" : "invisible translate-y-full"}`}
        >
            {service?.order ? (
                <>
                    <CallLink variant="primary" className="grow-3 px-3">
                        {service.order}
                    </CallLink>
                    <EmailLink className="grow-2 px-3">E-mail</EmailLink>
                </>
            ) : (
                <>
                    <BookLink className="grow-3 px-3" />
                    <CallLink className="grow-2 px-3" />
                </>
            )}
        </div>
    );
}
