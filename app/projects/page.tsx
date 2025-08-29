"use client";

import ProjectList from "@/components/project/ProjectList";
import projects from "@/data/projects.json";
import { Project } from "@/types";

export default function ProjectsPage() {
  return (
    <ProjectList
      projects={projects as Project[]}
      title="โปรเจกต์ทั้งหมด"
      description="เลือกโปรเจกต์ที่เหมาะกับธุรกิจของคุณ"
    />
  );
}
