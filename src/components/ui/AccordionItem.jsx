import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem as AccordionItemRoot,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Site accordion row built on shadcn/Radix Accordion.
 * Preserves the previous AccordionItem API used across sections.
 */
export default function AccordionItem({
  icon: Icon,
  title,
  children,
  defaultOpen = false,
  value,
}) {
  const itemValue = value || title;

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen ? itemValue : undefined}
    >
      <AccordionItemRoot value={itemValue}>
        <AccordionTrigger>
          <span className="flex items-center gap-3">
            {Icon ? <Icon size={19} className="shrink-0 text-white/80" /> : null}
            {title}
          </span>
        </AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItemRoot>
    </Accordion>
  );
}

export { Accordion, AccordionContent, AccordionItemRoot, AccordionTrigger };
