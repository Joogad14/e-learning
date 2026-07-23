"use client";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import BackToTop from "@/components/home/BackToTop";
import AIAssistant from "@/components/ai/AIAssistant";
import Link from "next/link";
import {
  FaBullseye,
  FaGlobe,
  FaGraduationCap,
  FaShieldAlt,
  FaBolt,
  FaChartLine,
  FaHandshake,
  FaUniversity,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";
import CountUp from "react-countup";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">

        {/* ================= HERO SECTION ================= */}

        <section
            data-aos="fade-up"
            className="relative h-[80vh] bg-cover bg-center flex items-center"
          style={{
            backgroundImage: "url('/about/about-hero.jpeg')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/70"></div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

            <div
                className="max-w-3xl"
                data-aos="fade-right"
                data-aos-delay="200"
              >

              <span className="inline-block bg-purple-700 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide">
                ABOUT JMEdusphere
              </span>

              <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight text-white">
                Empowering Education Through Technology
              </h1>

              <p className="mt-8 text-lg md:text-xl text-gray-200 leading-9">
                JMEdusphere is a modern educational management and learning
                platform designed to connect students, lecturers,
                administrators, and institutions through one secure,
                intelligent, and innovative digital ecosystem.
              </p>

              <div
                  className="mt-10 flex flex-wrap gap-5"
                  data-aos="zoom-in"
                  data-aos-delay="500"
                >

                <Link
                  href="/student/register"
                  className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-xl font-semibold transition"
                >
                  Create Account
                </Link>

                <Link
                  href="/contact"
                  className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-xl font-semibold transition"
                >
                  Contact Us
                </Link>

              </div>

            </div>

          </div>

        </section>

        {/* ================= OUR STORY ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Left Image */}

      <div
        data-aos="fade-right"
        data-aos-duration="1200"
      >
        <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
          src="/about/our-story.jpeg"
          alt="Our Story"
          className="w-full object-cover transition-transform duration-700 hover:scale-110"
        />
        </div>
        

      </div>

      {/* Right Content */}

      <div
          data-aos="fade-left"
          data-aos-duration="1200"
        >
        <span className="text-purple-700 uppercase tracking-[3px] font-semibold">
          OUR STORY
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900 leading-tight">

          Building the Future of
          <span className="text-purple-700"> Digital Education</span>

        </h2>

        <p className="mt-8 text-lg leading-9 text-gray-600">

          JMEdusphere was born from a simple but powerful vision —
          to eliminate the everyday challenges faced by educational
          institutions through innovative technology. From manual
          administrative processes to fragmented communication,
          many schools still struggle with outdated systems that
          slow productivity and limit collaboration.

        </p>

        <p className="mt-6 text-lg leading-9 text-gray-600">

          We envisioned a platform where students, lecturers,
          administrators, and institutions could work together
          within one secure, intelligent, and user-friendly
          ecosystem. JMEdusphere simplifies academic management,
          improves communication, and enhances learning through
          modern digital solutions.

        </p>

        <p className="mt-6 text-lg leading-9 text-gray-600">

          More than just a management system, JMEdusphere is a
          commitment to transforming education by making learning,
          administration, and institutional growth more efficient,
          accessible, and connected for everyone.

        </p>

      </div>

    </div>

  </div>

</section>

        {/* ================= MISSION & VISION ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Left Content */}

      <div 
          data-aos="fade-right"
        >

        <span className="text-purple-700 uppercase tracking-[3px] font-semibold">
          OUR PURPOSE
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Mission & Vision
        </h2>

        {/* Mission */}

        <div className="mt-10 bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl">

              <FaBullseye size={28} />

            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Our Mission
            </h3>

          </div>

          <p className="mt-6 text-gray-600 leading-8">

            To provide innovative, secure, and user-friendly educational
            solutions that simplify institutional management, enhance
            collaboration, and improve learning experiences for students,
            lecturers, and administrators worldwide.

          </p>

        </div>

        {/* Vision */}

        <div className="mt-8 bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-full  flex items-center justify-center text-white text-2xl">

              <FaGlobe size={28} />

            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Our Vision
            </h3>

          </div>

          <p className="mt-6 text-gray-600 leading-8">

            To become Africa's leading digital education ecosystem,
            empowering institutions with intelligent technology while
            creating a globally connected academic community that
            inspires innovation, excellence, and lifelong learning.

          </p>

        </div>

      </div>

      {/* Right Image */}

      <div 
          data-aos="fade-left" 
        >
          
           <div className="overflow-hidden rounded-3xl shadow-2xl">
        <img
          src="/about/mission.jpeg"
          alt="Mission and Vision"
          className="w-full object-cover transition-transform duration-700 hover:scale-110"
        />
        </div>

      </div>

    </div>

  </div>

</section>

 {/* ================= CORE VALUES ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}

    <div className="text-center max-w-3xl mx-auto">

      <span className="text-purple-700 uppercase tracking-[3px] font-semibold">
        OUR CORE VALUES
      </span>

      <h2 className="mt-4 text-4xl font-bold text-gray-900">
        The Principles That Drive Everything We Do
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Our values define our culture, shape our decisions, and inspire us
        to build an educational platform that empowers institutions,
        educators, and learners.
      </p>

    </div>

    <div className="grid lg:grid-cols-2 gap-16 items-center mt-16">

      {/* Left Image */}

      <div 
      data-aos="fade-right"
        data-aos-duration="1200"
        className="overflow-hidden rounded-3xl shadow-2xl">

        <img
          src="/about/values.jpeg"
          alt="Core Values"
         className="w-full object-cover transition-transform duration-700 hover:scale-110"
        />
        

      </div>

      {/* Right Cards */}

      <div className="grid sm:grid-cols-2 gap-6">

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaLightbulb className="text-4xl text-purple-700 mb-5" /> Innovation</h3>
          <p className="mt-3 text-gray-600">
            We embrace technology to transform education.
          </p>
        </div>

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaShieldAlt className="text-4xl text-purple-700 mb-5" /> Integrity</h3>
          <p className="mt-3 text-gray-600">
            We operate with honesty, transparency, and accountability.
          </p>
        </div>

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaBullseye className="text-4xl text-purple-700 mb-5" /> Excellence</h3>
          <p className="mt-3 text-gray-600">
            We strive for the highest quality in every experience.
          </p>
        </div>

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaGlobe className="text-4xl text-purple-700 mb-5" /> Accessibility</h3>
          <p className="mt-3 text-gray-600">
            Education should be simple, inclusive, and available to everyone.
          </p>
        </div>

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaHandshake className="text-4xl text-purple-700 mb-5" /> Collaboration</h3>
          <p className="mt-3 text-gray-600">
            We connect students, lecturers, and institutions together.
          </p>
        </div>

        <div
          className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-500"
          data-aos="zoom-in"
        >
          <h3 className="text-xl font-bold text-purple-700"><FaUsers className="text-4xl text-purple-700 mb-5" /> Growth</h3>
          <p className="mt-3 text-gray-600">
            We believe learning is a lifelong journey of continuous improvement.
          </p>
        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= WHY CHOOSE JMEdusphere ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center max-w-3xl mx-auto">

      <span className="text-purple-700 uppercase tracking-[3px] font-semibold">
        WHY CHOOSE US
      </span>

      <h2 className="mt-4 text-4xl font-bold text-gray-900">
        Why Institutions Choose JMEdusphere
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        We combine innovation, security, and simplicity to deliver an
        educational ecosystem that meets the needs of students,
        lecturers, administrators, and institutions.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaGraduationCap className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Student-Centered</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Everything is designed to make learning easier, smarter, and more engaging.
        </p>
      </div>

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaShieldAlt className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Secure Platform</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Advanced authentication and data protection keep every account safe.
        </p>
      </div>

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaBolt className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Fast & Reliable</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Optimized performance ensures smooth access across all devices.
        </p>
      </div>

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaUniversity className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Scalable</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Suitable for universities, polytechnics, colleges, and other institutions.
        </p>
      </div>

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaChartLine className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Data & Analytics</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Gain valuable insights into academic performance and institutional growth.
        </p>
      </div>

      <div
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-500"
        data-aos="fade-up"
      >
        <div className="text-5xl"><FaHandshake className="text-purple-700 text-5xl" /></div>
        <h3 className="mt-6 text-2xl font-bold text-purple-700">Unified Collaboration</h3>
        <p className="mt-4 text-gray-600 leading-7">
          Connect students, lecturers, administrators, and institutions on one platform.
        </p>
      </div>

    </div>

  </div>

</section>

        {/* ================= STATISTICS ================= */}

<section className="py-24 bg-purple-700">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center">

      <span className="uppercase tracking-[3px] text-purple-200 font-semibold">
        OUR IMPACT
      </span>

      <h2 className="mt-4 text-4xl font-bold text-white">
        Growing Together with Every Institution
      </h2>

      <p className="mt-6 text-lg text-purple-100 max-w-3xl mx-auto leading-8">
        JMEdusphere is designed to scale with educational institutions,
        empowering thousands of students, lecturers, and administrators
        through one intelligent digital platform.
      </p>

    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      <div data-aos="flip-up" className="text-center bg-white rounded-3xl py-10 px-6 shadow-xl">

        <h3 className="text-5xl font-extrabold text-purple-700">
          <CountUp end={10000} duration={3} separator="," />+
        </h3>

        <p className="mt-4 text-gray-600 font-medium">
          Students
        </p>

      </div>

      <div data-aos="flip-up" className="text-center bg-white rounded-3xl py-10 px-6 shadow-xl">

        <h3 className="text-5xl font-extrabold text-purple-700">
         <CountUp end={500} duration={3} />+
        </h3>

        <p className="mt-4 text-gray-600 font-medium">
          Lecturers
        </p>

      </div>

      <div data-aos="flip-up" className="text-center bg-white rounded-3xl py-10 px-6 shadow-xl">

        <h3 className="text-5xl font-extrabold text-purple-700">
          <CountUp end={100} duration={3} />+
        </h3>

        <p className="mt-4 text-gray-600 font-medium">
          Institutions
        </p>

      </div>

      <div data-aos="flip-up" className="text-center bg-white rounded-3xl py-10 px-6 shadow-xl">

        <h3 className="text-5xl font-extrabold text-purple-700">
          <CountUp
            end={99.9}
            decimals={1}
            duration={3}
          />%
        </h3>

        <p className="mt-4 text-gray-600 font-medium">
          Platform Uptime
        </p>

      </div>

    </div>

  </div>

</section>

        {/* ================= CALL TO ACTION ================= */}

<section
  data-aos="zoom-in"
  className="relative py-32 bg-cover bg-center"
  style={{
    backgroundImage: "url('/about/cta.jpeg')",
  }}
>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Content */}
  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

    <span className="uppercase tracking-[4px] text-purple-300 font-semibold">
      JOIN JMEdusphere TODAY
    </span>

    <h2 className="mt-6 text-5xl md:text-6xl font-extrabold text-white leading-tight">
      Ready to Transform Your Educational Experience?
    </h2>

    <p className="mt-8 text-xl text-gray-200 leading-9 max-w-3xl mx-auto">
      Whether you're a student eager to learn, a lecturer passionate about
      teaching, or an institution seeking a smarter way to manage education,
      JMEdusphere provides everything you need in one secure and innovative
      platform.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-6">

      <Link
      data-aos="fade-up"
      data-aos-delay="300"
        href="/student/register"
        className="bg-purple-700 hover:bg-purple-800 text-white px-10 py-4 rounded-2xl font-semibold transition duration-300"
      >
        Create Account
      </Link>

      <Link
      data-aos="fade-up"
      data-aos-delay="300"
        href="/contact"
        className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-10 py-4 rounded-2xl font-semibold transition duration-300"
      >
        Contact Us
      </Link>

    </div>

  </div>

</section>

      </main>

      <Footer />
      <BackToTop />
      <AIAssistant />
    </>
  );
}