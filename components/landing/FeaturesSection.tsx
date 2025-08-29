"use client";

import { BoltIcon, CheckCircleIcon, StarIcon } from "@heroicons/react/24/solid";

const FeaturesSection = () => {
  const features = [
    {
      icon: CheckCircleIcon,
      title: "คุณภาพสูง",
      description: "โปรเจกต์ที่ผ่านการทดสอบและพัฒนาโดยทีมมืออาชีพ ใช้เทคโนโลยีล่าสุดและโค้ดคุณภาพสูง",
      bgColor: "bg-primary-100",
      iconColor: "text-primary-600",
    },
    {
      icon: BoltIcon,
      title: "พร้อมใช้งาน",
      description: "ติดตั้งและใช้งานได้ทันที พร้อมคู่มือการใช้งานอย่างละเอียด และการตั้งค่าเบื้องต้น",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: StarIcon,
      title: "สนับสนุน 24/7",
      description: "บริการสนับสนุนตลอด 24 ชั่วโมง พร้อมแก้ไขปัญหา และให้คำแนะนำการใช้งาน",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Geometric Patterns */}
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-gradient-to-br from-primary-100/30 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gradient-to-tl from-green-100/30 to-transparent blur-3xl"></div>

        {/* Floating Elements */}
        <div className="absolute left-1/4 top-1/4 h-2 w-2 animate-float rounded-full bg-primary-400/40 delay-0"></div>
        <div className="absolute right-1/3 top-1/3 h-1 w-1 animate-float rounded-full bg-green-400/40 delay-1000"></div>
        <div className="delay-2000 absolute bottom-1/4 left-1/3 h-3 w-3 animate-float rounded-full bg-purple-400/40"></div>

        {/* Animated Lines */}
        <div className="absolute left-0 top-1/2 h-px w-32 animate-pulse bg-gradient-to-r from-transparent via-primary-300 to-transparent"></div>
        <div className="absolute bottom-1/3 right-0 h-px w-24 animate-pulse bg-gradient-to-l from-transparent via-green-300 to-transparent delay-500"></div>

        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20px_20px,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
        </div>
      </div>

      <div className="container-custom relative z-10">
        <div className="mb-16 text-center">
          <h2 className="mb-6 animate-slide-up text-4xl font-bold text-gray-900 lg:text-5xl">ทำไมต้องเลือกเรา</h2>
          <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
            โปรเจกต์คุณภาพสูง พร้อมการสนับสนุนและบริการหลังการขายที่ครบครัน
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="transform animate-fade-in rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div
                  className={`h-16 w-16 ${feature.bgColor} mb-6 flex items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110`}
                >
                  <IconComponent className={`h-8 w-8 ${feature.iconColor} animate-pulse`} />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-600">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
