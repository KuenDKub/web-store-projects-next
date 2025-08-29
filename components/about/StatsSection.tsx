"use client";

const StatsSection = () => {
  return (
    <section className="mb-20 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700 p-12">
      <div className="mb-12 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold">ตัวเลขที่น่าประทับใจ</h2>
        <p className="text-xl text-blue-100">ผลงานที่เราภูมิใจนำเสนอ</p>
      </div>

      <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div className="text-center">
          <div className="mb-2 text-4xl font-bold text-yellow-300">50+</div>
          <div className="text-blue-100">โปรเจกต์สำเร็จ</div>
        </div>
        <div className="text-center">
          <div className="mb-2 text-4xl font-bold text-yellow-300">100+</div>
          <div className="text-blue-100">ลูกค้าพึงพอใจ</div>
        </div>
        <div className="text-center">
          <div className="mb-2 text-4xl font-bold text-yellow-300">5+</div>
          <div className="text-blue-100">ปีประสบการณ์</div>
        </div>
        <div className="text-center">
          <div className="mb-2 text-4xl font-bold text-yellow-300">24/7</div>
          <div className="text-blue-100">บริการสนับสนุน</div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
