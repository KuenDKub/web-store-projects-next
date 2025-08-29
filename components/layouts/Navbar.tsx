"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600">
            WebStore
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center space-x-8 md:flex">
            <Link href="/" className="text-gray-700 transition-colors duration-200 hover:text-primary-600">
              หน้าแรก
            </Link>
            <Link href="/projects" className="text-gray-700 transition-colors duration-200 hover:text-primary-600">
              โปรเจกต์
            </Link>
            <Link href="/about" className="text-gray-700 transition-colors duration-200 hover:text-primary-600">
              เกี่ยวกับเรา
            </Link>
            <Link href="/contact" className="text-gray-700 transition-colors duration-200 hover:text-primary-600">
              ติดต่อ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="rounded-md p-2 text-gray-700 hover:text-primary-600 focus:outline-none md:hidden"
          >
            {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="space-y-1 border-t bg-white px-2 pb-3 pt-2 sm:px-3">
              <Link
                href="/"
                onClick={closeMenu}
                className="block px-3 py-2 text-gray-700 transition-colors duration-200 hover:text-primary-600"
              >
                หน้าแรก
              </Link>
              <Link
                href="/projects"
                onClick={closeMenu}
                className="block px-3 py-2 text-gray-700 transition-colors duration-200 hover:text-primary-600"
              >
                โปรเจกต์
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                className="block px-3 py-2 text-gray-700 transition-colors duration-200 hover:text-primary-600"
              >
                เกี่ยวกับเรา
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block px-3 py-2 text-gray-700 transition-colors duration-200 hover:text-primary-600"
              >
                ติดต่อ
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
