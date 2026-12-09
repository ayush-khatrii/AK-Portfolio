import { ArrowDown, FileText } from "lucide-react";
import { aboutContent } from "@/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SocialLinks from "@/components/SocialLinks";
import NeonGlyphs from "@/components/NeonGlyphs";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col pb-8 sm:pb-6"
    >
      <div
        aria-hidden="true"
        className="hero-glyph-field relative left-1/2 mt-[calc(3.5rem+2px-6rem)] min-h-[260px] w-screen flex-1 -translate-x-1/2 overflow-hidden sm:mt-[calc(4.25rem+2px-6rem)] md:left-auto md:mt-0 md:w-full md:translate-x-0"
      >
        <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_52%,transparent)]">
          <NeonGlyphs
               colors={["#a6f3fa","#ea6fe0","#6fd6f7","#d351b6","#5aaef0"]}
               cellSize={16}
               depth={4}
               tilt={60}
               turn={0}
               perspective={70}
               sway={0.5}
               density={0.1}
               speed={0.15}
               trails={0.25}
               glow={0.75}
               scramble={0.5}
               fade={0.75}
               aberration={0.5}
               mouseInteraction
               burstOnClick
               characters="0123456789ABCDEF"
               rotation={0}
               flicker={0.5}
               brightness={1}
               variation={0}
               opacity={0.92}
               intro
               lightMode={false}
          />
        </div>
      </div>

      <Reveal className="relative grid gap-3 py-4 sm:gap-5  lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
        <div className="min-w-0">
          <div className="space-y-2 sm:space-y-3">
            <Badge
              variant="outline"
              className="gap-2 rounded-full py-1 pl-2 pr-3 font-mono text-sm font-normal uppercase tracking-wider text-muted-foreground"
            >
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Open to opportunities
            </Badge>

            <h1
              id="hero-title"
              className="silver-type w-fit max-w-full pb-[0.08em] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl md:text-6xl"
            >
              {aboutContent.name}.
            </h1>

            <p className="text-lg font-medium tracking-tight text-foreground/80">
              {aboutContent.role}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild size="sm" className="h-11 gap-2 px-4">
                <a href="#about">
                  About me <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-11 gap-2 px-4 shadow-none"
              >
                <a
                  href="/resume-ak.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="size-3.5" /> Résumé
                </a>
              </Button>
            </div>
          </div>

          <p className="mt-3 max-w-[52ch] text-pretty text-base leading-7 text-muted-foreground sm:mt-4">
            I build thoughtful web experiences and dependable backend services
            that feel simple to use.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 ">
          <SocialLinks variant="icon" />
        </div>
      </Reveal>
    </section>
  );
}
