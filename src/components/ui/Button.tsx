import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-600 shadow-sm shadow-primary-500/20",
  secondary:
    "bg-accent-400 text-primary-900 hover:bg-accent-500 shadow-sm shadow-accent-500/20",
  outline:
    "border border-primary-300 text-primary-700 hover:bg-primary-50 bg-white",
  ghost: "text-primary-700 hover:bg-primary-50",
};

const sizeClasses: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

interface LinkButtonProps extends CommonProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface ButtonElProps
  extends CommonProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

export function Button(props: LinkButtonProps | ButtonElProps) {
  const { children, variant = "primary", size = "md", className } = props;
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary-500",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ("href" in props && props.href) {
    const { href, external, onClick } = props;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const { href: _href, ...rest } = props as ButtonElProps;
  void _href;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
