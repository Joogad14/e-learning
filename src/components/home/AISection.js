import Image from "next/image";
import {
  FaRobot,
  FaBrain,
  FaChartLine,
  FaLightbulb,
} from "react-icons/fa";

export default function AISection() {
  return (
    <section
      id="ai"
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-purple-300 blur-3xl opacity-20 rounded-full"></div>
          <Image
            src="/images/ai/ai.jpg"
            alt="AI Learning"
            width={650}
            height={500}
            className="rounded-3xl shadow-2xl hover:scale-105 transition-all duration-500 float-animation"
          />

          <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-700 to-indigo-700 text-white p-5 rounded-2xl shadow-2xl animate-pulse">
            <FaRobot size={40} />
          </div>
        </div>

        {/* Right Side Content */}
        <div>
          <span className="text-purple-700 font-semibold uppercase">
            AI Powered Education
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Empowering Smarter Learning with Artificial Intelligence
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            JMEdusphere integrates artificial intelligence to 
            enhance teaching, personalize learning, provide academic 
            insights, and create a smarter digital learning experience 
            for students, lecturers, and institutions.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex gap-4 p-5 rounded-2xl hover:bg-purple-50 transition-all duration-300">
              <div className="text-purple-700 text-2xl transition-transform duration-300 hover:scale-125">
                <FaBrain />
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  AI Study Assistant
                </h3>

                <p className="text-gray-600">
                  Get instant explanations, learning guidance, and academic support whenever you need it.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl hover:bg-purple-50 transition-all duration-300">
              <div className="text-purple-700 text-2xl transition-transform duration-300 hover:scale-125">
                <FaChartLine />
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Performance Analytics 
                </h3>

                <p className="text-gray-600">
                  Track student performance, monitor engagement, and gain valuable academic insights.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl hover:bg-purple-50 transition-all duration-300">
              <div className="text-purple-700 text-2xl transition-transform duration-300 hover:scale-125">
                <FaLightbulb />
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  Smart Recommendations
                </h3>

                <p className="text-gray-600">
                  Receive personalized course and learning recommendations based on your academic progress.
                </p>
              </div>
            </div>

          </div>

          <button className="mt-10 cursor-pointer bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
            Explore AI Features
          </button>

        </div>

      </div>
    </section>
  );
}