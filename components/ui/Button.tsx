"use client";

import { type ButtonHTMLAttributes } from "react";
import Link from "next/link";

type Variant = "gradient" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: string;
}

const variantStyles: Record<Variant, string> = {
  gradient:
    "bg-gradient-to-r from-secondary to-accent text-white hover:brightness-110 shadow-lg",
  outline:
    "border-2 border-white text-white hover:bg-white hover:text-primary",
  ghost: "text-white hover:bg-white/10",
};

export default function Button({
  variant = "gradient",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-300 cursor-pointer text-sm md:text-base";

  if (href) {
    return (
      <Link href={href} className={`${base} ${variantStyles[variant]} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button className={`${base} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
