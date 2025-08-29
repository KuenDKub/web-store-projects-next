"use client";

import { CodeBracketIcon, PaintBrushIcon, UserGroupIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/solid";

const TeamSection = () => {
  return (
    <section className="mb-20">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
          <UserGroupIcon className="mr-2 h-4 w-4 animate-spin-slow" />
          ทีมของเรา
        </div>
        <h2 className="mb-4 animate-slide-up text-4xl font-bold text-gray-900 lg:text-5xl">ทีมมืออาชีพ</h2>
        <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
          ทีมนักพัฒนาที่เชี่ยวชาญและมีประสบการณ์ พร้อมให้บริการคุณด้วยความใส่ใจและคุณภาพสูงสุด
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="group transform animate-fade-in rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <CodeBracketIcon className="h-10 w-10 text-white" />
          </div>
          <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-600">
            นักพัฒนา
          </h3>
          <p className="mb-4 text-gray-600">
            ทีมนักพัฒนาที่เชี่ยวชาญในเทคโนโลยีต่างๆ และมีประสบการณ์ในการสร้างโปรเจกต์ที่ซับซ้อน
            พร้อมใช้เทคโนโลยีล่าสุดเพื่อสร้างผลงานคุณภาพสูง
          </p>
          <div className="flex items-center text-sm text-primary-600">
            <CodeBracketIcon className="mr-2 h-4 w-4" />
            <span>เชี่ยวชาญเทคโนโลยีล่าสุด</span>
          </div>
        </div>

        <div className="group transform animate-fade-in rounded-2xl bg-white p-8 shadow-lg transition-all delay-200 duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-green-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <PaintBrushIcon className="h-10 w-10 text-white" />
          </div>
          <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-600">
            นักออกแบบ
          </h3>
          <p className="mb-4 text-gray-600">
            ทีมออกแบบที่สร้างประสบการณ์ผู้ใช้ที่สวยงามและใช้งานง่าย
            พร้อมเข้าใจความต้องการของลูกค้าและสร้างสรรค์ผลงานที่โดดเด่น
          </p>
          <div className="flex items-center text-sm text-green-600">
            <PaintBrushIcon className="mr-2 h-4 w-4" />
            <span>สร้างสรรค์ผลงานที่โดดเด่น</span>
          </div>
        </div>

        <div className="delay-400 group transform animate-fade-in rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 to-purple-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <WrenchScrewdriverIcon className="h-10 w-10 text-white" />
          </div>
          <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-600">
            ทีมสนับสนุน
          </h3>
          <p className="mb-4 text-gray-600">
            ทีมที่พร้อมให้คำแนะนำและแก้ไขปัญหา ตลอด 24 ชั่วโมง พร้อมดูแลและสนับสนุนลูกค้าหลังการขายอย่างต่อเนื่อง
          </p>
          <div className="flex items-center text-sm text-purple-600">
            <WrenchScrewdriverIcon className="mr-2 h-4 w-4" />
            <span>บริการสนับสนุน 24/7</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
