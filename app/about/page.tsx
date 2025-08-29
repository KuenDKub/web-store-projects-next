"use client";

import AboutHero from "@/components/about/AboutHero";
import MissionVision from "@/components/about/MissionVision";
import StatsSection from "@/components/about/StatsSection";
import TeamSection from "@/components/about/TeamSection";
import ValuesSection from "@/components/about/ValuesSection";

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-purple-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Soft Blobs */}
        <div className="absolute left-10 top-20 h-64 w-64 animate-pulse rounded-full bg-primary-50/40 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-80 w-80 animate-pulse rounded-full bg-yellow-50/40 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-purple-50/30 blur-3xl delay-500"></div>
        <div className="delay-1500 absolute bottom-10 left-1/4 h-56 w-56 animate-pulse rounded-full bg-blue-50/30 blur-3xl"></div>
        <div className="delay-2000 absolute right-1/4 top-10 h-48 w-48 animate-pulse rounded-full bg-green-50/30 blur-3xl"></div>

        {/* Floating Elements */}
        <div className="absolute left-20 top-1/4 animate-float text-2xl text-primary-300/40">💼</div>
        <div className="absolute right-24 top-1/3 animate-float text-xl text-yellow-300/40 delay-1000">🎯</div>
        <div className="delay-2000 absolute bottom-1/4 left-1/3 animate-float text-3xl text-purple-300/40">🌟</div>
        <div className="delay-3000 absolute bottom-1/3 right-1/4 animate-float text-lg text-blue-300/40">🚀</div>
        <div className="delay-1500 absolute left-1/3 top-1/2 animate-float text-xl text-green-300/40">💡</div>
        <div className="delay-2500 absolute right-1/3 top-1/4 animate-float text-2xl text-orange-300/40">⭐</div>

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

        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[radial-gradient(circle_at_40px_40px,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:80px_80px]"></div>
        </div>

        {/* Subtle Grid */}
        <div className="opacity-3 absolute inset-0">
          <div className="h-full w-full bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>
      </div>

      <div className="relative z-10">
        <AboutHero />
        <div className="container-custom">
          <MissionVision />
          <StatsSection />
          <TeamSection />
          <ValuesSection />
        </div>
      </div>
    </div>
  );
}
