import type { CSSProperties, ReactNode } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Props = {
  value: string;
  title: string;
  marker: ReactNode;
  detail: ReactNode;
  children: ReactNode;
  headingLevel?: "h2" | "h3";
};

export default function PortfolioAccordionItem({ value, title, marker, detail, children, headingLevel }: Props) {
  return (
    <AccordionItem value={value} className="border-0">
      <SpotlightCard spotlightColor="var(--primary)" intensity={0.08} borderGlow={0.22} proximity={0} flare={false}
        className="!rounded-xl !p-0"
        style={{ "--spotlight-card-surface": "var(--card)", "--spotlight-card-border": "var(--border)", "--spotlight-card-shadow": "none" } as CSSProperties}>
        <AccordionTrigger headingLevel={headingLevel} className="group min-w-0 gap-3 px-4 py-3 text-left hover:no-underline [&>svg]:text-muted-foreground">
          <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center self-start font-mono text-sm text-muted-foreground">{marker}</span>
          <span className="grid min-w-0 flex-1 gap-1">
            <span className="text-base font-medium leading-5 tracking-tight group-hover:text-primary">{title}</span>
            <span className="flex flex-wrap items-center gap-x-3 text-sm font-normal leading-5 text-muted-foreground">{detail}</span>
          </span>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4 sm:pl-12">{children}</AccordionContent>
      </SpotlightCard>
    </AccordionItem>
  );
}
