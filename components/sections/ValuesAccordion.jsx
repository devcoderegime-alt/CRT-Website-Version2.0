import AccordionItem from "@/components/ui/AccordionItem";
import { VALUES } from "@/lib/content";

export default function ValuesAccordion() {
  return (
    <div id="acc">
      {VALUES.map(([icon, title, body], i) => (
        <AccordionItem key={title} icon={icon} title={title} defaultOpen={i === 0}>
          {body}
        </AccordionItem>
      ))}
    </div>
  );
}
