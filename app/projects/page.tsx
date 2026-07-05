import type { Metadata } from "next";
import ProjectsPage from "@/components/pages/ProjectsPage";

export const metadata: Metadata = {
  title: "Projects — مشاريعنا",
  description:
    "Explore Energia Masr's portfolio: utility-scale solar plants, industrial substations, transmission lines, and smart commercial energy systems delivered across Egypt.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <ProjectsPage />;
}
