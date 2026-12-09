import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CodeXml, Film, MapPin } from "lucide-react";
import { work } from "@/constants";
import { Accordion } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import PortfolioAccordionItem from "@/components/PortfolioAccordionItem";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="pt-[var(--section-space)]">
      <Reveal><SectionHeading title="Work Experience" /></Reveal>
      <Accordion type="single" collapsible className="space-y-1.5">
        {work.map((item) => {
          const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
          return (
            <PortfolioAccordionItem
              key={item.workId ?? item.title}
              value={item.workId ?? item.title}
              title={item.position}
              marker={<Icon className="size-4" />}
              detail={<>
                <span>{item.title}</span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />{item.date}
                </span>
              </>}
            >
                <div className="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] sm:gap-6">
                  <div className="grid min-w-0 content-start justify-items-start gap-3">
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin aria-hidden="true" className="size-4 shrink-0" />
                      {item.location}
                    </p>
                    <div>
                      <h4 className="mb-1.5 text-sm font-semibold">Highlights</h4>
                      <ul className="list-disc space-y-1 pl-4 text-sm leading-5 text-muted-foreground marker:text-primary">
                        {item.content.map(point => <li key={point} className="pl-1">{point}</li>)}
                      </ul>
                    </div>
                    {item.workId && (
                      <Button asChild size="sm">
                        <Link href={`/work/${item.workId}`}>View experience <ArrowUpRight aria-hidden="true" /></Link>
                      </Button>
                    )}
                  </div>
                  <div className="min-w-0 self-start">
                    <h4 className="mb-1.5 text-sm font-semibold">Tech stack</h4>
                    <ul aria-label={`Technologies used at ${item.title}`} className="flex min-w-0 flex-wrap gap-1.5">
                      {item.techStack.map(tech => (
                        <li key={tech} className="max-w-full">
                          <Badge variant="outline" className="max-w-full whitespace-normal break-words rounded-md border-0 bg-secondary px-2.5 py-0.5 text-sm font-normal">{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
            </PortfolioAccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
