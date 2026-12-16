import AccordionItem from "@/components/ui/AccordionItem";
import { FAQS } from "@/lib/content";

export default function FaqList() {
  return (
    <div className="faq" id="faq">
      {FAQS.map(([question, answer]) => (
        <AccordionItem key={question} title={question}>
          {answer}
        </AccordionItem>
      ))}
    </div>
  );
}
