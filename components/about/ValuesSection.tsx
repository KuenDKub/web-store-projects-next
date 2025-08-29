"use client";

import { BoltIcon, CheckCircleIcon, ClockIcon, HeartIcon, ShieldCheckIcon } from "@heroicons/react/24/solid";

const ValuesSection = () => {
  const values = [
    {
      icon: CheckCircleIcon,
      title: "คุณภาพ",
      description: "มุ่งมั่นสร้างผลงานที่มีคุณภาพสูงสุด ทุกโปรเจกต์ผ่านการทดสอบอย่างเข้มงวด",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      delay: "0ms",
    },
    {
      icon: ClockIcon,
      title: "ตรงเวลา",
      description: "ส่งมอบงานตามกำหนดเวลาเสมอ เราให้ความสำคัญกับความตรงต่อเวลา",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      delay: "200ms",
    },
    {
      icon: HeartIcon,
      title: "ใส่ใจ",
      description: "ใส่ใจในทุกรายละเอียดของลูกค้า เข้าใจความต้องการและให้บริการอย่างเต็มที่",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      delay: "400ms",
    },
    {
      icon: BoltIcon,
      title: "นวัตกรรม",
      description: "พัฒนาเทคโนโลยีใหม่ๆ อย่างต่อเนื่อง เพื่อให้ลูกค้าได้ใช้เทคโนโลยีล่าสุด",
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      delay: "600ms",
    },
  ];

  return (
    <section className="mb-20">
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex animate-fade-in items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-700">
          <ShieldCheckIcon className="mr-2 h-4 w-4 animate-spin-slow" />
          ค่านิยมของเรา
        </div>
        <h2 className="mb-4 animate-slide-up text-4xl font-bold text-gray-900 lg:text-5xl">สิ่งที่เรายึดมั่น</h2>
        <p className="mx-auto max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
          ค่านิยมที่เราปฏิบัติและยึดมั่นในการให้บริการลูกค้าทุกคน
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {values.map((value, index) => {
          const IconComponent = value.icon;
          return (
            <div
              key={index}
              className="group transform animate-fade-in rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              style={{ animationDelay: value.delay }}
            >
              <div
                className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${value.bgColor} transition-transform duration-300 group-hover:scale-110`}
              >
                <IconComponent className={`h-8 w-8 ${value.iconColor} animate-pulse`} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-600">
                {value.title}
              </h3>
              <p className="leading-relaxed text-gray-600">{value.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ValuesSection;
