"use client";

import ProjectCard from "@/components/project/ProjectCard";
import projects from "@/data/projects.json";
import { Project } from "@/types";
import { ArrowRightIcon, StarIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const FeaturedProjects = () => {
  const featuredProjects = (projects as Project[]).slice(0, 3);
  const projectCount = featuredProjects.length;

  // กำหนด grid columns ตามจำนวนโปรเจกต์
  const getGridCols = () => {
    if (projectCount === 1) return "grid-cols-1 max-w-2xl mx-auto";
    if (projectCount === 2) return "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  };

  // ข้อความที่เหมาะสมกับจำนวนโปรเจกต์
  const getDescription = () => {
    if (projectCount === 1) {
      return "โปรเจกต์คุณภาพสูงที่เราแนะนำ พร้อมฟีเจอร์ครบครันและใช้งานง่าย";
    }
    if (projectCount === 2) {
      return "โปรเจกต์ยอดนิยมที่ลูกค้าเลือกใช้ พร้อมฟีเจอร์ครบครันและใช้งานง่าย";
    }
    return "โปรเจกต์ที่ลูกค้าเลือกใช้มากที่สุด พร้อมฟีเจอร์ครบครันและใช้งานง่าย";
  };

  return (
    <section className="relative overflow-hidden bg-white py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Soft Blobs */}
        <div className="absolute right-20 top-20 h-64 w-64 animate-pulse rounded-full bg-primary-50/40 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 h-96 w-96 animate-pulse rounded-full bg-yellow-50/40 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-purple-50/30 blur-3xl delay-500"></div>

        {/* Floating Icons */}
        <div className="absolute left-10 top-1/4 animate-float text-4xl text-primary-200/30">⚡</div>
        <div className="absolute right-16 top-1/3 animate-float text-3xl text-yellow-200/30 delay-1000">🚀</div>
        <div className="delay-2000 absolute bottom-1/4 left-1/4 animate-float text-5xl text-purple-200/30">💎</div>

        {/* Animated Lines */}
        <div className="absolute left-0 top-1/3 h-px w-20 animate-pulse bg-gradient-to-r from-transparent via-primary-200 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 h-px w-16 animate-pulse bg-gradient-to-l from-transparent via-yellow-200 to-transparent delay-500"></div>

        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[radial-gradient(circle_at_25px_25px,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:50px_50px]"></div>
        </div>
      </div>

      <div className="container-custom relative z-10">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
            <StarIcon className="mr-2 h-4 w-4 animate-spin-slow" />
            โปรเจกต์แนะนำ
          </div>
          <h2 className="mb-6 animate-slide-up text-4xl font-bold text-gray-900 lg:text-5xl">
            {projectCount === 1 ? "โปรเจกต์แนะนำ" : "โปรเจกต์ยอดนิยม"}
          </h2>
          <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">{getDescription()}</p>
        </div>

        <div className={`mb-12 grid gap-8 ${getGridCols()}`}>
          {featuredProjects.map((project, index) => (
            <div key={project.id} className="animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="delay-600 animate-fade-in text-center">
          <Link
            href="/projects"
            className="group inline-flex transform items-center rounded-xl bg-primary-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-primary-700 hover:shadow-xl"
          >
            ดูโปรเจกต์ทั้งหมด
            <ArrowRightIcon className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
