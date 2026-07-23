"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {

  const [stats, setStats] = useState({
    institutions: 0,
    students: 0,
    courses: 0,
    satisfaction: 0,
  });

  useEffect(() => {
    const duration = 2000;
    const interval = 20;

    const targets = {
      institutions: 50,
      students: 10000,
      courses: 1000,
      satisfaction: 98,
    };

    const increments = {
      institutions: Math.ceil(targets.institutions / (duration / interval)),
      students: Math.ceil(targets.students / (duration / interval)),
      courses: Math.ceil(targets.courses / (duration / interval)),
      satisfaction: Math.ceil(targets.satisfaction / (duration / interval)),
    };

    const timer = setInterval(() => {
      setStats((prev) => ({
        institutions: Math.min(prev.institutions + increments.institutions, targets.institutions),
        students: Math.min(prev.students + increments.students, targets.students),
        courses: Math.min(prev.courses + increments.courses, targets.courses),
        satisfaction: Math.min(prev.satisfaction + increments.satisfaction, targets.satisfaction),
      }));
    }, interval);

    setTimeout(() => clearInterval(timer), duration);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F8F8FF] py-12">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <div className="inline-flex items-center bg-purple-100 text-purple-700 px-5 py-2 rounded-full text-sm font-semibold mb-6 shadow-md">
            AI-Powered Learning Platform
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Transforming Higher Education Through Digital Learning
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed text-justify">
            JMEdusphere connects students, lecturers, departments,
            faculties, and institutions in one intelligent learning
            ecosystem for modern education.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-gradient-to-r cursor-pointer from-purple-700 to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              Get Started
            </button>

            <button className="border-2 cursor-pointer border-purple-700 text-purple-700 px-8 py-4 rounded-2xl hover:bg-purple-700 hover:text-white transition-all duration-300">
              Explore Schools
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">

            <div className="bg-white rounded-2xl p-5 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center">
              <h2 className="text-3xl font-bold text-purple-700">
                {stats.institutions}+
              </h2>
              <p className="text-gray-600">Institutions</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center">
              <h2 className="text-3xl font-bold text-purple-700">
                {stats.students.toLocaleString()}+
              </h2>
              <p className="text-gray-600">Students</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center">
              <h2 className="text-3xl font-bold text-purple-700">
                {stats.courses.toLocaleString()}+
              </h2>
              <p className="text-gray-600">Courses</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-center">
              <h2 className="text-3xl font-bold text-purple-700">
                {stats.satisfaction}%
              </h2>
              <p className="text-gray-600">Satisfaction</p>
            </div>

          </div>

        </div>

        {/* Right Side Image */}
        <div className="relative">

          <div className="absolute inset-0 bg-purple-300 blur-3xl opacity-20 rounded-full"></div>
          <Image
            src="/images/hero/hero.jpeg"
            alt="Students learning online"
            width={700}
            height={600}
            priority
            className="rounded-3xl shadow-2xl hover:scale-105 transition-all duration-500 float-animation"
          />

          {/* Floating Card 1 */}
          <div className="absolute ... bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-gray-100 hover:scale-105 transition-all duration-300">
            <h3 className="font-bold text-purple-700">AI Learning</h3>
            <p className="text-sm text-gray-600">
              Smart educational tools
            </p>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute ... bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-gray-100 hover:scale-105 transition-all duration-300">
            <h3 className="font-bold text-purple-700">24/7 Access</h3>
            <p className="text-sm text-gray-600">
              Learn anytime, anywhere
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}