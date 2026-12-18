"use client";

import { useState } from "react"; 
import Image from "next/image";
import { FaEye, FaEyeSlash, FaEnvelope } from "react-icons/fa";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";


export default function StudentLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const router = useRouter();
  const provider = new GoogleAuthProvider();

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
  email,
  password
);

const user = userCredential.user;

// Get Firebase ID token
const idToken = await user.getIdToken();

console.log("STUDENT TOKEN:", idToken);

// Verify student against MongoDB
const response = await fetch("/api/student/verify", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${idToken}`,
  },
});

const result = await response.json();

if (!response.ok) {
  await signOut(auth);

  toast.error(
    result.message || "You are not authorized to access the Student portal."
  );

  return;
}

console.log("Student verified:", result.data);

toast.success("Login successful! Redirecting...");

setTimeout(() => {
  router.push("/student/dashboard");
}, 1500);

  } catch (error) {
    switch (error.code) {
      case "auth/user-not-found":
        toast.error("No account found with this email.");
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
        toast.error("Too many failed attempts. Please try again later.");
        break;

      default:
        toast.error("Login failed. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

const handleGoogleLogin = async () => {
  try {
    setGoogleLoading(true);

    await signInWithPopup(auth, provider);

    toast.success("Login successful!");

    setTimeout(() => {
      router.push("/student/dashboard");
    }, 1500);

  } catch (error) {
    console.error(error);
    toast.error("Google login failed.");
  } finally {
    setGoogleLoading(false);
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
                src="/auth/student-login10.png"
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

              Welcome Back

            </h2>

            <p className="mt-3 text-gray-500 leading-7">

              Sign in to continue your learning journey.

            </p>

            
            {/* Google Login */}

<button
  type="button"
  onClick={handleGoogleLogin}
  disabled={googleLoading}
  className="mt-10 w-full h-14 cursor-pointer rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 transition flex items-center justify-center gap-3 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
>
  {googleLoading ? (
  <>
    <svg
      className="w-5 h-5 animate-spin text-gray-600"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>

    <span className="font-medium text-gray-700">
      Signing in...
    </span>
  </>
) : (
  <>
    <Image
      src="/auth/google1.png"
      alt="Google"
      width={24}
      height={24}
    />

    <span className="font-medium text-gray-700">
      Continue with Google
    </span>
  </>
)}
</button>

{/* Divider */}

<div className="my-8 flex items-center gap-4">

  <div className="flex-1 h-px bg-gray-300"></div>

  <span className="text-gray-400 text-sm">
    OR
  </span>

  <div className="flex-1 h-px bg-gray-300"></div>

</div>

{/* Email */}

<div>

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
  placeholder="Enter your email"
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
    href="/student/forgot-password"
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

{/* Register */}

<p className="text-center text-sm text-gray-600 mt-8">

  Don't have an account?

  <a
    href="/student/register"
    className="ml-2 font-semibold text-purple-700 hover:underline"
  >
    Create Account
  </a>
</p>

          </div>

        </div>

      </div>

    </main>
  );
}