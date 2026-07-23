"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo/logo.jpg"
            alt="JMEdusphere"
            width={260}
            height={60}
            priority
          />

         
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-10 font-medium text-gray-700">

          <li>
            <Link
              href="/"
              className={`${
                pathname === "/"
                  ? "text-purple-700 border-b-2 border-purple-700 pb-1"
                  : "text-gray-700 hover:text-purple-700"
              } transition`}
            >
              Home
            </Link>
          </li>

          <li>
          <Link
          href="/features"
          className={`${
            pathname === "/features"
              ? "text-purple-700 border-b-2 border-purple-700 pb-1"
              : "text-gray-700 hover:text-purple-700"
          } transition`}
        >
          Features
        </Link>
        </li>

          <li>
          <Link
          href="/institutions"
          className={`${
              pathname === "/institutions"
                ? "text-purple-700 border-b-2 border-purple-700 pb-1"
                : "text-gray-700 hover:text-purple-700"
            } transition`}

        >
          Institutions
        </Link>
        </li>

        <li>
          <Link
            href="/about"
            className={`${
              pathname === "/about"
                ? "text-purple-700 border-b-2 border-purple-700 pb-1"
                : "text-gray-700 hover:text-purple-700"
            } transition`}

          >
            About
          </Link>
        </li>

        <li>
          <Link
          href="/contact"
          className={`${
            pathname === "/contact"
              ? "text-purple-700 border-b-2 border-purple-700 pb-1"
              : "text-gray-700 hover:text-purple-700"
          } transition`}
        >
          Contact
        </Link>
        </li>
        
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">

          <Link
              href="/student/register"
              className="border-2 border-purple-700 text-purple-700 px-6 py-3 rounded-2xl font-medium hover:bg-purple-700 hover:text-white transition"
            >
              Create Account
            </Link>

          <div className="relative">
            <button
              onClick={() => setLoginOpen(!loginOpen)}
              className="bg-purple-700 cursor-pointer text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-purple-800 transition"
            >
              Login
              <FaChevronDown size={12} />
            </button>

            {loginOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border overflow-hidden">

                <Link
                  href="/student/login"
                  className="block px-5 py-4 text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                >
                  Student Login
                </Link>

                <Link
                  href="/lecturer/login"
                  className="block px-5 py-4 text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                >
                  Lecturer Login
                </Link>

                <Link
                  href="/school-admin/login"
                  className="block px-5 py-4 text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                >
                  School Admin Login
                </Link>

                <Link
                  href="/super-admin/login"
                  className="block px-5 py-4 text-gray-700 hover:bg-purple-50 hover:text-purple-700"
                >
                  Super Admin Login
                </Link>

              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl text-purple-700"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-6">

          <ul className="space-y-4 text-gray-700 font-medium">

            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-700"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/features"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-700"
              >
                Features
              </Link>
            </li>

            <li>
              <Link
                href="/institutions"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-700"
              >
                Institutions
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-700"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/footer"
                onClick={() => setMenuOpen(false)}
                className="block hover:text-purple-700"
              >
                Contact
              </Link>
            </li>

          </ul>
          <div className="mt-6 space-y-3">
            <Link
            href="/student/register"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center border-2 border-purple-700 text-purple-700 py-3 rounded-xl hover:bg-purple-700 hover:text-white transition"
          >
            Create Account
          </Link>

            <button className="w-full bg-purple-700 text-white py-3 rounded-xl">
              Login
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}