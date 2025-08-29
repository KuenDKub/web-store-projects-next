"use client";

import { Project } from "@/types";
import { CheckIcon, FireIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="group transform overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden bg-gray-200">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

        {/* Price Badge - สีม่วง Modern Gradient */}
        <div className="absolute right-4 top-4 animate-fade-in rounded-full bg-gradient-to-r from-purple-500 to-purple-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
          ฿{project.price.toLocaleString()}
        </div>

        {/* Popular Badge - สีม่วงเข้มที่สวยงาม */}
        <div className="absolute left-4 top-4 flex items-center rounded-full bg-gradient-to-r from-purple-600 to-purple-700 px-3 py-1 text-xs font-bold text-white shadow-lg">
          <FireIcon className="mr-1 h-3 w-3 animate-pulse" />
          ยอดนิยม
        </div>
      </div>

      <div className="p-6">
        <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-600">
          {project.title}
        </h3>
        <p className="mb-4 line-clamp-2 text-gray-600">{project.description}</p>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-purple-50 px-3 py-1 text-sm font-medium text-purple-700 transition-all duration-200 hover:scale-105 hover:bg-purple-100"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-6">
          <h4 className="mb-2 flex items-center font-semibold text-gray-900">
            <CheckIcon className="mr-2 h-4 w-4 flex-shrink-0 text-green-500" />
            ฟีเจอร์หลัก:
          </h4>
          <ul className="space-y-1">
            {project.features.slice(0, 3).map((feature, index) => (
              <li
                key={index}
                className="flex animate-fade-in items-center text-sm text-gray-600"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckIcon className="mr-2 h-4 w-4 flex-shrink-0 text-green-500" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="flex-1 transform rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 text-center font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl"
          >
            ดูรายละเอียด
          </Link>
          <Link
            href={`/contact?project=${project.id}`}
            className="flex-1 transform rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 px-4 py-3 text-center font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-purple-600 hover:to-purple-700 hover:shadow-xl"
          >
            ติดต่อซื้อ
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
