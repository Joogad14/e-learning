import Image from "next/image";
import { FaStar } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Adebayo Titilayo",
      role: "Student, LAUTECH",
      image: "/images/testimonials/student1.jpg",
      text: "JMEdusphere made accessing lecture notes and videos extremely easy. Learning is now more flexible.",
    },
    {
      name: "Prof. T. A. Ayandiran",
      role: "Lecturer, Department of Pure and Applied Biology, LAUTECH",
      image: "/images/testimonials/lecturer1.jpg",
      text: "Uploading course materials and monitoring students has become much easier using the platform.",
    },
    {
      name: "Akinwale Rachael",
      role: "Student, University of Ilorin",
      image: "/images/testimonials/student0.jpg",
      text: "JMEdusphere unified management of users, timetables, and revenue creates a frictionless infrastructure built to scale effortlessly.",
    },
    {
      name: "Mr. Mayowa Olufayo",
      role: "JMEdusphere Administrator",
      image: "/images/testimonials/admin.jpg",
      text: "Managing lecturers, students, sessions, and payments is now centralized and efficient.",
    },
    {
      name: "Jubril Ahmed",
      role: "Student, OAU",
      image: "/images/testimonials/student3.jpg",
      text: "JMEdusphere Syncs class sessions directly to payment processing.",
    },
    {
      name: "Mr. J. A. Ogunsola (GMNSE)",
      role: "JMEdusphere Developer",
      image: "/images/testimonials/admin1.jpg",
      text: "Our all-in-one platform has streamlined the tracking of lecturers, students, timetables, and billing into a single, cohesive hub.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-24 bg-gray-50 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-purple-700 font-semibold uppercase">
            Testimonials
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            What Our Users Say
          </h2>

          <p className="mt-5 text-lg text-gray-600 leading-8 max-w-3xl mx-auto">
            Students, lecturers, and administrators are already
            experiencing a better educational ecosystem.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl border border-gray-100 shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex text-yellow-400 mb-5 gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* Testimonial */}
              <p className="text-gray-600 leading-7 mb-8">
                "{item.text}"
              </p>

              {/* User */}
              <div className="flex items-center gap-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="rounded-full object-cover border-4 border-purple-100 transition-transform duration-300 group-hover:scale-110"
                />

                <div>
                  <h4 className="font-bold text-lg text-gray-900">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}