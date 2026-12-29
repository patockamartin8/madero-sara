import Link from "next/link";
import { InstagramLink } from "@/components/ui/Actions";
import { footerLinks, site } from "@/data/site";

export function Footer() {
    return (
        <footer className="on-dark bg-moss pt-12 pb-36 text-paper lg:pb-14">
            <div className="wrap grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                    <p className="text-xl font-semibold tracking-tight">{site.name}</p>
                    <p className="mt-2 text-linen">
                        &copy; {new Date().getFullYear()} {site.owner}. Všechna práva vyhrazena.
                    </p>
                    <InstagramLink className="mt-2 hover:text-honey" />
                </div>
                <nav aria-label="Navigace v patičce">
                    <ul className="grid grid-cols-2 gap-x-8 lg:flex">
                        {footerLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="inline-flex min-h-12 min-w-11 items-center underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-honey"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
}
