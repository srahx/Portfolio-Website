import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "gradient";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        {
          default: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
          outline: "border border-white/10 text-muted-foreground bg-white/5",
          gradient:
            "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-purple-300 border border-purple-500/20",
        }[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
