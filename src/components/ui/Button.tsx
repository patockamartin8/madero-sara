import type { ComponentProps } from "react";

const variants = {
    primary: "bg-honey text-ink hover:bg-honey-deep",
    outline: "text-ink ring-2 ring-inset ring-sage hover:bg-sage hover:text-paper",
    onDark: "text-paper ring-2 ring-inset ring-paper/60 hover:bg-paper hover:text-ink hover:ring-paper",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & { variant?: keyof typeof variants };

export const buttonClass = (variant: keyof typeof variants = "primary") =>
    `inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-[1.0625rem] leading-tight font-semibold transition-[background-color,color,scale] duration-200 active:scale-[0.98] ${variants[variant]}`;

export function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
    return <a className={`${buttonClass(variant)} ${className}`} {...props} />;
}
