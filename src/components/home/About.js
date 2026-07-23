import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 bg-white overflow-hidden"
    >
    {/* Background Decorations */}
    <div className="absolute -top-16 left-0 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

    <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side Image */}
        <div>
          <div className="absolute inset-0 bg-purple-300 blur-3xl opacity-20 rounded-full"></div>
          <Image
            src="/images/about/about.jpeg"
            alt="About JMEdusphere"
            width={700}
            height={500}
            className="rounded-3xl shadow-2xl hover:scale-105 transition-all duration-500 float-animation"
          />
        </div>

        {/* Right Side Content */}
        <div>

          <span className="text-purple-700 font-semibold uppercase">
            About JMEdusphere
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Empowering Modern Higher Education Through Technology
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            JMEdusphere is an AI-powered digital learning 
            ecosystem that brings together students, lecturers, 
            departments, faculties, and institutions on a single 
            intelligent platform. It streamlines teaching, learning, 
            administration, communication, and academic management while 
            providing secure payments, AI-assisted learning, and real-time collaboration.
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            The platform provides lecture notes, video lectures, payment
            management, academic monitoring, and secure communication
            between institutions and students.
          </p>

          {/* Features */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4">

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">Lecture Notes</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">Video Lectures</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">Student Management</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">Secure Payments</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">Lecturer Portal</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl hover:bg-purple-50 hover:shadow-md transition-all duration-300">
              <FaCheckCircle className="text-purple-700 text-lg" />
              <span className="text-gray-600">AI Learning Tools</span>
            </div>

          </div>


          <button className="mt-10 cursor-pointer bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}