import Link from "next/link";

export default function CTA() {
  return (
    <section
        id="cta"
        className="relative py-24 overflow-hidden"
        >
      <div className="max-w-7xl mx-auto px-6">

        <div className="relative overflow-hidden bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 rounded-[40px] px-8 md:px-16 py-16 text-center shadow-[0_25px_60px_rgba(126,34,206,0.35)]">

            {/* Decorative Glow */}
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <span className="inline-block bg-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold">
            Join JMEdusphere Today
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white leading-tight">
            Start Your Smarter Learning
            <br />
            Journey Today
          </h2>

          <p className="mt-6 text-lg text-purple-100 max-w-3xl mx-auto leading-8">
            Become part of a modern educational ecosystem where students,
            lecturers, institutions, and administrators collaborate through
            one intelligent digital platform.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

            <Link
              href="/register"
              className="bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              Create Account
            </Link>

            <Link
              href="/institutions"
              className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-purple-700 hover:scale-105 transition-all duration-300"
            >
              Explore Institutions
            </Link>

          </div>

          {/* Bottom Stats */}

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 hover:bg-white/20 transition-all duration-300">
              <h3 className="text-3xl font-bold text-white">50+</h3>
              <p className="text-purple-100 mt-2">
                Institutions
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 hover:bg-white/20 transition-all duration-300">
              <h3 className="text-3xl font-bold text-white">10K+</h3>
              <p className="text-purple-100 mt-2">
                Students
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 hover:bg-white/20 transition-all duration-300">
              <h3 className="text-3xl font-bold text-white">500+</h3>
              <p className="text-purple-100 mt-2">
                Lecturers
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 hover:bg-white/20 transition-all duration-300">
              <h3 className="text-3xl font-bold text-white">100%</h3>
              <p className="text-purple-100 mt-2">
                Secure Platform
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}