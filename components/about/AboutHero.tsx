"use client";

import { BoltIcon, CheckCircleIcon, StarIcon, TrophyIcon } from "@heroicons/react/24/solid";

const AboutHero = () => {
  return (
    <section className="relative mb-20 overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 py-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute left-10 top-20 h-72 w-72 animate-pulse rounded-full bg-yellow-300/10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 h-96 w-96 animate-pulse rounded-full bg-blue-300/10 blur-3xl delay-1000"></div>
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 transform animate-pulse rounded-full bg-white/5 blur-3xl delay-500"></div>

        {/* Rotating Elements */}
        <div className="absolute left-1/4 top-1/4 h-16 w-16 animate-spin-slow rounded-full border border-yellow-300/20"></div>
        <div className="absolute bottom-1/4 right-1/4 h-12 w-12 animate-spin-slow rounded-full border border-blue-300/20 delay-1000"></div>

        {/* Floating Stars */}
        <div className="absolute left-20 top-1/3 animate-float text-2xl text-yellow-300/40">⭐</div>
        <div className="absolute right-32 top-1/2 animate-float text-xl text-blue-300/40 delay-1000">✨</div>
        <div className="delay-2000 absolute bottom-32 left-1/3 animate-float text-3xl text-white/30">🌟</div>

        {/* Animated Waves */}
        <div className="absolute bottom-0 left-0 h-24 w-full animate-pulse bg-gradient-to-t from-primary-700/20 via-transparent to-transparent"></div>
        <div className="absolute right-0 top-0 h-16 w-full animate-pulse bg-gradient-to-b from-blue-400/10 via-transparent to-transparent delay-500"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center text-white">
          {/* Badge with Animation */}
          <div className="mb-6 inline-flex animate-fade-in items-center rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <TrophyIcon className="mr-2 h-4 w-4 animate-spin-slow text-yellow-300" />
            <span className="text-sm font-medium">ผู้นำในอุตสาหกรรมเทคโนโลยี</span>
          </div>

          {/* Main Heading with Stagger Animation */}
          <h1 className="mb-6 animate-slide-up text-5xl font-bold leading-tight lg:text-7xl">
            <span className="block animate-fade-in delay-200">ทีมนักพัฒนา</span>
            <span className="delay-400 block animate-bounce-slow animate-fade-in text-yellow-300">มืออาชีพ</span>
          </h1>

          <p className="delay-600 mx-auto mb-8 max-w-4xl animate-fade-in text-xl leading-relaxed text-blue-100 lg:text-2xl">
            เราคือทีมที่เชี่ยวชาญในการสร้าง
            <span className="font-semibold text-white">โปรเจกต์เว็บไซต์สำเร็จรูปคุณภาพสูง</span>
            เพื่อช่วยให้ธุรกิจของคุณเติบโตได้อย่างรวดเร็วและมีประสิทธิภาพ
          </p>

          {/* Trust Indicators with Fade In */}
          <div className="flex animate-fade-in flex-wrap items-center justify-center gap-8 text-blue-100 delay-1000">
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <CheckCircleIcon className="mr-2 h-5 w-5 animate-pulse text-green-300" />
              <span>ประสบการณ์ 5+ ปี</span>
            </div>
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <BoltIcon className="mr-2 h-5 w-5 animate-pulse text-yellow-300 delay-500" />
              <span>โปรเจกต์สำเร็จ 50+</span>
            </div>
            <div className="flex items-center transition-transform duration-200 hover:scale-110">
              <StarIcon className="mr-2 h-5 w-5 animate-pulse text-yellow-300 delay-1000" />
              <span>ลูกค้าพึงพอใจ 100+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
