"use client";

import { project } from "@/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion } from "@/components/ui/accordion";
import PortfolioAccordionItem from "@/components/PortfolioAccordionItem";
import { ArrowUpRight, Github } from "lucide-react";

type ProjectItem = (typeof project)[number];

export default function ProjectRepository({ items, headingLevel = "h3" }: { items: ProjectItem[]; headingLevel?: "h2" | "h3" }) {
  return <Accordion type="multiple" className="space-y-1.5">
    {items.map((item, index) => <PortfolioAccordionItem
      key={item.title} value={item.title} title={item.title} headingLevel={headingLevel}
      marker={String(index + 1).padStart(2, "0")} detail={item.techStack.slice(0, 3).join(" / ")}>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">{item.desc}</p>
          <ul className="my-2 flex flex-wrap gap-1.5">{item.techStack.map(tech => <li key={tech}><Badge variant="secondary" className="rounded-md text-sm font-normal">{tech}</Badge></li>)}</ul>
          <div className="flex flex-wrap justify-start gap-3">
            {item.liveLink && <Button asChild size="sm"><a href={item.liveLink} target="_blank" rel="noopener noreferrer">Website <ArrowUpRight /></a></Button>}
            {item.githubLink && <Button asChild variant="outline" size="sm"><a href={item.githubLink} target="_blank" rel="noopener noreferrer"><Github />Source</a></Button>}
          </div>
    </PortfolioAccordionItem>)}
  </Accordion>;
}
