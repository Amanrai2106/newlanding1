import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  // Find related projects (same category, excluding current)
  // We use Main Category as the grouper since subcategories are unique per project
  const relatedProjects = projects.filter(
    (p) => p.category === project.category && p.id !== project.id
  );

  return <ProjectDetail project={project} relatedProjects={relatedProjects} />;
}
