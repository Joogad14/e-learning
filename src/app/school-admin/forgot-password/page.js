"use client";

import { useState } from "react";
import Image from "next/image";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaEnvelope } from "react-icons/fa6";

export default function SchoolAdminForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email.trim());

      toast.success(
        "Password reset email sent. Please check your inbox."
      );

      setTimeout(() => {
        router.push("/school-admin/login");
      }, 1800);

    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/user-not-found":
          toast.error(
            "No school admin account found with this email."
          );
          break;

        case "auth/invalid-email":
          toast.error("Please enter a valid email address.");
          break;

        case "auth/too-many-requests":
          toast.error(
            "Too many requests. Please try again later."
          );
          break;

        default:
          toast.error(
            "Unable to send reset email. Please try again."
          );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f6fb] flex items-center justify-center p-5 lg:p-8">

      <div className="w-full max-w-6xl min-h-[80vh] bg-white rounded-[35px] overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}

        <div className="relative overflow-hidden bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#4338CA] px-8 py-12 lg:px-14 lg:py-14">

          {/* Decorative Blur */}

          <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 -left-24 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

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

            <h1 className="mt-10 text-white text-5xl font-bold leading-tight">

              Secure
              <br />

              School
              <br />

              Administration

            </h1>

            <p className="mt-8 text-purple-100 text-lg leading-8 max-w-md">

              Recover access to your JMEdusphere school
              administration account and continue managing
              your institution securely.

            </p>

            {/* Illustration */}

            <div className="mt-12 flex justify-center">

              <Image
                src="/auth/school-admin-forgot-password.png"
                alt="School Admin Password Recovery"
                width={400}
                height={320}
                priority
                className="object-contain drop-shadow-2xl"
              />

            </div>

            {/* Security Card */}

            <div className="mt-10 flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">

              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                🔐
              </div>

              <div>

                <h3 className="text-white font-semibold">
                  Secure Account Recovery
                </h3>

                <p className="text-purple-100 text-sm leading-6">
                  Your password reset link is sent only to
                  your registered administrator email.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center bg-white px-8 lg:px-14 py-12">

          <div className="w-full max-w-md">

            {/* Back */}

            <button
              type="button"
              onClick={() => router.push("/school-admin/login")}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-purple-700 transition cursor-pointer"
            >

              <FaArrowLeft />

              Back to Login

            </button>

            {/* Header */}

            <div className="mt-10">

              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl">

                <FaEnvelope />

              </div>

              <p className="mt-7 text-purple-700 font-semibold">
                School Admin Portal
              </p>

              <h2 className="text-4xl font-bold text-gray-900 mt-2">
                Forgot Password?
              </h2>

              <p className="mt-4 text-gray-500 leading-7">
                Enter the email address associated with your
                school administrator account and we'll send
                you a secure password reset link.
              </p>

            </div>

            {/* Form */}

            <form onSubmit={handleResetPassword}>

              <div className="mt-10">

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
                  placeholder="Enter your admin email"
                  autoComplete="email"
                  className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
                />

              </div>
              </div>

              {/* Reset Button */}

              <button
                type="submit"
                disabled={loading}
                className="mt-7 w-full h-14 cursor-pointer rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] text-white font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >

                {loading
                  ? "Sending Reset Link..."
                  : "Send Reset Link"}

              </button>

            </form>

            {/* Information */}

            <div className="mt-8 rounded-2xl bg-purple-50 border border-purple-100 p-5">

              <p className="text-sm text-gray-600 leading-6 text-center">

                School administrator accounts are created
                and managed by the Super Admin. Make sure
                you use your registered administrator email.

              </p>

            </div>

            {/* Login Link */}

            <p className="text-center text-sm text-gray-600 mt-8">

              Remember your password?

              <button
                type="button"
                onClick={() => router.push("/school-admin/login")}
                className="ml-2 font-semibold text-purple-700 hover:underline cursor-pointer"
              >
                Back to Login
              </button>

            </p>

          </div>

        </div>

      </div>

    </main>
  );
}