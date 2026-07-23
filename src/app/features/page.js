"use client";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import BackToTop from "@/components/home/BackToTop";
import AIAssistant from "@/components/ai/AIAssistant";
import Link from "next/link";
import Image from "next/image";
import CountUp from "react-countup";

import {
  FaGraduationCap,
  FaChalkboardTeacher,
  FaUniversity,
  FaUserShield,
  FaRobot,
  FaBolt 
} from "react-icons/fa";

export default function FeaturesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">

        {/* Hero Section */}
        <section
  data-aos="fade-up"
  className="relative min-h-[100vh] flex items-center bg-cover bg-center overflow-hidden"
  style={{
    backgroundImage: "url('/features/hero.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-36 w-full">

    <div
      className="max-w-3xl"
      data-aos="fade-right"
      data-aos-delay="200"
    >

      <span className="uppercase tracking-[4px] text-purple-300 font-semibold">
        POWERFUL FEATURES
      </span>

      <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white leading-tight">
        Everything You Need to Power Modern Education
      </h1>

      <p className="mt-8 text-xl text-gray-200 leading-9">
        JMEdusphere combines intelligent learning, academic management,
        AI-powered assistance, secure payments, and institutional tools
        into one seamless educational ecosystem.
      </p>

      <div
        className="mt-10 flex flex-wrap gap-5"
        data-aos="zoom-in"
        data-aos-delay="500"
      >

        <Link
          href="/student/register"
          className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-2xl font-semibold transition"
        >
          Create Account
        </Link>

        <Link
          href="/contact"
          className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-2xl font-semibold transition"
        >
          Contact Us
        </Link>

      </div>

    </div>

  </div>
</section>

        {/* Student Features */}
        {/* ================= STUDENT FEATURES ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Image */}
      <div
        data-aos="fade-right"
        className="overflow-hidden rounded-3xl shadow-2xl"
      >
        <Image
          src="/features/student.jpg"
          alt="Student Features"
          width={700}
          height={700}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
      </div>

      {/* Right Content */}
      <div data-aos="fade-left">

        <span className="uppercase tracking-[3px] text-purple-700 font-semibold">
          FOR STUDENTS
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Everything Students Need in One Place
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          From registration to graduation, JMEdusphere provides every
          student with a modern digital learning experience designed for
          success.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaGraduationCap className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">Student Dashboard</h3>
            <p className="text-gray-600 mt-2">
              Personalized dashboard with academic activities.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaRobot className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">AI Learning Assistant</h3>
            <p className="text-gray-600 mt-2">
              Get instant answers and study guidance anytime.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaUniversity className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">Course Registration</h3>
            <p className="text-gray-600 mt-2">
              Register courses easily each semester.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaChalkboardTeacher className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">Lecture Materials</h3>
            <p className="text-gray-600 mt-2">
              Access lecture notes, assignments, and resources.
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= LECTURER FEATURES ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Content */}

      <div data-aos="fade-right">

        <span className="uppercase tracking-[3px] text-purple-700 font-semibold">
          FOR LECTURERS
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Powerful Teaching Tools
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          Lecturers can manage students, upload learning resources,
          grade assessments, monitor attendance, and communicate with
          students effortlessly from one dashboard.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaChalkboardTeacher className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Upload Lecture Notes
            </h3>

            <p className="text-gray-600 mt-2">
              Upload course materials securely for students.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaGraduationCap className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Grade Students
            </h3>

            <p className="text-gray-600 mt-2">
              Record and manage examination results with ease.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaRobot className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              AI Teaching Assistant
            </h3>

            <p className="text-gray-600 mt-2">
              Get AI-powered support for teaching and student engagement.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaUniversity className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Attendance Tracking
            </h3>

            <p className="text-gray-600 mt-2">
              Keep accurate attendance records digitally.
            </p>
          </div>

        </div>

      </div>

      {/* Right Image */}

      <div
        data-aos="fade-left"
        className="overflow-hidden rounded-3xl shadow-2xl"
      >

        <Image
          src="/features/lecturer.jpg"
          alt="Lecturer Features"
          width={700}
          height={700}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />

      </div>

    </div>

  </div>

</section>

        {/* ================= SCHOOL ADMIN FEATURES ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Image */}
      <div
        data-aos="fade-right"
        className="overflow-hidden rounded-3xl shadow-2xl"
      >
        <Image
          src="/features/admin.jpg"
          alt="School Admin Features"
          width={700}
          height={700}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
      </div>

      {/* Right Content */}
      <div data-aos="fade-left">

        <span className="uppercase tracking-[3px] text-purple-700 font-semibold">
          FOR SCHOOL ADMINISTRATORS
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Complete Institutional Management
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          School administrators can efficiently manage students,
          lecturers, academic records, payments, departments,
          notifications, and institutional operations from one powerful
          dashboard.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaUniversity className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Student Management
            </h3>

            <p className="text-gray-600 mt-2">
              Create, update, and manage student records.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaChalkboardTeacher className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Lecturer Management
            </h3>

            <p className="text-gray-600 mt-2">
              Register lecturers and assign academic responsibilities.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaGraduationCap className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Result Approval
            </h3>

            <p className="text-gray-600 mt-2">
              Review, approve, and publish students' results.
            </p>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaRobot className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Smart Reports
            </h3>

            <p className="text-gray-600 mt-2">
              Generate insightful reports for better decision-making.
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>

       {/* ================= SUPER ADMIN FEATURES ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Content */}

      <div data-aos="fade-right">

        <span className="uppercase tracking-[3px] text-purple-700 font-semibold">
          FOR SUPER ADMINISTRATORS
        </span>

        <h2 className="mt-4 text-4xl font-bold text-gray-900">
          Manage Multiple Institutions from One Platform
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          JMEdusphere's Super Admin dashboard provides complete control
          over the entire platform, allowing you to onboard institutions,
          monitor system performance, manage subscriptions, oversee
          revenue, and ensure security across all schools.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaUniversity className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Institution Management
            </h3>

            <p className="text-gray-600 mt-2">
              Register and manage multiple institutions from one dashboard.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaUserShield className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              User & Role Control
            </h3>

            <p className="text-gray-600 mt-2">
              Control permissions and monitor every user across the platform.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaRobot className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Platform Analytics
            </h3>

            <p className="text-gray-600 mt-2">
              Monitor system usage, growth, and performance with real-time analytics.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <FaGraduationCap className="text-purple-700 text-3xl mb-3" />
            <h3 className="font-bold text-lg text-purple-700">
              Subscription & Revenue
            </h3>

            <p className="text-gray-600 mt-2">
              Manage subscriptions, payments, commissions, and financial reports.
            </p>
          </div>

        </div>

      </div>

      {/* Right Image */}

      <div
        data-aos="fade-left"
        className="overflow-hidden rounded-3xl shadow-2xl"
      >

        <Image
          src="/features/superadmin.jpg"
          alt="Super Admin Features"
          width={700}
          height={700}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />

      </div>

    </div>

  </div>

</section>

       {/* ================= AI FEATURES ================= */}

<section className="py-28 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-white">

  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-300 font-semibold">
        Artificial Intelligence
      </span>

      <h2 className="mt-5 text-5xl font-extrabold">
        AI-Powered Learning Experience
      </h2>

      <p className="mt-6 text-lg text-gray-300 leading-8">
        JMEdusphere integrates Artificial Intelligence to help students,
        lecturers, administrators, and institutions work smarter,
        learn faster, and make better academic decisions.
      </p>

    </div>

    <div className="grid lg:grid-cols-2 gap-20 items-center mt-20">

      {/* AI Image */}

      <div
        data-aos="fade-right"
        className="overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
      >

        <Image
          src="/features/ai.jpg"
          alt="AI Features"
          width={700}
          height={700}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />

      </div>

      {/* AI Cards */}

      <div
        className="grid gap-6"
        data-aos="fade-left"
      >

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:bg-white/20 transition duration-500">

          <FaRobot className="text-5xl text-purple-300 mb-5" />

          <h3 className="text-2xl font-bold">
            AI Learning Assistant
          </h3>

          <p className="mt-3 text-gray-300">
            Ask academic questions and receive instant intelligent
            responses 24/7.
          </p>

        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:bg-white/20 transition duration-500">

          <FaGraduationCap className="text-5xl text-purple-300 mb-5" />

          <h3 className="text-2xl font-bold">
            Personalized Learning
          </h3>

          <p className="mt-3 text-gray-300">
            AI recommends study materials and learning paths based on
            each student's progress.
          </p>

        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:bg-white/20 transition duration-500">

          <FaChalkboardTeacher className="text-5xl text-purple-300 mb-5" />

          <h3 className="text-2xl font-bold">
            AI Teaching Support
          </h3>

          <p className="mt-3 text-gray-300">
            Lecturers receive intelligent suggestions for teaching,
            assessments, and student engagement.
          </p>

        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= PLATFORM BENEFITS ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        WHY JMEdusphere
      </span>

      <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
        Built for the Future of Education
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Every feature in JMEdusphere is designed to improve teaching,
        simplify administration, enhance learning, and help institutions
        embrace digital transformation.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      <div
        data-aos="zoom-in"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaBolt className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Lightning Fast</h3>
        <p className="mt-3 text-gray-600">
          Fast and responsive platform built for speed.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaUserShield className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Secure Platform</h3>
        <p className="mt-3 text-gray-600">
          Advanced authentication and secure data protection.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="200"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaUniversity className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Multi-Institution</h3>
        <p className="mt-3 text-gray-600">
          Manage multiple schools from one centralized platform.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="300"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaRobot className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">AI Powered</h3>
        <p className="mt-3 text-gray-600">
          Artificial Intelligence enhances learning and productivity.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaGraduationCap className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Student Focused</h3>
        <p className="mt-3 text-gray-600">
          Every tool is designed to improve student success.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="500"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaChalkboardTeacher className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Teaching Excellence</h3>
        <p className="mt-3 text-gray-600">
          Powerful academic tools for modern educators.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="600"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaUniversity className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Cloud Based</h3>
        <p className="mt-3 text-gray-600">
          Access your institution securely from anywhere.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="700"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
      >
        <FaRobot className="text-5xl text-purple-700 mb-6" />
        <h3 className="text-xl font-bold text-purple-700">Future Ready</h3>
        <p className="mt-3 text-gray-600">
          Built to grow with emerging educational technologies.
        </p>
      </div>

    </div>

  </div>

</section>

        {/* Statistics */}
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
        

        {/* ================= FINAL CTA ================= */}

<section
  className="relative py-28 bg-cover bg-center"
  style={{
    backgroundImage: "url('/features/cta.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

    <span
      data-aos="fade-up"
      className="uppercase tracking-[4px] text-purple-300 font-semibold"
    >
      JOIN JMEdusphere TODAY
    </span>

    <h2
      data-aos="fade-up"
      data-aos-delay="150"
      className="mt-6 text-4xl md:text-6xl font-extrabold text-white leading-tight"
    >
      Ready to Transform Your Learning Experience?
    </h2>

    <p
      data-aos="fade-up"
      data-aos-delay="300"
      className="mt-8 text-xl text-gray-200 leading-9 max-w-3xl mx-auto"
    >
      Whether you're a student, lecturer, school administrator, or an
      institution, JMEdusphere provides everything you need to simplify
      learning, teaching, and academic management in one intelligent,
      AI-powered platform.
    </p>

    <div
      data-aos="zoom-in"
      data-aos-delay="450"
      className="mt-12 flex flex-wrap justify-center gap-6"
    >

      <Link
        href="/student/register"
        className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-2xl font-semibold transition duration-300 shadow-lg"
      >
        Create Account
      </Link>

      <Link
        href="/contact"
        className="border-2 border-white text-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-2xl font-semibold transition duration-300"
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