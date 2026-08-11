import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(function Input({ className, type, ...props }, ref) {
  return (
    <input
      type={type}
      className={cn(
        "flex w-full rounded-xl border border-white/20 bg-transparent px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus-visible:border-clay focus-visible:ring-1 focus-visible:ring-clay disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
