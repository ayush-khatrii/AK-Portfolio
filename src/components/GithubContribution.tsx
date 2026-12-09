"use client";

import { cloneElement, useState } from "react";
import GitHubCalendar, { type Props as CalendarProps } from "react-github-calendar";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const calendarTheme: CalendarProps["theme"] = {
  dark: [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ],
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

type RenderBlock = NonNullable<CalendarProps["renderBlock"]>;

export default function GithubContribution() {
  const [openDate, setOpenDate] = useState<string | null>(null);

  const renderBlock: RenderBlock = (block, { count, date }) => {
    const label = `${count} ${count === 1 ? "contribution" : "contributions"} on ${dateFormatter.format(new Date(date))}`;
    return (
      <Tooltip
        open={openDate === date}
        onOpenChange={(open) => setOpenDate((current) => {
          if (open) return date;
          return current === date ? null : current;
        })}
      >
        <TooltipTrigger asChild>
          {cloneElement(block, {
            "aria-label": label,
            onClick: (event: React.MouseEvent<SVGRectElement>) => {
              if ((event.nativeEvent as PointerEvent).pointerType !== "touch") return;
              event.preventDefault();
              setOpenDate((current) => current === date ? null : date);
            },
          })}
        </TooltipTrigger>
        <TooltipPortal>
          <TooltipContent>{label}</TooltipContent>
        </TooltipPortal>
      </Tooltip>
    );
  };

  return (
    <section className="section-shell">
      <Reveal>
        <SectionHeading title="GitHub Graph" />
      </Reveal>
      <Card
        data-lenis-prevent
        className="min-w-0 rounded-xl border border-border bg-card px-4 py-4 sm:px-5"
      >
        <TooltipProvider delayDuration={120} disableHoverableContent>
          <GitHubCalendar
            blockSize={12}
            blockMargin={5}
            blockRadius={2}
            fontSize={14}
            colorScheme="dark"
            theme={calendarTheme}
            showWeekdayLabels
            weekStart={1}
            username="ayush-khatrii"
            renderBlock={renderBlock}
          />
        </TooltipProvider>
      </Card>
    </section>
  );
}
