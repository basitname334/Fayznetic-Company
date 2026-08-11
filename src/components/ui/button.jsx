import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill text-[15px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-sand-200 text-ink-950 shadow-sm hover:bg-sand-100 active:bg-sand-300",
        default:
          "bg-sand-200 text-ink-950 shadow-sm hover:bg-sand-100 active:bg-sand-300",
        outline:
          "border border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/5 active:bg-white/10",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-white/10 hover:text-white",
        link: "text-sand-200 underline-offset-4 hover:underline",
      },
      size: {
        default: "px-6 py-4",
        sm: "rounded-pill px-4 py-2 text-[13px]",
        lg: "rounded-pill px-8 py-5 text-[16px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

/**
 * shadcn Button with Fayznetic variants + link/anchor helpers.
 * variant: "primary" | "outline" | "default" | "secondary" | "ghost" | "link"
 * as: "button" | "link" (react-router) | "a"
 */
const Button = React.forwardRef(function Button(
  {
    className,
    variant = "primary",
    size = "default",
    asChild = false,
    as = "button",
    to,
    href,
    icon: Icon,
    iconPosition = "left",
    children,
    ...props
  },
  ref
) {
  const classes = cn(buttonVariants({ variant, size, className }));

  const content = (
    <>
      {Icon && iconPosition === "left" ? <Icon aria-hidden="true" /> : null}
      {children != null ? <span>{children}</span> : null}
      {Icon && iconPosition === "right" ? <Icon aria-hidden="true" /> : null}
    </>
  );

  if (asChild) {
    return (
      <Slot className={classes} ref={ref} {...props}>
        {children}
      </Slot>
    );
  }

  if (as === "link" && to) {
    return (
      <Link to={to} className={classes} ref={ref} {...props}>
        {content}
      </Link>
    );
  }

  if (as === "a" && href) {
    return (
      <a href={href} className={classes} ref={ref} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} ref={ref} {...props}>
      {content}
    </button>
  );
});

Button.displayName = "Button";

export { Button, buttonVariants };
export default Button;
