import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full resize-none rounded-xl border border-white/20 bg-transparent px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus-visible:border-clay focus-visible:ring-1 focus-visible:ring-clay disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
