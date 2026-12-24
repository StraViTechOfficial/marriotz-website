import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects3/ProjectsPage";

export const metadata: Metadata = {
  title: "Electrical Projects: Substations, Lines & Panels",
  description:
    "Electrical projects by Marriotz across Maharashtra: 132 kV and 33/11 kV substations, transmission and 33 kV lines, transformers, panels and MSEDCL works.",
};

export default function Page() {
  return <ProjectsPage />;
}
