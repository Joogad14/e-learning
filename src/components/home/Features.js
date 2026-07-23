import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUniversity,
  FaVideo,
  FaMoneyBillWave,
  FaRobot,
} from "react-icons/fa";

export default function Features() {
  const features = [
    {
      icon: <FaUserGraduate size={40} />,
      title: "Student Portal",
      description:
        "Students can access lecture notes, videos, payments, and academic activities.",
    },
    {
      icon: <FaChalkboardTeacher size={40} />,
      title: "Lecturer Portal",
      description:
        "Lecturers upload notes, videos, and monitor student engagement.",
    },
    {
      icon: <FaUniversity size={40} />,
      title: "School Administration",
      description:
        "Manage departments, lecturers, sessions, semesters, and students.",
    },
    {
      icon: <FaVideo size={40} />,
      title: "Video Learning",
      description:
        "Students can watch lectures online and revisit classes anytime.",
    },
    {
      icon: <FaMoneyBillWave size={40} />,
      title: "Payment System",
      description:
        "Upload receipts, verify payments, and generate receipts automatically.",
    },
    {
      icon: <FaRobot size={40} />,
      title: "AI Learning",
      description:
        "Future-ready AI tools to support personalized education.",
    },
  ];

  return (
    <section
        id="features"
        className="relative py-20 bg-gray-50 overflow-hidden"
      >
      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Powerful Platform Features
          </h2>

          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto leading-8">
            JMEdusphere provides institutions, lecturers, and students
            with modern tools for digital education.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-lg hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              <div className="text-purple-700 mb-6 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>

              <div className="mt-6">
              <span className="text-purple-700 font-semibold group-hover:underline cursor-pointer">
                Learn More →
              </span>
            </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}