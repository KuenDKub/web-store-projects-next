"use client";

import { Project } from "@/types";
import {
  ChartBarIcon,
  CheckIcon,
  CircleStackIcon,
  CloudIcon,
  CodeBracketIcon,
  CogIcon,
  CommandLineIcon,
  CpuChipIcon,
  CubeIcon,
  CurrencyDollarIcon,
  DevicePhoneMobileIcon,
  DocumentArrowDownIcon,
  DocumentChartBarIcon,
  DocumentTextIcon,
  EyeIcon,
  FireIcon,
  FolderIcon,
  KeyIcon,
  LockClosedIcon,
  MapPinIcon,
  PaintBrushIcon,
  PhotoIcon,
  PresentationChartLineIcon,
  ReceiptPercentIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  TableCellsIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { Button, Modal, ModalBody, ModalContent, ModalHeader, useDisclosure } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProjectDetailClientProps {
  project: Project;
}

// Helper function to get icon for feature
const getFeatureIcon = (feature: string) => {
  if (feature.includes("คลังรถยนต์")) return <CodeBracketIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("รูปภาพ") || feature.includes("อัปโหลด"))
    return <PhotoIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("ยืนยันตัวตน") || feature.includes("Authentication"))
    return <ShieldCheckIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("โบรกเกอร์") || feature.includes("ฟรีแลนซ์"))
    return <UserGroupIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("การขาย") || feature.includes("คอมมิชชัน"))
    return <CurrencyDollarIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("มือถือ") || feature.includes("Responsive"))
    return <DevicePhoneMobileIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("ค่าใช้จ่าย")) return <DocumentTextIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("รายงาน") || feature.includes("กำไร"))
    return <ChartBarIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("จัดการข้อมูล") || feature.includes("ยี่ห้อ"))
    return <CogIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("PDF")) return <DocumentArrowDownIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("Excel")) return <TableCellsIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("แดชบอร์ด") || feature.includes("Real-time"))
    return <PresentationChartLineIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("ผู้ใช้") || feature.includes("สิทธิ์")) return <KeyIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("จังหวัด") || feature.includes("ป้ายทะเบียน"))
    return <MapPinIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("ค่าใช้จ่ายละเอียด")) return <ReceiptPercentIcon className="h-6 w-6 text-primary-600" />;
  if (feature.includes("รูปภาพแบบจัดหมวดหมู่")) return <FolderIcon className="h-6 w-6 text-primary-600" />;
  return <CheckIcon className="h-6 w-6 text-primary-600" />;
};

// Helper function to get icon for technology
const getTechIcon = (tech: string) => {
  if (tech.includes("Next.js")) return <CommandLineIcon className="h-4 w-4" />;
  if (tech.includes("React")) return <CubeIcon className="h-4 w-4" />;
  if (tech.includes("TypeScript")) return <CodeBracketIcon className="h-4 w-4" />;
  if (tech.includes("Prisma")) return <CircleStackIcon className="h-4 w-4" />;
  if (tech.includes("PostgreSQL")) return <ServerIcon className="h-4 w-4" />;
  if (tech.includes("NextAuth")) return <LockClosedIcon className="h-4 w-4" />;
  if (tech.includes("Tailwind")) return <PaintBrushIcon className="h-4 w-4" />;
  if (tech.includes("Docker")) return <CloudIcon className="h-4 w-4" />;
  if (tech.includes("PM2")) return <CpuChipIcon className="h-4 w-4" />;
  if (tech.includes("ExcelJS")) return <DocumentChartBarIcon className="h-4 w-4" />;
  if (tech.includes("jsPDF")) return <DocumentTextIcon className="h-4 w-4" />;
  if (tech.includes("html2canvas")) return <PhotoIcon className="h-4 w-4" />;
  return <CodeBracketIcon className="h-4 w-4" />;
};

// Helper function to get sample images for project
const getSampleImages = (slug: string) => {
  // ใช้รูป placeholder สำหรับโปรเจกต์ทั่วไป
  const placeholderImages = [
    "https://via.placeholder.com/600x400/6366f1/ffffff?text=Dashboard",
    "https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Mobile+View",
    "https://via.placeholder.com/600x400/06b6d4/ffffff?text=Reports",
    "https://via.placeholder.com/600x400/10b981/ffffff?text=Settings",
    "https://via.placeholder.com/600x400/f59e0b/ffffff?text=Analytics",
  ];

  // สำหรับ CarDealer Pro ใช้รูปจริงที่มีอยู่
  if (slug === "car-management-system") {
    return [
      "/images/projects/car-management/samples/1.png",
      "/images/projects/car-management/samples/2.png",
      "/images/projects/car-management/samples/3.png",
      "/images/projects/car-management/samples/4.png",
    ];
  }

  return placeholderImages;
};

const ProjectDetailClient = ({ project }: ProjectDetailClientProps) => {
  // Check if this is the CarDealer Pro project for special styling
  const isCarDealerPro = project.slug === "car-management-system";
  const sampleImages = getSampleImages(project.slug);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
      {/* Animated Background Elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-blob absolute -right-40 -top-40 h-80 w-80 rounded-full bg-purple-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
        <div className="animate-blob animation-delay-2000 absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-yellow-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
        <div className="animate-blob animation-delay-4000 absolute left-40 top-40 h-80 w-80 rounded-full bg-pink-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
      </div>

      <div className="relative py-20">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav className="mb-8 animate-fade-in">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="transition-colors duration-200 hover:text-primary-600">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li>
                <Link href="/projects" className="transition-colors duration-200 hover:text-primary-600">
                  โปรเจกต์
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="font-medium text-primary-600">{project.title}</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <div className="mb-16 animate-fade-in text-center">
            {isCarDealerPro && (
              <div className="mb-6 inline-flex animate-bounce-slow items-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg">
                <FireIcon className="mr-2 h-4 w-4 animate-pulse" />
                โปรเจกต์ยอดนิยม
              </div>
            )}
            <h1 className="mb-6 animate-slide-up text-5xl font-bold text-gray-900 lg:text-6xl">{project.title}</h1>
            <p className="mx-auto mb-8 max-w-3xl animate-fade-in text-xl text-gray-600 delay-200">
              {project.description}
            </p>
            {isCarDealerPro && (
              <div className="delay-400 flex animate-fade-in items-center justify-center space-x-6">
                <div className="flex items-center text-lg font-semibold text-primary-600">
                  <StarIcon className="mr-1 h-5 w-5 animate-spin-slow text-yellow-400" />
                  4.9/5
                </div>
                <div className="text-lg font-semibold text-gray-600">•</div>
                <div className="flex items-center text-lg font-semibold text-gray-600">
                  <SparklesIcon className="mr-1 h-5 w-5 animate-pulse text-purple-400" />
                  50+ ลูกค้าใช้งาน
                </div>
              </div>
            )}
          </div>

          {/* Price Section */}
          <div className="mb-16 animate-fade-in rounded-3xl bg-gradient-to-r from-primary-50 via-purple-50 to-primary-100 p-8 shadow-2xl delay-300">
            <div className="text-center">
              <div className="mb-4 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent">
                ฿{project.price.toLocaleString()}
              </div>
              <p className="mb-6 text-lg text-gray-600">ราคาพร้อมติดตั้งและตั้งค่า</p>
              <Link
                href={`/contact?project=${project.id}`}
                className="hover:shadow-3xl group inline-flex items-center rounded-2xl bg-gradient-to-r from-primary-600 to-purple-600 px-10 py-5 text-xl font-bold text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:from-purple-600 hover:to-primary-600"
              >
                สั่งซื้อโปรเจกต์นี้
                <CheckIcon className="ml-3 h-6 w-6 transition-transform group-hover:scale-110" />
              </Link>
            </div>
          </div>

          {/* Sample Images Section */}
          <div className="delay-400 mb-16 animate-fade-in">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                รูปตัวอย่าง
              </span>
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sampleImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => {
                    setSelectedImage(image);
                    onOpen();
                  }}
                >
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={image}
                      alt={`ตัวอย่าง ${index + 1}`}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="absolute bottom-4 left-4 flex items-center text-white">
                      <EyeIcon className="mr-2 h-4 w-4" />
                      <span className="text-sm font-medium">ตัวอย่าง {index + 1}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16 animate-fade-in delay-500">
            <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                ฟีเจอร์หลัก
              </span>
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-purple-50 hover:shadow-2xl"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-primary-100 to-purple-100 transition-all duration-300 group-hover:from-primary-200 group-hover:to-purple-200">
                    {getFeatureIcon(feature)}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-primary-600">
                    {feature}
                  </h3>
                  <p className="leading-relaxed text-gray-600">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-16 animate-fade-in delay-700">
            <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
              <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                เทคโนโลยีที่ใช้
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {project.tags.map((tag, index) => {
                const getTechColor = (tech: string) => {
                  if (tech.includes("Next.js")) return "bg-black text-white hover:bg-gray-800";
                  if (tech.includes("React")) return "bg-blue-600 text-white hover:bg-blue-700";
                  if (tech.includes("TypeScript")) return "bg-blue-700 text-white hover:bg-blue-800";
                  if (tech.includes("Prisma")) return "bg-gray-800 text-white hover:bg-gray-900";
                  if (tech.includes("PostgreSQL")) return "bg-blue-800 text-white hover:bg-blue-900";
                  if (tech.includes("NextAuth")) return "bg-green-600 text-white hover:bg-green-700";
                  if (tech.includes("Tailwind")) return "bg-cyan-500 text-white hover:bg-cyan-600";
                  if (tech.includes("Docker")) return "bg-blue-500 text-white hover:bg-blue-600";
                  if (tech.includes("PM2")) return "bg-yellow-600 text-white hover:bg-yellow-700";
                  if (tech.includes("ExcelJS")) return "bg-green-700 text-white hover:bg-green-800";
                  if (tech.includes("jsPDF")) return "bg-red-600 text-white hover:bg-red-700";
                  if (tech.includes("html2canvas")) return "bg-purple-600 text-white hover:bg-purple-700";
                  return "bg-gray-600 text-white hover:bg-gray-700";
                };

                return (
                  <div
                    key={tag}
                    className={`flex items-center justify-center space-x-2 rounded-xl px-4 py-3 text-center text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105 ${getTechColor(tag)}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {getTechIcon(tag)}
                    <span>{tag}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="delay-900 animate-fade-in rounded-3xl bg-gradient-to-r from-primary-600 via-purple-600 to-primary-700 p-12 text-center text-white shadow-2xl">
            <div className="relative">
              {/* Animated background elements */}
              <div className="absolute inset-0">
                <div className="absolute left-10 top-10 h-32 w-32 animate-pulse rounded-full bg-white/10 blur-2xl"></div>
                <div className="absolute bottom-10 right-10 h-40 w-40 animate-pulse rounded-full bg-purple-300/10 blur-2xl delay-1000"></div>
                <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-white/5 blur-2xl delay-500"></div>
              </div>

              <div className="relative z-10">
                <h2 className="mb-4 text-4xl font-bold">พร้อมเริ่มต้นธุรกิจของคุณ?</h2>
                <p className="mb-8 text-xl text-purple-100">ระบบที่ครบครันสำหรับธุรกิจของคุณ</p>
                <Link
                  href={`/contact?project=${project.id}`}
                  className="hover:shadow-3xl group inline-flex items-center rounded-2xl bg-white px-10 py-5 text-xl font-bold text-primary-700 shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-gray-100"
                >
                  สั่งซื้อโปรเจกต์นี้
                  <CheckIcon className="ml-3 h-6 w-6 transition-transform group-hover:scale-110" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="5xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-transparent shadow-none border-none",
          backdrop: "bg-black/90 backdrop-blur-md",
          header: "bg-transparent border-none p-0",
          body: "p-0 overflow-hidden",
          footer: "bg-transparent border-none p-0",
        }}
        motionProps={{
          variants: {
            enter: {
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            },
            exit: {
              opacity: 0,
              scale: 0.95,
              transition: {
                duration: 0.2,
                ease: "easeIn",
              },
            },
          },
        }}
      >
        <ModalContent className="border-none bg-transparent shadow-none">
          <ModalHeader className="flex flex-col gap-1 p-0">
            <Button
              isIconOnly
              variant="light"
              onPress={onClose}
              className="absolute right-0 top-0 z-20 rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/50"
              size="lg"
            >
              <XMarkIcon className="h-5 w-5" />
            </Button>
          </ModalHeader>
          <ModalBody className="p-0">
            {selectedImage && (
              <div className="flex items-center justify-center p-4">
                <div className="group relative">
                  <Image
                    src={selectedImage}
                    alt="ตัวอย่างรูปภาพ"
                    width={900}
                    height={700}
                    className="max-h-[85vh] max-w-[90vw] rounded-2xl border border-white/10 object-contain shadow-2xl"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </div>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default ProjectDetailClient;
