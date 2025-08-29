"use client";

const StatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-gray-50 to-gray-100 py-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Diagonal Stripes */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-50/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-50/10 to-transparent"></div>

        {/* Floating Numbers */}
        <div className="absolute left-10 top-10 animate-float text-6xl font-bold text-primary-100/20">50+</div>
        <div className="absolute right-20 top-20 animate-float text-4xl font-bold text-green-100/20 delay-1000">
          100+
        </div>
        <div className="delay-2000 absolute bottom-10 left-1/4 animate-float text-5xl font-bold text-purple-100/20">
          5+
        </div>
        <div className="delay-3000 absolute bottom-20 right-1/3 animate-float text-3xl font-bold text-blue-100/20">
          24/7
        </div>

        {/* Animated Dots */}
        <div className="absolute left-1/3 top-1/4 h-2 w-2 animate-pulse rounded-full bg-primary-300/30"></div>
        <div className="absolute right-1/4 top-1/3 h-1 w-1 animate-pulse rounded-full bg-green-300/30 delay-500"></div>
        <div className="absolute bottom-1/3 left-1/2 h-3 w-3 animate-pulse rounded-full bg-purple-300/30 delay-1000"></div>

        {/* Subtle Waves */}
        <div className="absolute bottom-0 left-0 h-16 w-full animate-pulse bg-gradient-to-t from-primary-100/10 via-transparent to-transparent"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="group text-center">
            <div className="transform rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-2 animate-count-up text-4xl font-bold text-primary-600 transition-transform duration-300 group-hover:scale-110">
                50+
              </div>
              <div className="font-medium text-gray-600">โปรเจกต์สำเร็จ</div>
            </div>
          </div>
          <div className="group text-center">
            <div className="transform rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-2 animate-count-up text-4xl font-bold text-primary-600 transition-transform duration-300 group-hover:scale-110">
                100+
              </div>
              <div className="font-medium text-gray-600">ลูกค้าพึงพอใจ</div>
            </div>
          </div>
          <div className="group text-center">
            <div className="transform rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-2 animate-count-up text-4xl font-bold text-primary-600 transition-transform duration-300 group-hover:scale-110">
                5+
              </div>
              <div className="font-medium text-gray-600">ปีประสบการณ์</div>
            </div>
          </div>
          <div className="group text-center">
            <div className="transform rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-2 animate-count-up text-4xl font-bold text-primary-600 transition-transform duration-300 group-hover:scale-110">
                24/7
              </div>
              <div className="font-medium text-gray-600">บริการสนับสนุน</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
