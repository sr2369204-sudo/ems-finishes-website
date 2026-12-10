import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { company, projects } from "@/data/site";
import ProjectDetailClient from "@/components/ProjectDetailClient";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: `مشروع غير موجود | ${company.fullNameAr}` };
  return {
    title: `${project.title} | ${company.fullNameAr}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3);
  return <ProjectDetailClient project={project} related={related} />;
}
