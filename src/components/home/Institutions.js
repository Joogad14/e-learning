import Image from "next/image";

export default function Institutions() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Trusted By Leading Institutions
          </h2>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            JMEdusphere partners with institutions, faculties, departments,
            lecturers, and students to provide a modern digital learning experience.
          </p>
        </div>

        {/* Institution Logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center mb-20">

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex justify-center">
            <Image
              src="/images/institutions/lautech.jpg"
              alt="LAUTECH"
              width={120}
              height={120}
            />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex justify-center">
            <Image
              src="/images/institutions/ui.jpg"
              alt="UI"
              width={120}
              height={120}
            />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex justify-center">
            <Image
              src="/images/institutions/oau.jpg"
              alt="OAU"
              width={120}
              height={120}
            />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex justify-center">
            <Image
              src="/images/institutions/unilorin.png"
              alt="UNILORIN"
              width={120}
              height={120}
            />
          </div>

        </div>

        <div className="text-center">
  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
    Designed for universities, polytechnics, colleges of education, and
    other higher institutions seeking a modern, secure, and AI-powered
    digital learning environment.
  </p>

  <button className="mt-8 cursor-pointer bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-8 py-4 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
    Explore Partner Institutions
  </button>
</div>

      </div>
    </section>
  );
}