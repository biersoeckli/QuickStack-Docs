import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { AlternativeFaq } from '@/lib/alternatives';

export function AlternativeFaqAccordion({ items }: { items: AlternativeFaq[] }) {
  return (
    <Accordion className="w-full divide-y divide-border border-y border-border">
      {items.map((item, index) => (
        <AccordionItem key={item.q} value={index} className="border-0">
          <AccordionTrigger className="py-5 text-[15px] font-medium text-foreground hover:no-underline">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
