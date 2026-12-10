import type { Metadata } from "next";
import { company } from "@/data/site";
import ProjectsGrid from "@/components/ProjectsGrid";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: `مشروعاتنا | ${company.fullNameAr}`,
  description: "استعرض أحدث مشروعات التشطيبات والديكورات السكنية والفلل والمقرات الإدارية والتجارية من EMS.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsGrid />
      <Contact />
    </>
  );
}
