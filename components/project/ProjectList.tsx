"use client";

import { Project } from "@/types";
import { FunnelIcon, MagnifyingGlassIcon, SparklesIcon } from "@heroicons/react/24/solid";
import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";

interface ProjectListProps {
  projects: Project[];
  title: string;
  description: string;
}

const ProjectList = ({ projects, title, description }: ProjectListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  // Get unique tags
  const allTags = useMemo(() => {
    const tags = projects.flatMap((project) => project.tags);
    return Array.from(new Set(tags));
  }, [projects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = selectedTag === "" || project.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [projects, searchTerm, selectedTag]);

  // กำหนด grid columns ตามจำนวนโปรเจกต์
  const getGridCols = (count: number) => {
    if (count === 1) return "grid-cols-1 max-w-2xl mx-auto";
    if (count === 2) return "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50 py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Soft Blobs */}
        <div className="absolute left-10 top-20 h-64 w-64 animate-pulse rounded-full bg-primary-50/40 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-80 w-80 animate-pulse rounded-full bg-yellow-50/40 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-purple-50/30 blur-3xl delay-500"></div>
        <div className="delay-1500 absolute bottom-10 left-1/4 h-56 w-56 animate-pulse rounded-full bg-blue-50/30 blur-3xl"></div>
        <div className="delay-2000 absolute right-1/4 top-10 h-48 w-48 animate-pulse rounded-full bg-green-50/30 blur-3xl"></div>

        {/* Floating Code Symbols */}
        <div className="absolute left-20 top-1/4 animate-float text-2xl text-primary-300/40">{"</>"}</div>
        <div className="absolute right-24 top-1/3 animate-float text-xl text-yellow-300/40 delay-1000">{"{}"}</div>
        <div className="delay-2000 absolute bottom-1/4 left-1/3 animate-float text-3xl text-purple-300/40">{"<>"}</div>
        <div className="delay-3000 absolute bottom-1/3 right-1/4 animate-float text-lg text-blue-300/40">{"()"}</div>
        <div className="delay-1500 absolute left-1/3 top-1/2 animate-float text-xl text-green-300/40">{"[]"}</div>
        <div className="delay-2500 absolute right-1/3 top-1/4 animate-float text-2xl text-orange-300/40">{"//"}</div>

        {/* Animated Lines */}
        <div className="absolute left-0 top-1/3 h-px w-20 animate-pulse bg-gradient-to-r from-transparent via-primary-300 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 h-px w-16 animate-pulse bg-gradient-to-l from-transparent via-yellow-300 to-transparent delay-500"></div>
        <div className="absolute left-1/4 top-0 h-24 w-px animate-pulse bg-gradient-to-b from-transparent via-blue-300 to-transparent delay-1000"></div>
        <div className="delay-1500 absolute bottom-0 right-1/4 h-32 w-px animate-pulse bg-gradient-to-t from-transparent via-green-300 to-transparent"></div>

        {/* Floating Dots */}
        <div className="absolute left-10 top-1/2 h-2 w-2 animate-float rounded-full bg-primary-300/30 delay-500"></div>
        <div className="absolute right-16 top-1/4 h-1 w-1 animate-float rounded-full bg-yellow-300/30 delay-1000"></div>
        <div className="delay-2000 absolute bottom-16 left-1/4 h-3 w-3 animate-float rounded-full bg-purple-300/30"></div>
        <div className="delay-3000 absolute bottom-1/4 right-10 h-2 w-2 animate-float rounded-full bg-blue-300/30"></div>

        {/* Geometric Shapes */}
        <div className="absolute left-1/3 top-1/4 h-8 w-8 animate-spin-slow rounded-full border border-primary-200/20 delay-1000"></div>
        <div className="delay-2000 absolute bottom-1/3 right-1/3 h-6 w-6 animate-spin-slow rounded-full border border-yellow-200/20"></div>

        {/* Code Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[radial-gradient(circle_at_40px_40px,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:80px_80px]"></div>
        </div>

        {/* Subtle Grid */}
        <div className="opacity-3 absolute inset-0">
          <div className="h-full w-full bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
            <SparklesIcon className="mr-2 h-4 w-4 animate-spin-slow" />
            โปรเจกต์คุณภาพสูง
          </div>
          <h1 className="mb-6 animate-slide-up text-4xl font-bold text-gray-900 lg:text-6xl">{title}</h1>
          <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">{description}</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col gap-6 md:flex-row">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="ค้นหาโปรเจกต์ที่คุณต้องการ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-14 w-full rounded-xl border-0 bg-white px-12 py-4 text-lg shadow-lg transition-all duration-300 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                />
              </div>
            </div>

            {/* Tag Filter */}
            <div className="relative">
              <FunnelIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="h-14 appearance-none rounded-xl border-0 bg-white px-12 py-4 text-lg shadow-lg transition-all duration-300 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <option value="">ทุกเทคโนโลยี</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <div className="inline-flex animate-fade-in items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-md">
            <SparklesIcon className="mr-2 h-4 w-4 text-primary-600" />
            พบ {filteredProjects.length} โปรเจกต์
            {searchTerm && ` สำหรับ "${searchTerm}"`}
            {selectedTag && ` ในเทคโนโลยี "${selectedTag}"`}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className={`grid gap-8 ${getGridCols(filteredProjects.length)}`}>
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <MagnifyingGlassIcon className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">ไม่พบโปรเจกต์</h3>
            <p className="text-gray-500">ลองเปลี่ยนคำค้นหาหรือเลือกเทคโนโลยีอื่น</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
