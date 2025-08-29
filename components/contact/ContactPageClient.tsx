"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "./ContactForm";
import { Project } from "@/types";

interface ContactPageClientProps {
  projects: Project[];
}

export default function ContactPageClient({ projects }: ContactPageClientProps) {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("project");

  const selectedProject = projectId
    ? projects.find((p) => p.id === projectId)
    : undefined;

  return (
    <ContactForm
      projects={projects}
      selectedProject={selectedProject}
    />
  );
}
