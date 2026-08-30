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
  FaArrowRight,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-gray-950 text-gray-300 overflow-hidden"
    >
      {/* ================= BACKGROUND GLOW ================= */}

      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-700/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-indigo-700/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* ================= MAIN FOOTER ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* ================= BRAND ================= */}

          <div>

            <Link href="/" className="inline-block mb-7">
              <Image
                src="/logo/logo0.png"
                alt="JMEdusphere Logo"
                width={240}
                height={60}
                className="w-auto h-auto"
                priority
              />
            </Link>

            <p className="text-gray-400 leading-8 max-w-sm">
              JMEdusphere is an intelligent educational platform connecting
              institutions, lecturers, and students through modern digital
              learning, academic management, secure payments, and innovative
              education technology.
            </p>

            {/* Social Media */}

            <div className="flex flex-wrap gap-3 mt-8">

              <SocialIcon
                href="#"
                label="Facebook"
              >
                <FaFacebookF />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="Instagram"
              >
                <FaInstagram />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="LinkedIn"
              >
                <FaLinkedinIn />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="YouTube"
              >
                <FaYoutube />
              </SocialIcon>

              <SocialIcon
                href="#"
                label="X"
              >
                <FaXTwitter />
              </SocialIcon>

            </div>

          </div>


          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="text-white text-lg font-bold mb-7">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <FooterLink href="/">
                Home
              </FooterLink>

              <FooterLink href="/about">
                About JMEdusphere
              </FooterLink>

              <FooterLink href="/features">
                Features
              </FooterLink>

              <FooterLink href="/institutions">
                Institutions
              </FooterLink>

              <FooterLink href="/contact">
                Contact Us
              </FooterLink>

            </ul>

          </div>


          {/* ================= PORTALS ================= */}

          <div>

            <h3 className="text-white text-lg font-bold mb-7">
              Portals
            </h3>

            <ul className="space-y-4">

              <FooterLink href="/student/login">
                Student Login
              </FooterLink>

              <FooterLink href="/lecturer/login">
                Lecturer Login
              </FooterLink>

              <FooterLink href="/school-admin/login">
                School Admin Login
              </FooterLink>

              <FooterLink href="/super-admin/login">
                Super Admin Login
              </FooterLink>

              <FooterLink href="/student/register">
                Create Student Account
              </FooterLink>

            </ul>

          </div>


          {/* ================= CONTACT ================= */}

          <div>

            <h3 className="text-white text-lg font-bold mb-7">
              Contact Us
            </h3>

            <div className="space-y-5">

              {/* Email */}

              <a
                href="mailto:info@jmedusphere.com"
                className="flex items-start gap-4 group"
              >

                <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-900/40 text-purple-400 flex items-center justify-center group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">
                  <FaEnvelope />
                </span>

                <span className="pt-2 text-gray-400 group-hover:text-purple-400 transition">
                  info@jmedusphere.com
                </span>

              </a>


              {/* Phone */}

              <a
                href="tel:+2340000000000"
                className="flex items-start gap-4 group"
              >

                <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-900/40 text-purple-400 flex items-center justify-center group-hover:bg-purple-700 group-hover:text-white transition-all duration-300">
                  <FaPhone />
                </span>

                <span className="pt-2 text-gray-400 group-hover:text-purple-400 transition">
                  +234 XXX XXX XXXX
                </span>

              </a>


              {/* Location */}

              <div className="flex items-start gap-4">

                <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-900/40 text-purple-400 flex items-center justify-center">
                  <FaLocationDot />
                </span>

                <span className="pt-2 text-gray-400">
                  Serving Institutions
                  <br />
                  Across Nigeria
                </span>

              </div>

            </div>


            {/* Legal Links */}

            <div className="mt-8 pt-7 border-t border-gray-800">

              <ul className="space-y-3">

                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-gray-500 hover:text-purple-400 transition"
                  >
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-gray-500 hover:text-purple-400 transition"
                  >
                    Terms & Conditions
                  </Link>
                </li>

                <li>
                  <Link
                    href="/help"
                    className="text-sm text-gray-500 hover:text-purple-400 transition inline-flex items-center gap-2"
                  >
                    Help Centre
                    <FaArrowRight className="text-xs" />
                  </Link>
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>


      {/* ================= BOTTOM BAR ================= */}

      <div className="relative z-10 border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} JMEdusphere. All rights reserved.
          </p>

          <p className="text-sm text-gray-600 text-center">
            Intelligent Education. Connected Learning.
          </p>

        </div>

      </div>

    </footer>
  );
}


/* =========================================================
   FOOTER LINK
========================================================= */

function FooterLink({ href, children }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-all duration-300"
      >
        <span className="w-0 group-hover:w-2 h-px bg-purple-500 transition-all duration-300"></span>

        {children}
      </Link>
    </li>
  );
}


/* =========================================================
   SOCIAL ICON
========================================================= */

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-purple-700 hover:border-purple-700 hover:text-white hover:-translate-y-1 transition-all duration-300"
    >
      {children}
    </a>
  );
}