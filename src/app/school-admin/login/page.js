"use client";

import { useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash, FaEnvelope } from "react-icons/fa";
import {
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SchoolAdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
  auth,
  email.trim(),
  password
);

const user = userCredential.user;

const idToken = await user.getIdToken(true);

const response = await fetch("/api/school-admin/verify", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${idToken}`,
  },
});

const result = await response.json();

if (!response.ok) {
  await signOut(auth);

  throw new Error(
    result.message ||
      "You are not authorized to access the School Admin portal."
  );
}

toast.success("Login successful! Redirecting...");

setTimeout(() => {
  router.push("/school-admin/dashboard");
}, 1500);

    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/user-not-found":
          toast.error("No school admin account found with this email.");
          break;

        case "auth/wrong-password":
          toast.error("Incorrect password.");
          break;

        case "auth/invalid-email":
          toast.error("Invalid email address.");
          break;

        case "auth/invalid-credential":
          toast.error("Invalid email or password.");
          break;

        case "auth/too-many-requests":
          toast.error(
            "Too many failed attempts. Please try again later."
          );
          break;

        case "auth/user-disabled":
          toast.error(
            "This account has been disabled. Please contact the Super Admin."
          );
          break;

        default:
          toast.error("Login failed. Please try again.");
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

              Smarter
              <br />

              School
              <br />

              Management

            </h1>

            {/* Description */}

            <p className="mt-8 text-purple-100 text-lg leading-8 max-w-md">

              Manage your institution, lecturers, students,
              academic activities, payments, and learning
              resources from one powerful platform.

            </p>

            {/* Illustration */}

            <div className="mt-10 flex justify-center">

              <Image
                src="/auth/school-admin-login.png"
                alt="School Admin Login"
                width={430}
                height={320}
                priority
                className="object-contain drop-shadow-2xl"
              />

            </div>

            {/* Feature Cards */}

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  🏫
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    Manage Your Institution
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Manage students, lecturers, departments,
                    and academic activities from one place.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  🔐
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    Secure Administration
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Institution data and administrative activities
                    are protected with secure authentication.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">

                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                  🤖
                </div>

                <div>

                  <h3 className="text-white font-semibold">
                    AI-Powered Administration
                  </h3>

                  <p className="text-purple-100 text-sm">
                    Use intelligent tools to simplify institutional
                    and academic management.
                  </p>

                </div>

              </div>

            </div>

            {/* Indicators */}

            <div className="mt-10 flex justify-center gap-3">

              <span className="w-3 h-3 rounded-full bg-white/40"></span>

              <span className="w-3 h-3 rounded-full bg-white/40"></span>

              <span className="w-3 h-3 rounded-full bg-white"></span>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="flex items-center justify-center bg-white px-8 lg:px-14 py-12">

          <div className="w-full max-w-md">

            {/* Portal */}

            <p className="text-purple-700 font-semibold">
              School Admin Portal
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Welcome Back
            </h2>

            <p className="mt-3 text-gray-500 leading-7">
              Sign in to manage your institution and
              coordinate your academic operations.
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
                placeholder="Enter your admin email"
                autoComplete="email"
                className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
              />

            </div>
            </div>

            {/* Password */}

            <div className="mt-6">

              <label className="block mb-2 text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full h-14 rounded-xl border border-gray-300 bg-white px-5 pr-14 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-purple-700 transition"
                >

                  {showPassword ? <FaEyeSlash /> : <FaEye />}

                </button>

              </div>

            </div>

            {/* Remember & Forgot */}

            <div className="mt-5 flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-gray-600">

                <input
                  type="checkbox"
                  className="accent-purple-700 cursor-pointer"
                />

                Remember me

              </label>

              <a
                href="/school-admin/forgot-password"
                className="text-sm text-purple-700 hover:underline font-medium"
              >
                Forgot Password?
              </a>

            </div>

            {/* Login */}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="mt-8 w-full h-14 cursor-pointer rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] text-white font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {loading ? "Signing In..." : "Login"}

            </button>

            {/* Account Notice */}

            <div className="mt-8 rounded-2xl bg-purple-50 border border-purple-100 p-4">

              <p className="text-sm text-gray-600 text-center leading-6">

                School administrator accounts are created
                and managed by the Super Admin. If you need
                access, please contact your system administrator.

              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}