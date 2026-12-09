import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CodeXml, Film, MapPin } from "lucide-react";
import { work } from "@/constants";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="pt-[var(--section-space)]">
      <Reveal><SectionHeading title="Work Experience" /></Reveal>
      <Accordion type="multiple" defaultValue={work.map(item => item.workId ?? item.title)}>
        {work.map((item) => {
          const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
          return (
            <AccordionItem
              key={item.workId ?? item.title}
              value={item.workId ?? item.title}
              className="border-0"
            >
              <AccordionTrigger>
                <span className="me-3 grid min-w-0 flex-1 grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-3 text-left">
                  <Icon aria-hidden="true" className="mt-px size-5 text-muted-foreground" strokeWidth={1.75} />
                  <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-normal leading-5 text-muted-foreground sm:grid sm:grid-cols-[minmax(0,1fr)_10rem] sm:gap-x-4">
                    <span className="w-full text-base font-semibold leading-snug tracking-tight text-foreground">
                      {item.position}
                    </span>
                    <span className="min-w-0 grow basis-28 sm:col-start-1">{item.title}</span>
                    <span className="inline-flex max-w-full basis-[9.5rem] items-center gap-1.5 tabular-nums sm:col-start-2 sm:row-span-2 sm:row-start-1">
                      <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />
                      {item.date}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] sm:gap-6 sm:ps-8">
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
                      <Button asChild>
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
              </AccordionContent>
              <Separator className="ms-8 w-auto bg-border/55" />
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
