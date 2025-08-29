"use client";

import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  StarIcon,
} from "@heroicons/react/24/solid";

const ContactInfo = () => {
  return (
    <div className="transform rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg">
          <StarIcon className="h-8 w-8 text-white" />
        </div>
        <h2 className="mb-2 text-3xl font-bold text-gray-900">ข้อมูลติดต่อ</h2>
        <p className="text-gray-600">พร้อมให้บริการคุณตลอด 24 ชั่วโมง</p>
      </div>

      <div className="space-y-8">
        <div className="transform rounded-xl bg-gradient-to-r from-primary-50 to-primary-100 p-6 transition-all duration-300 hover:scale-105">
          <h3 className="mb-4 flex items-center text-xl font-bold text-gray-900">
            <EnvelopeIcon className="mr-3 h-6 w-6 text-primary-600" />
            ติดต่อเราได้ที่
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center transition-transform duration-200 hover:scale-105">
              <EnvelopeIcon className="mr-3 h-5 w-5 text-primary-600" />
              <div>
                <p className="font-semibold text-gray-900">อีเมล</p>
                <p className="text-gray-700">contact@webstore.com</p>
              </div>
            </li>
            <li className="flex items-center transition-transform duration-200 hover:scale-105">
              <PhoneIcon className="mr-3 h-5 w-5 text-primary-600" />
              <div>
                <p className="font-semibold text-gray-900">โทรศัพท์</p>
                <p className="text-gray-700">081-234-5678</p>
              </div>
            </li>
            <li className="flex items-center transition-transform duration-200 hover:scale-105">
              <MapPinIcon className="mr-3 h-5 w-5 text-primary-600" />
              <div>
                <p className="font-semibold text-gray-900">ที่อยู่</p>
                <p className="text-gray-700">กรุงเทพมหานคร, ประเทศไทย</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="transform rounded-xl bg-gradient-to-r from-green-50 to-green-100 p-6 transition-all duration-300 hover:scale-105">
          <h3 className="mb-4 flex items-center text-xl font-bold text-gray-900">
            <ClockIcon className="mr-3 h-6 w-6 text-green-600" />
            เวลาทำการ
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">จันทร์ - ศุกร์:</span>
              <span className="text-gray-700">9:00 - 18:00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">เสาร์ - อาทิตย์:</span>
              <span className="text-gray-700">10:00 - 16:00</span>
            </div>
            <div className="mt-4 rounded-lg bg-green-600 p-3 text-center text-white">
              <p className="font-semibold">บริการสนับสนุน 24/7</p>
            </div>
          </div>
        </div>

        <div className="transform rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 p-6 transition-all duration-300 hover:scale-105">
          <h3 className="mb-4 flex items-center text-xl font-bold text-gray-900">
            <CheckCircleIcon className="mr-3 h-6 w-6 text-purple-600" />
            บริการของเรา
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center">
              <CheckCircleIcon className="mr-3 h-5 w-5 text-purple-600" />
              <span className="text-gray-700">โปรเจกต์เว็บไซต์สำเร็จรูป</span>
            </li>
            <li className="flex items-center">
              <CheckCircleIcon className="mr-3 h-5 w-5 text-purple-600" />
              <span className="text-gray-700">การติดตั้งและตั้งค่า</span>
            </li>
            <li className="flex items-center">
              <CheckCircleIcon className="mr-3 h-5 w-5 text-purple-600" />
              <span className="text-gray-700">การฝึกอบรมและการสนับสนุน</span>
            </li>
            <li className="flex items-center">
              <CheckCircleIcon className="mr-3 h-5 w-5 text-purple-600" />
              <span className="text-gray-700">การปรับแต่งตามความต้องการ</span>
            </li>
            <li className="flex items-center">
              <CheckCircleIcon className="mr-3 h-5 w-5 text-purple-600" />
              <span className="text-gray-700">บริการหลังการขาย 24/7</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
