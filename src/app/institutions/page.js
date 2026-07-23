"use client";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import BackToTop from "@/components/home/BackToTop";
import AIAssistant from "@/components/ai/AIAssistant";
import Link from "next/link";
import Image from "next/image";

import {
  FaUniversity,
  FaSchool,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaGlobeAfrica,
  FaArrowRight,
} from "react-icons/fa";

export default function InstitutionsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">

        {/* Hero Section */}
        <section
  data-aos="fade-up"
  className="relative min-h-screen flex items-center bg-cover bg-center overflow-hidden"
  style={{
    backgroundImage: "url('/institutions/hero.jpeg')",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/65"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 py-36 w-full">

    <div
      className="max-w-3xl"
      data-aos="fade-right"
      data-aos-delay="200"
    >

      <span className="uppercase tracking-[4px] text-purple-300 font-semibold">
        FOR INSTITUTIONS
      </span>

      <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white leading-tight">
        Empowering Institutions Through Digital Transformation
      </h1>

      <p className="mt-8 text-xl text-gray-200 leading-9">
        JMEdusphere helps schools, colleges, universities, and training
        centres simplify administration, improve teaching, enhance
        student learning, and embrace the future of digital education.
      </p>

      <div
        className="mt-10 flex flex-wrap gap-5"
        data-aos="zoom-in"
        data-aos-delay="500"
      >

        <Link
          href="/contact"
          className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-4 rounded-2xl font-semibold transition"
        >
          Become a Partner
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

        {/* Who Can Join */}
        {/* ================= WHO CAN JOIN ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        WHO CAN JOIN?
      </span>

      <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
        Built for Every Learning Institution
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Whether you're managing a secondary school, university,
        professional training centre, or online academy,
        JMEdusphere adapts to your institution's unique needs.
      </p>

    </div>

    {/* Cards */}

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

      {/* Universities */}

      <div
        data-aos="zoom-in"
        className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
      >
        <FaUniversity className="text-5xl text-purple-700 mb-6" />

        <h3 className="text-2xl font-bold">
          Universities
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Manage faculties, departments, lecturers, students,
          examinations, AI learning, and institutional operations.
        </p>
      </div>

      {/* Polytechnics */}

      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
      >
        <FaSchool className="text-5xl text-purple-700 mb-6" />

        <h3 className="text-2xl font-bold">
          Polytechnics
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Simplify academic administration, practical courses,
          assessments, and student records.
        </p>
      </div>

      {/* Colleges */}

      <div
        data-aos="zoom-in"
        data-aos-delay="200"
        className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
      >
        <FaChalkboardTeacher className="text-5xl text-purple-700 mb-6" />

        <h3 className="text-2xl font-bold">
          Colleges of Education
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Support teacher education with smart academic
          management tools.
        </p>
      </div>

      {/* Secondary Schools */}

      <div
        data-aos="zoom-in"
        data-aos-delay="300"
        className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
      >
        <FaUserGraduate className="text-5xl text-purple-700 mb-6" />

        <h3 className="text-2xl font-bold">
          Secondary Schools
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Digitize student management, attendance,
          examinations, payments, and communication.
        </p>
      </div>

      {/* Training Centres */}

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300 border"
      >
        <FaGlobeAfrica className="text-5xl text-purple-700 mb-6" />

        <h3 className="text-2xl font-bold">
          Training Centres
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Manage professional certifications, short courses,
          and learner progress efficiently.
        </p>
      </div>

      {/* Online Academies */}

      <div
        data-aos="zoom-in"
        data-aos-delay="500"
        className="bg-gradient-to-br from-purple-700 to-indigo-700 rounded-3xl p-8 shadow-xl text-white hover:scale-105 transition duration-300"
      >
        <FaArrowRight className="text-5xl mb-6" />

        <h3 className="text-2xl font-bold">
          Online Academies
        </h3>

        <p className="mt-4 leading-7">
          Deliver online learning with AI assistance,
          digital classrooms, and cloud-based management.
        </p>
      </div>

    </div>

  </div>

</section>

       {/* ================= WHY INSTITUTIONS CHOOSE JMEdusphere ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >
      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        WHY INSTITUTIONS CHOOSE JMEdusphere
      </span>

      <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
        Everything Your Institution Needs in One Platform
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        From administration to learning, communication, payments, and
        analytics, JMEdusphere gives your institution every tool needed
        to operate efficiently in today's digital world.
      </p>
    </div>

    {/* Features Grid */}

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      <div
        data-aos="zoom-in"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          AI Learning
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Built-in AI assistant that helps students learn faster while
          supporting lecturers in teaching.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="100"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Smart Administration
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Manage admissions, departments, classes, staff, students,
          and academic records from one dashboard.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="200"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Secure Cloud Platform
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Access your institution securely from anywhere with automatic
          backups and reliable cloud infrastructure.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="300"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Online Payments
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Accept secure online payments for tuition, lecture notes,
          registrations, and other institutional services.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Digital Results
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Publish results instantly while maintaining accuracy,
          transparency, and security.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="500"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Analytics & Reports
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Gain valuable insights into student performance,
          attendance, finances, and institutional growth.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="600"
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-300"
      >
        <h3 className="text-2xl font-bold text-purple-700">
          Multi-Campus Ready
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Perfect for institutions with multiple campuses,
          departments, or learning centres.
        </p>
      </div>

      <div
        data-aos="zoom-in"
        data-aos-delay="700"
        className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white p-8 rounded-3xl shadow-xl hover:scale-105 transition duration-300"
      >
        <h3 className="text-2xl font-bold">
          Future-Ready Education
        </h3>

        <p className="mt-4 leading-7">
          Stay ahead with a platform designed to evolve alongside
          modern educational technology and innovation.
        </p>
      </div>

    </div>

  </div>

</section>

        {/* ================= PARTNERSHIP PROCESS ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        SIMPLE ONBOARDING
      </span>

      <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
        Become a Partner in Four Easy Steps
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        We make the onboarding process straightforward, ensuring your
        institution is fully operational with JMEdusphere in the shortest
        possible time.
      </p>

    </div>

    <div className="grid lg:grid-cols-4 gap-10 mt-20">

      {/* Step 1 */}

      <div
        data-aos="fade-up"
        className="text-center"
      >

        <div className="w-20 h-20 mx-auto rounded-full bg-purple-700 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
          1
        </div>

        <h3 className="mt-8 text-2xl font-bold">
          Request a Demo
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Contact our team to schedule a personalised demonstration of
          JMEdusphere's features and capabilities.
        </p>

      </div>

      {/* Step 2 */}

      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="text-center"
      >

        <div className="w-20 h-20 mx-auto rounded-full bg-purple-700 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
          2
        </div>

        <h3 className="mt-8 text-2xl font-bold">
          Institution Setup
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          We configure your institution's portal, departments,
          programmes, classes, users, and branding.
        </p>

      </div>

      {/* Step 3 */}

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="text-center"
      >

        <div className="w-20 h-20 mx-auto rounded-full bg-purple-700 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
          3
        </div>

        <h3 className="mt-8 text-2xl font-bold">
          Staff Training
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Administrators and lecturers receive comprehensive training to
          confidently use every feature of the platform.
        </p>

      </div>

      {/* Step 4 */}

      <div
        data-aos="fade-up"
        data-aos-delay="450"
        className="text-center"
      >

        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-purple-700 to-indigo-700 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
          4
        </div>

        <h3 className="mt-8 text-2xl font-bold">
          Go Live
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Launch your fully digital learning environment and begin
          transforming teaching, learning, and administration.
        </p>

      </div>

    </div>

  </div>

</section>

        {/* ================= WHAT YOUR INSTITUTION GETS ================= */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Image */}

      <div
        data-aos="fade-right"
      >
        <Image
          src="/institutions/dashboard.jpeg"
          alt="JMEdusphere Dashboard"
          width={700}
          height={700}
          className="rounded-3xl shadow-2xl w-full"
        />
      </div>

      {/* Right Content */}

      <div
        data-aos="fade-left"
      >

        <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
          COMPLETE DIGITAL ECOSYSTEM
        </span>

        <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
          Everything Your Institution Receives
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-8">
          JMEdusphere provides a complete educational ecosystem that supports
          administrators, lecturers, students, and parents from one secure,
          intelligent platform.
        </p>

        <div className="grid sm:grid-cols-2 gap-5 mt-10">

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Student Portal</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Lecturer Dashboard</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>School Admin Portal</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>AI Learning Assistant</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Digital Examinations</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Online Payments</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Email Notifications</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Analytics & Reports</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Cloud Backup</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-600 text-xl">✔</span>
            <span>Role-Based Access</span>
          </div>

        </div>

      </div>

    </div>

  </div>

</section>

        {/* ================= TESTIMONIALS ================= */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}

    <div
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
    >

      <span className="uppercase tracking-[4px] text-purple-700 font-semibold">
        TESTIMONIALS
      </span>

      <h2 className="mt-5 text-5xl font-extrabold text-gray-900">
        Trusted by Educational Leaders
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Institutions choose JMEdusphere because it simplifies administration,
        improves learning experiences, and supports long-term digital growth.
      </p>

    </div>

    {/* Testimonial Cards */}

    <div className="grid lg:grid-cols-3 gap-8 mt-20">

      {/* Card 1 */}

      <div
        data-aos="fade-up"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
      >

        <Image
          src="/institutions/testimonial1.jpg"
          alt="Lecturer"
          width={90}
          height={90}
          className="rounded-full mx-auto"
        />

        <h3 className="mt-6 text-2xl font-bold text-center">
          Prof. T. A. Ayandiran
        </h3>

        <p className="text-center text-purple-700 font-medium">
          Professor of Fisheries and Aquatic Toxicology, Department of Pure and Applied Biology, LAUTECH
        </p>

        <p className="mt-6 text-gray-600 text-center leading-8 italic">
          "JMEdusphere transformed our academic administration and
          gave our students a truly modern digital learning experience."
        </p>

      </div>

      {/* Card 2 */}

      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
      >

        <Image
          src="/institutions/testimonial2.jpg"
          alt="Principal"
          width={90}
          height={90}
          className="rounded-full mx-auto"
        />

        <h3 className="mt-6 text-2xl font-bold text-center">
          Mrs. Grace Johnson
        </h3>

        <p className="text-center text-purple-700 font-medium">
          School Principal
        </p>

        <p className="mt-6 text-gray-600 text-center leading-8 italic">
          "Communication with parents, attendance management,
          examinations, and payments became incredibly easy."
        </p>

      </div>

      {/* Card 3 */}

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition"
      >

        <Image
          src="/institutions/testimonial3.jpg"
          alt="ICT Director"
          width={90}
          height={90}
          className="rounded-full mx-auto"
        />

        <h3 className="mt-6 text-2xl font-bold text-center">
          J. A. Ogunsola (GMNSE)
        </h3>

        <p className="text-center text-purple-700 font-medium">
          ICT Expert and Director of Technology
        </p>

        <p className="mt-6 text-gray-600 text-center leading-8 italic">
          "Deployment was smooth, the platform is secure,
          and our staff adapted to it much faster than expected."
        </p>

      </div>

    </div>

  </div>

</section>

        {/* CTA */}
        {/* ================= CALL TO ACTION ================= */}

<section
  className="relative py-28 overflow-hidden bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-900"
>

  {/* Decorative Circles */}

  <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

  <div
    className="relative max-w-5xl mx-auto px-6 text-center text-white"
    data-aos="zoom-in"
  >

    <span className="uppercase tracking-[4px] text-purple-200 font-semibold">
      READY TO GET STARTED?
    </span>

    <h2 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight">
      Transform Your Institution With JMEdusphere
    </h2>

    <p className="mt-8 text-xl text-purple-100 leading-9 max-w-3xl mx-auto">
      Join schools, colleges, universities, and training centres that are
      embracing smarter administration, AI-powered learning, secure digital
      management, and a better educational experience.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-6">

      <Link
        href="/student/register"
        className="bg-white text-purple-700 hover:bg-gray-100 px-8 py-4 rounded-2xl font-bold transition duration-300"
      >
        Create an Account
      </Link>

      <Link
        href="/contact"
        className="border-2 border-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-2xl font-bold transition duration-300"
      >
        Contact Our Team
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