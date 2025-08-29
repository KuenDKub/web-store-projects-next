import projects from "@/data/projects.json";
import { Project } from "@/types";
import ProjectDetailClient from "../../../components/project/ProjectDetailClient";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

// Generate static params for static export
export async function generateStaticParams() {
  return (projects as Project[]).map((project) => ({
    slug: project.slug,
  }));
}

const ProjectDetailPage = ({ params }: ProjectDetailPageProps) => {
  const project = (projects as Project[]).find((p) => p.slug === params.slug);

  if (!project) {
    return null;
  }

  return <ProjectDetailClient project={project} />;
};

export default ProjectDetailPage;
