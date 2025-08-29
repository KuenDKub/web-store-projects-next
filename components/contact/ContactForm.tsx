"use client";

import { useState } from "react";
import { CheckIcon, PaperAirplaneIcon, UserIcon, EnvelopeIcon, PhoneIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { Project } from "@/types";

interface ContactFormProps {
  projects: Project[];
  selectedProject?: Project;
}

const ContactForm = ({ projects, selectedProject }: ContactFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    selectedProject: selectedProject?.id || "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        selectedProject: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div className="transform rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg">
            <CheckIcon className="h-10 w-10 text-white" />
          </div>
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            ส่งข้อความสำเร็จ!
          </h2>
          <p className="text-lg text-gray-600">
            ขอบคุณสำหรับข้อความของคุณ เราจะติดต่อกลับโดยเร็วที่สุด
          </p>
          <div className="mt-6 rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-700">
              หมายเลขติดตาม: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="transform rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg">
          <PaperAirplaneIcon className="h-8 w-8 text-white" />
        </div>
        <h2 className="mb-2 text-3xl font-bold text-gray-900">ติดต่อเรา</h2>
        <p className="text-gray-600">กรอกข้อมูลด้านล่างเพื่อติดต่อเรา</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="group">
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              ชื่อ-นามสกุล *
            </label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="h-14 w-full rounded-xl border-0 bg-gray-50 px-12 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                placeholder="ชื่อ-นามสกุลของคุณ"
              />
            </div>
          </div>

          <div className="group">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              อีเมล *
            </label>
            <div className="relative">
              <EnvelopeIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="h-14 w-full rounded-xl border-0 bg-gray-50 px-12 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="group">
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              เบอร์โทรศัพท์ *
            </label>
            <div className="relative">
              <PhoneIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="h-14 w-full rounded-xl border-0 bg-gray-50 px-12 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                placeholder="081-234-5678"
              />
            </div>
          </div>

          <div className="group">
            <label
              htmlFor="company"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              บริษัท/องค์กร
            </label>
            <div className="relative">
              <BuildingOfficeIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="h-14 w-full rounded-xl border-0 bg-gray-50 px-12 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                placeholder="ชื่อบริษัทของคุณ"
              />
            </div>
          </div>
        </div>

        <div className="group">
          <label
            htmlFor="selectedProject"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            โปรเจกต์ที่สนใจ
          </label>
          <select
            id="selectedProject"
            name="selectedProject"
            value={formData.selectedProject}
            onChange={handleChange}
            className="h-14 w-full rounded-xl border-0 bg-gray-50 px-4 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            <option value="">เลือกโปรเจกต์ที่สนใจ</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title} - ฿{project.price.toLocaleString()}
              </option>
            ))}
          </select>
        </div>

        <div className="group">
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            ข้อความ *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full rounded-xl border-0 bg-gray-50 px-4 py-4 text-lg transition-all duration-300 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            placeholder="บอกเราเกี่ยวกับความต้องการของคุณ..."
          />
        </div>

        <button
          type="submit"
          className="group h-14 w-full transform rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl"
        >
          <span className="flex items-center justify-center">
            ส่งข้อความ
            <PaperAirplaneIcon className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
