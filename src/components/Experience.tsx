import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CodeXml, Film, MapPin } from "lucide-react";
import { work } from "@/constants";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-[var(--section-space)]">
      <Reveal><SectionHeading title="Work Experience" /></Reveal>
      <Accordion type="single" collapsible>
        {work.map((item) => {
          const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
          return (
            <AccordionItem
              key={item.workId}
              value={item.workId ?? item.title}
            >
              <AccordionTrigger>
                <span aria-hidden="true" className="shrink-0">
                  <Icon className="size-4" strokeWidth={1.6} />
                </span>
                <span className="grid min-w-0 flex-1 grid-cols-1 text-left sm:grid-cols-[1fr_auto] sm:items-center">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug tracking-tight">{item.position}</span>
                    <span className="block text-sm font-normal text-muted-foreground">{item.title}</span>
                  </span>
                  <span className="shrink-0 text-sm font-normal leading-6 text-muted-foreground">{item.date}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                  <div className="min-w-0">
                    <p className="mb-2.5 flex items-center gap-2 text-sm text-muted-foreground"><MapPin aria-hidden="true" className="size-4 shrink-0" />{item.location}</p>
                    <h4 className="mb-2 text-sm font-semibold">Highlights</h4>
                    <ul className="list-disc space-y-1 pl-4 text-sm leading-5 text-muted-foreground marker:text-primary">
                      {item.content.map(point => <li key={point} className="pl-1">{point}</li>)}
                    </ul>
                    {item.workId && (
                      <Button asChild>
                        <Link href={`/work/${item.workId}`}>View experience <ArrowUpRight aria-hidden="true" /></Link>
                      </Button>
                    )}
                  </div>
                  <div className="min-w-0 self-start">
                    <h4 className="mb-2.5 text-sm font-semibold">Tech stack</h4>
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
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
