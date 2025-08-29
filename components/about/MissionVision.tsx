"use client";

import { BoltIcon, EyeIcon, GlobeAltIcon, RocketLaunchIcon } from "@heroicons/react/24/solid";

const MissionVision = () => {
  return (
    <section className="mb-20">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
          <RocketLaunchIcon className="mr-2 h-4 w-4 animate-spin-slow" />
          พันธกิจและวิสัยทัศน์
        </div>
        <h2 className="mb-4 animate-slide-up text-4xl font-bold text-gray-900 lg:text-5xl">เป้าหมายของเรา</h2>
        <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
          เรามุ่งมั่นที่จะสร้างสรรค์และพัฒนาอย่างต่อเนื่อง เพื่อให้บริการที่ดีที่สุดแก่ลูกค้า
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="group transform animate-fade-in rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <BoltIcon className="h-8 w-8 text-white" />
          </div>
          <h3 className="mb-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-600">
            พันธกิจ
          </h3>
          <p className="leading-relaxed text-gray-700">
            สร้างโปรเจกต์เว็บไซต์สำเร็จรูปที่ตอบโจทย์ความต้องการของธุรกิจ ด้วยเทคโนโลยีที่ทันสมัยและคุณภาพที่สูง
            เพื่อช่วยให้ลูกค้าประสบความสำเร็จ และเติบโตได้อย่างยั่งยืน
          </p>
          <div className="mt-6 flex items-center text-sm text-primary-600">
            <BoltIcon className="mr-2 h-4 w-4" />
            <span>มุ่งมั่นสู่ความเป็นเลิศ</span>
          </div>
        </div>

        <div className="group transform animate-fade-in rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 shadow-lg transition-all delay-200 duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-600 to-gray-700 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <GlobeAltIcon className="h-8 w-8 text-white" />
          </div>
          <h3 className="mb-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-gray-700">
            วิสัยทัศน์
          </h3>
          <p className="leading-relaxed text-gray-700">
            เป็นผู้นำในการสร้างโปรเจกต์เว็บไซต์สำเร็จรูปที่ได้รับความไว้วางใจ และเป็นที่ยอมรับในอุตสาหกรรมเทคโนโลยี
            พร้อมขยายธุรกิจไปยังตลาดใหม่ และสร้างนวัตกรรมที่เปลี่ยนแปลงโลก
          </p>
          <div className="mt-6 flex items-center text-sm text-gray-600">
            <EyeIcon className="mr-2 h-4 w-4" />
            <span>มองไปสู่อนาคต</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
