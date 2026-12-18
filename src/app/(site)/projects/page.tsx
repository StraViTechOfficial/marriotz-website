import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/ui";
import { ProjectsGallery } from "@/components/projects/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects | Marriotz Electromech & Engineering Projects",
  description:
    "Substations, EHV and HT lines, transformer centres, panels and statutory approvals delivered by Marriotz for utilities, industry, commercial and residential clients across Maharashtra.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="OUR PROJECT PORTFOLIO"
        sub="A track record of turnkey electrical engineering across utility, industrial, commercial and residential sectors."
        image="/img/projects/switchyard.jpg"
      />
      <ProjectsGallery />
    </>
  );
}
