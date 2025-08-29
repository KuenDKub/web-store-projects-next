"use client";

import { ArrowRightIcon, StarIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-purple-900 py-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-10 h-96 w-96 animate-pulse rounded-full bg-primary-400/10 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 h-80 w-80 animate-pulse rounded-full bg-yellow-400/10 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-blue-400/10 blur-3xl delay-500"></div>

        {/* Floating Particles */}
        <div className="absolute left-20 top-20 h-2 w-2 animate-float rounded-full bg-yellow-300 delay-0"></div>
        <div className="absolute right-32 top-32 h-1 w-1 animate-float rounded-full bg-orange-300 delay-1000"></div>
        <div className="delay-2000 absolute bottom-20 left-1/3 h-3 w-3 animate-float rounded-full bg-red-300"></div>
        <div className="delay-3000 absolute bottom-32 right-1/4 h-2 w-2 animate-float rounded-full bg-pink-300"></div>
        <div className="delay-1500 absolute left-1/2 top-1/3 h-1 w-1 animate-float rounded-full bg-purple-300"></div>
        <div className="delay-2500 absolute right-1/3 top-1/2 h-2 w-2 animate-float rounded-full bg-yellow-400"></div>

        {/* Moving Lines */}
        <div className="absolute left-0 top-1/4 h-px w-32 animate-pulse bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 h-px w-24 animate-pulse bg-gradient-to-l from-transparent via-orange-400 to-transparent delay-1000"></div>
        <div className="absolute left-1/4 top-0 h-24 w-px animate-pulse bg-gradient-to-b from-transparent via-red-400 to-transparent delay-500"></div>
        <div className="delay-1500 absolute bottom-0 right-1/3 h-32 w-px animate-pulse bg-gradient-to-t from-transparent via-pink-400 to-transparent"></div>
      </div>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_30px_30px,rgba(255,255,255,0.1)_2px,transparent_2px)] bg-[length:60px_60px]"></div>
      </div>

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 h-full w-full animate-pulse bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="text-left">
            <div className="animate-fade-in">
              <div className="mb-4 inline-flex items-center rounded-full border border-yellow-400/30 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 px-4 py-2 backdrop-blur-sm">
                <StarIcon className="mr-2 h-4 w-4 animate-pulse text-yellow-300" />
                <span className="text-sm font-medium text-yellow-200">พร้อมเริ่มต้นธุรกิจ</span>
              </div>
            </div>

            <h2 className="mb-6 animate-slide-up text-4xl font-bold text-white lg:text-5xl">
              <span className="block">เริ่มต้นธุรกิจ</span>
              <span className="block bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent">
                ได้ทันทีวันนี้
              </span>
            </h2>

            <p className="mb-8 animate-fade-in text-lg leading-relaxed text-blue-100 delay-200">
              เลือกโปรเจกต์ที่เหมาะกับธุรกิจของคุณ และเริ่มต้นได้ทันที
              <span className="font-semibold text-white">พร้อมบริการสนับสนุนตลอด 24 ชั่วโมง</span>
            </p>

            <div className="delay-400 flex animate-fade-in flex-col gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-yellow-500 hover:via-orange-500 hover:to-red-600 hover:shadow-2xl"
              >
                ดูโปรเจกต์ทั้งหมด
                <ArrowRightIcon className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="animate-fade-in rounded-2xl border border-yellow-400/30 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 p-6 backdrop-blur-sm delay-300">
              <div className="mb-2 text-3xl font-bold text-yellow-300">50+</div>
              <div className="text-sm text-yellow-100">โปรเจกต์สำเร็จรูป</div>
            </div>
            <div className="delay-400 animate-fade-in rounded-2xl border border-orange-400/30 bg-gradient-to-br from-orange-500/20 to-red-500/20 p-6 backdrop-blur-sm">
              <div className="mb-2 text-3xl font-bold text-orange-300">24h</div>
              <div className="text-sm text-orange-100">ติดตั้งเสร็จ</div>
            </div>
            <div className="animate-fade-in rounded-2xl border border-red-400/30 bg-gradient-to-br from-red-500/20 to-pink-500/20 p-6 backdrop-blur-sm delay-500">
              <div className="mb-2 text-3xl font-bold text-red-300">100%</div>
              <div className="text-sm text-red-100">พร้อมใช้งาน</div>
            </div>
            <div className="delay-600 animate-fade-in rounded-2xl border border-pink-400/30 bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-6 backdrop-blur-sm">
              <div className="mb-2 text-3xl font-bold text-pink-300">24/7</div>
              <div className="text-sm text-pink-100">บริการสนับสนุน</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
