import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
        id="footer"
        className="relative bg-gray-900 text-gray-300 overflow-hidden"
        >

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-purple-700/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Column 1 */}
          <div>

            <div className="mb-6">
                <Image
                    src="/logo/logo0.png"
                    alt="JMEdusphere Logo"
                    width={240}
                    height={60}
                    className="h-auto w-auto"
                    priority
                />
                </div>

            <p className="leading-7">
              JMEdusphere is an AI-powered educational platform connecting
              institutions, lecturers, and students through modern digital
              learning, secure payment management, and academic innovation.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-700 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-purple-600 transition-all duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-700 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-purple-600 transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-700 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-purple-600 transition-all duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-700 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-purple-600 transition-all duration-300"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-purple-700 flex items-center justify-center shadow-lg hover:scale-110 hover:bg-purple-600 transition-all duration-300"
              >
                <FaXTwitter />
              </a>

            </div>

          </div>

          {/* Column 2 */}
          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
        <Link
            href="/"
            className="hover:text-purple-400 transition-colors duration-300"
        >
            Home
        </Link>
        </li>

        <li>
        <Link
            href="/#about"
            className="hover:text-purple-400 transition-colors duration-300"
        >
            About
        </Link>
        </li>

        <li>
        <Link
            href="/#features"
            className="hover:text-purple-400 transition-colors duration-300"
        >
            Features
        </Link>
        </li>

        <li>
        <Link
            href="/#institutions"
            className="hover:text-purple-400 transition-colors duration-300"
        >
            Institutions
        </Link>
        </li>

        <li>
        <Link
            href="/#contact"
            className="hover:text-purple-400 transition-colors duration-300"
        >
            Contact
        </Link>
        </li>

              

            </ul>

          </div>

          {/* Column 3 */}
          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Portals
            </h3>

            <ul className="space-y-4">

              <li>
                <Link href="/student/login">
                  Student Login
                </Link>
              </li>

              <li>
                <Link href="/lecturer/login">
                  Lecturer Login
                </Link>
              </li>

              <li>
                <Link href="/school-admin/login">
                  School Admin Login
                </Link>
              </li>

              <li>
                <Link href="/super-admin/login">
                  Super Admin Login
                </Link>
              </li>

              <li>
                <Link href="/register">
                  Create Account
                </Link>
              </li>

            </ul>

          </div>

          {/* Column 4 */}
          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">

            <div className="flex gap-3">
                <FaEnvelope className="text-purple-400 mt-1 text-lg" />
                <span>support@jmedusphere.com</span>
              </div>

              <div className="flex gap-3">
                <FaPhone className="text-purple-400 mt-1 text-lg" />
                <span>+234 XXX XXX XXXX</span>
              </div>

              <div className="flex gap-3">
                <FaLocationDot className="text-purple-400 mt-1 text-lg" />
                <span>
                  Serving Institutions Across Nigeria
                </span>
              </div>

            </div>

            <div className="mt-8 space-y-3">

              <Link href="/" className="block">
                Privacy Policy
              </Link>

              <Link href="/" className="block">
                Terms & Conditions
              </Link>

              <Link href="/" className="block">
                Help Centre
              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 text-centre">
            © {new Date().getFullYear()} JMEdusphere. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}