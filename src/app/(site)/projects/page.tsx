import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects3/ProjectsPage";

export const metadata: Metadata = {
  title: "Projects | Marriotz Electromech & Engineering Projects",
  description:
    "Substations, EHV and HT lines, transformer centres, panels and statutory approvals delivered by Marriotz for utilities, industry, commercial and residential clients across Maharashtra.",
};

export default function Page() {
  return <ProjectsPage />;
}
