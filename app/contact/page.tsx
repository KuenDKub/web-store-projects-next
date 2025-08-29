"use client";

import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import projects from "@/data/projects.json";
import { Project } from "@/types";
import { useSearchParams } from "next/navigation";

export default function ContactPage() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("project");

  const selectedProject = projectId ? projects.find((p) => p.id === projectId) : undefined;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Morphing Blobs */}
        <div className="absolute left-10 top-20 h-64 w-64 animate-pulse rounded-full bg-gradient-to-r from-primary-400/20 to-purple-400/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-80 w-80 animate-pulse rounded-full bg-gradient-to-r from-yellow-400/20 to-orange-400/20 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-r from-green-400/20 to-blue-400/20 blur-3xl delay-500"></div>
        <div className="delay-1500 absolute bottom-10 left-1/4 h-56 w-56 animate-pulse rounded-full bg-gradient-to-r from-pink-400/20 to-red-400/20 blur-3xl"></div>
        <div className="delay-2000 absolute right-1/4 top-10 h-48 w-48 animate-pulse rounded-full bg-gradient-to-r from-cyan-400/20 to-teal-400/20 blur-3xl"></div>

        {/* Floating Icons with Glow */}
        <div className="absolute left-20 top-1/4 animate-float text-3xl text-primary-400 drop-shadow-lg filter">📞</div>
        <div className="absolute right-24 top-1/3 animate-float text-2xl text-yellow-400 drop-shadow-lg filter delay-1000">
          💬
        </div>
        <div className="delay-2000 absolute bottom-1/4 left-1/3 animate-float text-4xl text-green-400 drop-shadow-lg filter">
          📧
        </div>
        <div className="delay-3000 absolute bottom-1/3 right-1/4 animate-float text-2xl text-purple-400 drop-shadow-lg filter">
          📱
        </div>
        <div className="delay-1500 absolute left-1/3 top-1/2 animate-float text-xl text-blue-400 drop-shadow-lg filter">
          💻
        </div>
        <div className="delay-2500 absolute right-1/3 top-1/4 animate-float text-3xl text-orange-400 drop-shadow-lg filter">
          🎯
        </div>

        {/* Animated Lines with Glow */}
        <div className="absolute left-0 top-1/2 h-px w-24 animate-pulse bg-gradient-to-r from-transparent via-primary-400 to-transparent shadow-lg"></div>
        <div className="absolute bottom-1/3 right-0 h-px w-20 animate-pulse bg-gradient-to-l from-transparent via-yellow-400 to-transparent shadow-lg delay-500"></div>
        <div className="absolute left-1/4 top-0 h-24 w-px animate-pulse bg-gradient-to-b from-transparent via-green-400 to-transparent shadow-lg delay-1000"></div>
        <div className="delay-1500 absolute bottom-0 right-1/4 h-32 w-px animate-pulse bg-gradient-to-t from-transparent via-purple-400 to-transparent shadow-lg"></div>

        {/* Floating Particles */}
        <div className="absolute left-10 top-1/2 h-2 w-2 animate-float rounded-full bg-primary-400/60 shadow-lg delay-500"></div>
        <div className="absolute right-16 top-1/4 h-1 w-1 animate-float rounded-full bg-yellow-400/60 shadow-lg delay-1000"></div>
        <div className="delay-2000 absolute bottom-16 left-1/4 h-3 w-3 animate-float rounded-full bg-green-400/60 shadow-lg"></div>
        <div className="delay-3000 absolute bottom-1/4 right-10 h-2 w-2 animate-float rounded-full bg-purple-400/60 shadow-lg"></div>
        <div className="delay-1500 absolute left-1/4 top-1/3 h-1 w-1 animate-float rounded-full bg-blue-400/60 shadow-lg"></div>
        <div className="delay-2500 absolute right-1/3 top-1/2 h-2 w-2 animate-float rounded-full bg-orange-400/60 shadow-lg"></div>

        {/* Rotating Elements */}
        <div className="absolute left-1/3 top-1/4 h-8 w-8 animate-spin-slow rounded-full border-2 border-primary-400/30 shadow-lg delay-1000"></div>
        <div className="delay-2000 absolute bottom-1/3 right-1/3 h-6 w-6 animate-spin-slow rounded-full border-2 border-yellow-400/30 shadow-lg"></div>
        <div className="delay-3000 absolute bottom-1/4 left-1/4 h-4 w-4 animate-spin-slow rounded-full border-2 border-green-400/30 shadow-lg"></div>

        {/* Wave Effects */}
        <div className="absolute bottom-0 left-0 h-16 w-full animate-pulse bg-gradient-to-t from-primary-400/10 via-transparent to-transparent"></div>
        <div className="absolute right-0 top-0 h-12 w-full animate-pulse bg-gradient-to-b from-yellow-400/10 via-transparent to-transparent delay-500"></div>

        {/* Geometric Patterns */}
        <div className="delay-1500 absolute left-1/4 top-1/4 h-12 w-12 animate-spin-slow rounded-lg border border-primary-400/20 shadow-lg"></div>
        <div className="delay-2500 absolute bottom-1/4 right-1/4 h-8 w-8 animate-spin-slow rounded-lg border border-yellow-400/20 shadow-lg"></div>

        {/* Enhanced Pattern */}
        <div className="opacity-8 absolute inset-0">
          <div className="h-full w-full bg-[radial-gradient(circle_at_40px_40px,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[length:80px_80px]"></div>
        </div>

        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full animate-pulse bg-[linear-gradient(rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
            <span className="mr-2 text-lg">📞</span>
            ติดต่อเรา
          </div>
          <h1 className="mb-6 animate-slide-up text-4xl font-bold text-gray-900 lg:text-6xl">พร้อมให้บริการคุณ</h1>
          <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
            ติดต่อเราเพื่อปรึกษาและสั่งซื้อโปรเจกต์ที่เหมาะกับธุรกิจของคุณ
            {selectedProject && (
              <span className="mt-2 block font-semibold text-primary-600">
                โปรเจกต์ที่เลือก: {selectedProject.title}
              </span>
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ContactInfo />
          <ContactForm projects={projects as Project[]} selectedProject={selectedProject} />
        </div>
      </div>
    </div>
  );
}
