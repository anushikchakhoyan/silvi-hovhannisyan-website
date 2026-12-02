import * as React from "react";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "outline" | "solidAccent";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  // Փոքր չափս՝ հատկապես հարմար mobile-ի և կոմպակտ հատվածների համար
  sm: "h-9 px-3.5 text-xs gap-1.5",
  // Բջջայինում փոքր (sm), իսկ sm/md էկրաններից սկսած՝ միջին չափս
  md: "h-9 px-3.5 text-xs sm:h-11 sm:px-5 sm:text-sm gap-2",
  lg: "h-10 px-4 text-xs sm:h-12 sm:px-7 sm:text-sm gap-2.5",
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline: [
    "bg-[var(--page-surface)] text-[var(--page-foreground)]",
    "border border-[var(--page-border)]",
    "hover:border-[var(--page-accent)] hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)]",
    "active:scale-[0.99]",
  ].join(" "),
  solidAccent: [
    "bg-[var(--page-accent)] text-white",
    "border border-[var(--page-accent)]",
    "hover:border-[var(--page-accent-hover)] hover:bg-[var(--page-accent-hover)]",
    "active:scale-[0.99]",
  ].join(" "),
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      size = "md",
      variant = "outline",
      fullWidth = false,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={[
          "inline-flex items-center justify-center rounded-full font-[family-name:var(--font-sans)] font-semibold tracking-[0.04em] whitespace-nowrap select-none transition-all duration-200",
          "disabled:pointer-events-none disabled:opacity-45",
          SIZE_CLASSES[size],
          VARIANT_CLASSES[variant],
          fullWidth ? "w-full" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";