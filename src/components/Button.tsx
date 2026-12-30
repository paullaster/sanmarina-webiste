import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 font-display text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-deep",
  secondary:
    "border border-border-strong text-ink hover:border-accent hover:text-accent",
  sun: "bg-sun text-accent-deep hover:bg-[#ffb13b] focus-visible:outline-white",
  inverse:
    "border border-white/40 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
} as const;

type Shared = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

type ButtonAsButton = Shared &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = Shared &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = "primary", className = "", ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const linkProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...linkProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  const { type = "button", ...restButtonProps } = buttonProps;
  return (
    <button type={type} className={classes} {...restButtonProps}>
      {children}
    </button>
  );
}
