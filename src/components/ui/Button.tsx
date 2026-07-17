import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  children: ReactNode;
  href?: string;
  size?: "md" | "lg";
};

const variants = {
  primary:
    "bg-brand-green text-white hover:bg-brand-green-dark shadow-md shadow-brand-green/25",
  secondary:
    "bg-brand-charcoal text-white hover:bg-brand-charcoal/90",
  outline:
    "border-2 border-white text-white hover:bg-white hover:text-brand-charcoal",
  ghost:
    "border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white",
};

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  className = "",
  ...props
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
