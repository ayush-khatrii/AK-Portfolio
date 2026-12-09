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
    <section id="experience" className="section-shell">
      <Reveal><SectionHeading title="Work Experience" /></Reveal>
      <Accordion type="single" collapsible className="divide-y divide-border/70 border-y border-border/70">
        {work.map((item) => {
          const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
          return (
            <AccordionItem
              key={item.workId}
              value={item.workId ?? item.title}
              className="group/experience relative overflow-hidden border-0 transition-colors data-[state=open]:bg-card/50"
            >
              <AccordionTrigger className="gap-2.5 px-1 py-3 text-left hover:no-underline press:no-underline sm:gap-3 sm:px-2 data-[state=open]:bg-[linear-gradient(120deg,#ffffff0d,transparent)] [&>svg]:size-7 [&>svg]:rounded-full [&>svg]:bg-secondary [&>svg]:p-1.5 [&>svg]:text-foreground [&[data-state=open]>svg]:bg-primary [&[data-state=open]>svg]:text-primary-foreground">
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-foreground/20 bg-[linear-gradient(140deg,#ffffff14,transparent)]">
                  <Icon className="size-4" strokeWidth={1.6} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug tracking-tight">{item.position}</span>
                    <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{item.title}</span>
                  </span>
                  <span className="shrink-0 text-sm font-normal leading-6 text-muted-foreground">{item.date}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-1 pb-3 pt-0 sm:px-2">
                <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                  <div className="min-w-0">
                    <p className="mb-2.5 flex items-center gap-2 text-sm text-muted-foreground"><MapPin aria-hidden="true" className="size-4 shrink-0" />{item.location}</p>
                    <h4 className="mb-2 text-sm font-semibold">Highlights</h4>
                    <ul className="list-disc space-y-1 pl-4 text-sm leading-5 text-muted-foreground marker:text-primary">
                      {item.content.map(point => <li key={point} className="pl-1">{point}</li>)}
                    </ul>
                    {item.workId && (
                      <Button asChild size="sm" className="mt-2 h-8">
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
