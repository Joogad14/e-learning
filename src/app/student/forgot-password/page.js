"use client";

import { useState } from "react";
import Image from "next/image";
import { sendPasswordResetEmail } from "firebase/auth";
import { FaEnvelope } from "react-icons/fa";
import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";


export default function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleForgotPassword = async () => {
  if (!email.trim()) {
    toast.error("Please enter your email address.");
    return;
  }

  try {
    setLoading(true);

    await sendPasswordResetEmail(auth, email);

    toast.success(
  "If an account exists for this email, a password reset link has been sent. Please check your inbox."
);

    setTimeout(() => {
      router.push("/student/login");
    }, 3000);

  } catch (error) {
    switch (error.code) {
      case "auth/user-not-found":
        toast.error("No account found with this email.");
        break;

      case "auth/invalid-email":
        toast.error("Please enter a valid email address.");
        break;

      default:
        toast.error("Failed to send reset link. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-[#f4f6fb] flex items-center justify-center p-5 lg:p-8">

      <div className="w-full max-w-7xl min-h-[90vh] bg-white rounded-[35px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}

        <div className="relative overflow-hidden bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#4338CA] px-8 py-12 lg:px-14 lg:py-14">

          {/* Decorative Blur */}

          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 -left-24 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl"></div>

          <div>

            {/* Logo */}

            <div className="flex justify-start">
                 <Image
              src="/logo/logo0.png"
              alt="JMEdusphere"
              width={200}
              height={60}
              priority
              className="object-contain"
            />

            </div>
           
            {/* Heading */}

            <h1 className="mt-6 text-white text-5xl font-bold leading-tight">

              Empowering
              <br />

              Education
              <br />

              Through AI

            </h1>

            {/* Description */}

            <p className="mt-8 text-purple-100 text-lg leading-8 max-w-md">

              Access learning materials,
              submit assignments,
              interact with lecturers,
              track academic progress,
              and experience the future
              of education with JMEdusphere.

            </p>

            <div className="mt-10 flex justify-center">

              <Image
                src="/auth/student-password.png"
                alt="Student Login"
                width={430}
                height={320}
                priority
                className="object-contain drop-shadow-2xl"
              />

            </div>
            <div className="mt-10 space-y-5">

  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
      🛡️
    </div>

    <div>

      <h3 className="text-white font-semibold">
        Secure & Reliable
      </h3>

      <p className="text-purple-100 text-sm">
        Your information is protected with enterprise-grade security.
      </p>

    </div>

  </div>

  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
      🤖
    </div>

    <div>

      <h3 className="text-white font-semibold">
        AI Learning Assistant
      </h3>

      <p className="text-purple-100 text-sm">
        Learn smarter with personalized AI-powered assistance.
      </p>

    </div>

  </div>

  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
      🎓
    </div>

    <div>

      <h3 className="text-white font-semibold">
        Trusted by Institutions
      </h3>

      <p className="text-purple-100 text-sm">
        Built for universities, colleges and polytechnics.
      </p>

    </div>

  </div>

</div>

<div className="mt-10 flex justify-center gap-3">

  <span className="w-3 h-3 rounded-full bg-white"></span>

  <span className="w-3 h-3 rounded-full bg-white/40"></span>

  <span className="w-3 h-3 rounded-full bg-white/40"></span>

</div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center bg-white px-8 lg:px-14">

          <div className="w-full max-w-md">

            <p className="text-purple-700 font-semibold">

              Student Portal

            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">

              Forgot Password ?

            </h2>

            <p className="mt-3 text-gray-500 leading-7">

              Enter your email address and we'll send you a link to reset your password.

            </p>

            <div className="mt-6">
  <label className="block mb-2 text-sm font-medium text-gray-700">
    Email Address
  </label>
<div className="relative">

                <FaEnvelope
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                />
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Enter your registered email"
    className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    />
  </div>
</div>

<button
  onClick={handleForgotPassword}
  disabled={loading}
  className="mt-8 w-full h-14 cursor-pointer rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] text-white font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Sending Reset Link..." : "Send Reset Link"}
</button>

<p className="text-center text-sm text-gray-600 mt-8">
  Remember your password?

  <a
    href="/student/login"
    className="ml-2 font-semibold text-purple-700 hover:underline"
  >
    Back to Login
  </a>
</p>
            
        </div>
        </div>

      </div>

    </main>
  );
}