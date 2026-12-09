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
      <Accordion type="single" collapsible defaultValue={work[0].workId} className="space-y-3">
        {work.map((item) => {
          const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
          return (
            <AccordionItem
              key={item.workId}
              value={item.workId ?? item.title}
              className="group/experience relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors data-[state=open]:border-foreground/40 data-[state=open]:shadow-[0_-8px_32px_-24px_#ffffff80]"
            >
              <AccordionTrigger className="gap-3 px-4 py-5 text-left hover:no-underline press:no-underline sm:gap-5 sm:px-6 sm:py-6 data-[state=open]:bg-[linear-gradient(120deg,#ffffff0d,transparent)] [&>svg]:size-9 [&>svg]:rounded-full [&>svg]:bg-secondary [&>svg]:p-2 [&>svg]:text-foreground [&[data-state=open]>svg]:bg-primary [&[data-state=open]>svg]:text-primary-foreground">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-foreground/20 bg-[linear-gradient(140deg,#ffffff14,transparent)] sm:size-14">
                  <Icon className="size-5 sm:size-6" strokeWidth={1.6} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                  <span className="min-w-0">
                    <span className="block text-base font-semibold leading-snug tracking-tight sm:text-xl">{item.position}</span>
                    <span className="mt-1 block text-sm font-normal text-muted-foreground sm:text-base">{item.title}</span>
                  </span>
                  <span className="shrink-0 text-sm font-normal leading-6 text-muted-foreground">{item.date}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="border-t border-border px-4 pb-5 pt-5 sm:px-6 sm:pb-6">
                <div className="grid min-w-0 gap-6 lg:grid-cols-[1.2fr_1fr]">
                  <div className="min-w-0">
                    <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground"><MapPin aria-hidden="true" className="size-4 shrink-0" />{item.location}</p>
                    <h4 className="mb-3 text-base font-semibold">Highlights</h4>
                    <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-muted-foreground marker:text-primary">
                      {item.content.map(point => <li key={point} className="pl-1">{point}</li>)}
                    </ul>
                    {item.workId && (
                      <Button asChild size="sm" className="mt-5 h-10">
                        <Link href={`/work/${item.workId}`}>View experience <ArrowUpRight aria-hidden="true" /></Link>
                      </Button>
                    )}
                  </div>
                  <div className="min-w-0 self-start rounded-xl border border-border bg-[linear-gradient(135deg,#ffffff08,transparent)] p-4 sm:p-5">
                    <h4 className="mb-4 text-base font-semibold">Tech stack</h4>
                    <ul aria-label={`Technologies used at ${item.title}`} className="flex min-w-0 flex-wrap gap-2">
                      {item.techStack.map(tech => (
                        <li key={tech} className="max-w-full">
                          <Badge variant="outline" className="max-w-full whitespace-normal break-words rounded-lg border-foreground/25 bg-foreground/5 px-3 py-1.5 text-sm font-normal">{tech}</Badge>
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
