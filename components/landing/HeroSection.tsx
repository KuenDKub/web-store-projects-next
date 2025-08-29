"use client";

import { ArrowRightIcon, BoltIcon, CheckCircleIcon, StarIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-20 h-72 w-72 animate-pulse rounded-full bg-yellow-300/10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-96 w-96 animate-pulse rounded-full bg-blue-300/10 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 transform animate-pulse rounded-full bg-white/5 blur-3xl delay-500"></div>

        {/* Morphing Shapes */}
        <div className="absolute left-1/4 top-1/4 h-32 w-32 animate-spin-slow rounded-full bg-gradient-to-r from-primary-400/20 to-purple-400/20 blur-xl"></div>
        <div className="absolute bottom-1/4 right-1/4 h-24 w-24 animate-spin-slow rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl delay-1000"></div>

        {/* Floating Orbs */}
        <div className="absolute left-20 top-1/3 h-4 w-4 animate-float rounded-full bg-yellow-300/60 delay-0"></div>
        <div className="absolute right-32 top-1/2 h-3 w-3 animate-float rounded-full bg-blue-300/60 delay-1000"></div>
        <div className="delay-2000 absolute bottom-32 left-1/3 h-5 w-5 animate-float rounded-full bg-purple-300/60"></div>

        {/* Animated Waves */}
        <div className="absolute bottom-0 left-0 h-32 w-full animate-pulse bg-gradient-to-t from-primary-600/20 via-transparent to-transparent"></div>
        <div className="absolute right-0 top-0 h-24 w-full animate-pulse bg-gradient-to-b from-blue-400/10 via-transparent to-transparent delay-500"></div>
      </div>

      <div className="container-custom relative z-10 py-24">
        <div className="text-center text-white">
          {/* Badge with Animation */}
          <div className="mb-6 inline-flex animate-fade-in items-center rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <StarIcon className="mr-2 h-4 w-4 animate-spin-slow text-yellow-300" />
            <span className="text-sm font-medium">โปรเจกต์คุณภาพสูง 50+ โปรเจกต์สำเร็จ</span>
          </div>

          {/* Main Heading with Stagger Animation */}
          <h1 className="mb-6 animate-slide-up text-5xl font-bold leading-tight lg:text-7xl">
            <span className="block animate-fade-in delay-200">โปรเจกต์เว็บไซต์</span>
            <span className="delay-400 block animate-bounce-slow animate-fade-in text-yellow-300">สำเร็จรูป</span>
          </h1>

          <p className="delay-600 mx-auto mb-8 max-w-4xl animate-fade-in text-xl leading-relaxed text-blue-100 lg:text-2xl">
            ระบบจัดการธุรกิจครบครัน พร้อมใช้งานทันที
            <span className="font-semibold text-white">ช่วยให้ธุรกิจของคุณเติบโตได้อย่างรวดเร็ว</span>
          </p>

          {/* CTA Buttons with Hover Effects */}
          <div className="delay-800 mb-12 flex animate-fade-in flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="group transform rounded-xl bg-white px-8 py-4 text-lg font-bold text-primary-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-yellow-300 hover:shadow-xl"
            >
              ดูโปรเจกต์ทั้งหมด
              <ArrowRightIcon className="ml-2 inline h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group transform rounded-xl border-2 border-white px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white hover:text-primary-700"
            >
              ติดต่อเรา
            </Link>
          </div>

          {/* Trust Indicators with Fade In */}
          <div className="flex animate-fade-in flex-wrap items-center justify-center gap-8 text-blue-100 delay-1000">
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <CheckCircleIcon className="mr-2 h-5 w-5 animate-pulse text-green-300" />
              <span>พร้อมใช้งานทันที</span>
            </div>
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <BoltIcon className="mr-2 h-5 w-5 animate-pulse text-yellow-300 delay-500" />
              <span>ติดตั้งภายใน 24 ชั่วโมง</span>
            </div>
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <StarIcon className="mr-2 h-5 w-5 animate-pulse text-yellow-300 delay-1000" />
              <span>บริการสนับสนุน 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
