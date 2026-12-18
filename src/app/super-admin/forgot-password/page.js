"use client";

import { useState } from "react";
import Image from "next/image";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaEnvelope } from "react-icons/fa";

export default function SuperAdminForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleResetPassword = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email.trim());

      toast.success(
        "Password reset link has been sent to your email."
      );

      setTimeout(() => {
        router.push("/super-admin/login");
      }, 2000);

    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/user-not-found":
          toast.error(
            "No Super Admin account found with this email."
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
            "Unable to send password reset email. Please try again."
          );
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

            <h1 className="mt-6 text-white text-5xl font-bold leading-tight">

              Secure
              <br />

              Account
              <br />

              Recovery

            </h1>

            {/* Description */}

            <p className="mt-8 text-purple-100 text-lg leading-8 max-w-md">

              Securely recover access to your JMEdusphere
              Super Admin account and continue managing
              the platform with confidence.

            </p>

            {/* Illustration */}

            <div className="mt-12 flex justify-center">

              <Image
                src="/auth/super-admin-login.png"
                alt="Super Admin Password Recovery"
                width={430}
                height={320}
                priority
                className="object-contain drop-shadow-2xl"
              />

            </div>

            {/* Security Cards */}

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  🔐
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    Secure Recovery
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Password recovery links are sent directly to your registered email.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  ✉️
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    Email Verification
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Only the registered account email can receive the recovery link.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  🛡️
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    Protected Access
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Super Admin access remains restricted to authorized administrators.
                  </p>

                </div>

              </div>

            </div>

            {/* Indicators */}

            <div className="mt-10 flex justify-center gap-3">

              <span className="w-3 h-3 rounded-full bg-white"></span>

              <span className="w-3 h-3 rounded-full bg-white/40"></span>

              <span className="w-3 h-3 rounded-full bg-white/40"></span>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center bg-white px-8 lg:px-14 py-12">

          <div className="w-full max-w-md">

            {/* Back */}

            <button
              type="button"
              onClick={() => router.push("/super-admin/login")}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-purple-700 transition cursor-pointer"
            >
              <FaArrowLeft />

              Back to Login

            </button>


            {/* Portal */}

            <p className="text-purple-700 font-semibold mt-10">
              Super Admin Portal
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Forgot Password?
            </h2>

            <p className="mt-3 text-gray-500 leading-7">

              Enter the email address associated with your
              Super Admin account and we'll send you a secure
              password reset link.

            </p>


            {/* Email */}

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
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) {
                      handleResetPassword();
                    }
                  }}
                  placeholder="Enter your Super Admin email"
                  autoComplete="email"
                  className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
                />

              </div>

            </div>


            {/* Reset Button */}

            <button
              type="button"
              onClick={handleResetPassword}
              disabled={loading}
              className="mt-8 w-full h-14 cursor-pointer rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] text-white font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {loading
                ? "Sending Reset Link..."
                : "Send Reset Link"}

            </button>


            {/* Information */}

            <div className="mt-8 rounded-2xl bg-purple-50 border border-purple-100 p-5">

              <p className="text-sm text-gray-600 text-center leading-6">

                For security purposes, password recovery is
                available only for registered Super Admin
                accounts.

              </p>

            </div>


            {/* Login Link */}

            <p className="text-center text-sm text-gray-600 mt-8">

              Remember your password?

              <button
                type="button"
                onClick={() => router.push("/super-admin/login")}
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