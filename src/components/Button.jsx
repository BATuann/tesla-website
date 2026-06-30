import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none";

const variants = {
  primary:
    "bg-gold text-navy-deep hover:bg-gold-dark shadow-[0_8px_20px_-10px_rgba(247,181,0,0.8)] hover:shadow-[0_12px_26px_-10px_rgba(247,181,0,0.9)]",
  outline:
    "border border-navy/30 text-navy hover:border-navy hover:bg-navy/[0.04]",
  "outline-light":
    "border border-white/40 text-white hover:bg-white/10",
  ghost: "text-navy hover:bg-navy/[0.05]",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  fullWidth = false,
  className = "",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  const content = (
    <>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4" strokeWidth={2.5} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
