import * as React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "ghost"
    | "danger"
    | "success"
    | "outline";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default:
        "bg-kali-surface-hover/50 hover:bg-kali-surface-hover text-kali-text-secondary border border-kali-border",
      primary:
        "bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30",
      secondary:
        "bg-kali-surface border border-kali-border text-kali-text-secondary hover:border-kali-border hover:bg-kali-surface-hover",
      ghost:
        "hover:bg-kali-surface-hover hover:text-kali-text-primary text-kali-text-secondary border-transparent",
      danger:
        "bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30",
      success:
        "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30",
      outline:
        "border border-kali-border text-kali-text-secondary hover:bg-kali-surface",
    };

    const sizes = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-9 rounded-md px-3 py-1.5 text-xs",
      lg: "h-11 rounded-md px-8 text-base",
      icon: "h-10 w-10 p-2",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all active:scale-[0.98] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
