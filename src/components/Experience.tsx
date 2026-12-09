import { BriefcaseBusiness, CodeXml, Film } from "lucide-react";
import { work } from "@/constants";
import { WorkExperience } from "@/components/work-experience";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function Experience() {
  const experiences = work.map(item => {
    const Icon = item.workId === "freelance-video-editor" ? Film : item.workId === "self-employed" ? CodeXml : BriefcaseBusiness;
    return {
      id: item.workId ?? item.title,
      companyName: item.title,
      location: item.location,
      positions: [{
        id: item.workId ?? item.title,
        title: item.position,
        employmentPeriod: item.employmentPeriod,
        description: item.content.map(point => `- ${point}`).join("\n"),
        detailsHref: item.workId ? `/work/${item.workId}` : undefined,
        skills: item.techStack,
        icon: <Icon />,
        alwaysExpanded: true,
      }],
    };
  });

  return (
    <section id="experience" className="pt-[var(--section-space)]">
      <Reveal><SectionHeading title="Work Experience" /></Reveal>
      <WorkExperience experiences={experiences} className="px-0" />
    </section>
  );
}
