"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash, FaSpinner, FaEnvelope } from "react-icons/fa";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

import { auth } from "@/firebase/firebase";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";


export default function StudentRegister() {
  
const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [agree, setAgree] = useState(false);
const [loading, setLoading] = useState(false);
const [googleLoading, setGoogleLoading] = useState(false);

const router = useRouter();

const provider = new GoogleAuthProvider();

const handleRegister = async () => {

  if (!fullName.trim()) {
    toast.error("Please enter your full name.");
    return;
  }

  if (!email.trim()) {
    toast.error("Please enter your email.");
    return;
  }

  if (!password.trim()) {
    toast.error("Please create a password.");
    return;
  }

  if (!confirmPassword.trim()) {
    toast.error("Please confirm your password.");
    return;
  }

  if (password !== confirmPassword) {
    toast.error("Passwords do not match.");
    return;
  }

  if (!agree) {
    toast.error("Please accept the Terms & Conditions.");
    return;
  }

  try {

    setLoading(true);

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

const response = await fetch("/api/student/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    firebaseUid: user.uid,
    fullName,
    email,
  }),
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.message || "Failed to save student.");
}

await fetch("/api/send-email", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email,
    fullName,
  }),
});

    await updateProfile(userCredential.user, {
      displayName: fullName,
    });

    toast.success(
      "Account created successfully! Welcome to JMEdusphere. Please check your email (or Spam/Junk folder if necessary) and complete your profile."
    );

    setTimeout(() => {
      router.push("/student/complete-profile");
    }, 1500);

  } catch (error) {

    switch (error.code) {

      case "auth/email-already-in-use":
        toast.error("This email is already registered.");
        break;

      case "auth/invalid-email":
        toast.error("Invalid email address.");
        break;

      case "auth/weak-password":
        toast.error("Password should be at least 6 characters.");
        break;

      default:
        toast.error("Registration failed. Please try again.");
    }

  } finally {

    setLoading(false);

  }

};


const handleGoogleSignup = async () => {
  try {
    setGoogleLoading(true);

    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    const fullName =
      user.displayName?.trim() ||
      user.email.split("@")[0];

    // Save student to MongoDB
    const response = await fetch("/api/student/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firebaseUid: user.uid,
        fullName,
        email: user.email,
      }),
    });

    const data = await response.json();

    // Send welcome email only if student is newly created
    if (response.status === 201) {
      await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          fullName,
        }),
      });
    }

    toast.success(
      "Google Sign Up successful! 🎉 A welcome email has been sent. Please check your Inbox (or Spam/Junk folder if necessary) and complete your profile."
    );

    setTimeout(() => {
      router.push("/student/complete-profile");
    }, 1500);

  } catch (error) {
    console.error(error);

    toast.error("Google Sign Up failed.");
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
                src="/auth/student-register.png"
                alt="Student Registration"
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

              Student Registration

            </p>

            <h2 className="text-4xl font-bold text-gray-900 mt-2">

              Create Student Account

            </h2>

            <p className="mt-3 text-gray-500 leading-7">

              Join thousands of students learning smarter with JMEdusphere.

            </p>

            
            {/* Google Login */}

<button
  type="button"
  onClick={handleGoogleSignup}
  disabled={googleLoading}
  className="mt-10 w-full cursor-pointer h-14 rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 transition flex items-center justify-center gap-3 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
>
  {googleLoading ? (
    <>
      <FaSpinner className="animate-spin text-gray-600" />
      <span className="font-medium text-gray-700">
        Signing up...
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
        Sign up with Google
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


        <div className="mt-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">
            Full Name (Surname First)
        </label>

        <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full h-14 rounded-xl border border-gray-300 bg-white px-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
        />
        </div>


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
            placeholder="Enter your email"
            className="w-full h-14 rounded-xl border border-gray-300 bg-white pl-12 pr-5 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
                
        />
        </div>
        </div>   

        <div className="mt-6">
  <label className="block mb-2 text-sm font-medium text-gray-700">
    Password
  </label>

  <div className="relative">

    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Create a password"
      className="w-full h-14 rounded-xl border border-gray-300 bg-white px-5 pr-14 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute cursor-pointer right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purple-700 transition"
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </button>

  </div>
</div>   

<div className="mt-6">
  <label className="block mb-2 text-sm font-medium text-gray-700">
    Confirm Password
  </label>

  <div className="relative">

    <input
      type={showConfirmPassword ? "text" : "password"}
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      placeholder="Confirm your password"
      className="w-full h-14 rounded-xl border border-gray-300 bg-white px-5 pr-14 text-gray-800 placeholder:text-gray-400 outline-none focus:border-purple-700 focus:ring-4 focus:ring-purple-100 transition"
    />

    <button
      type="button"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      className="absolute cursor-pointer right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purple-700 transition"
    >
      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
    </button>

  </div>
</div>

<div className="flex items-start gap-3 mt-6">

  <input
    type="checkbox"
    checked={agree}
    onChange={(e) => setAgree(e.target.checked)}
    className="mt-1 accent-purple-700 cursor-pointer"
  />

  <label className="text-sm text-gray-600 leading-6">
  I agree to{" "}

  <Link
    href="/terms"
    target="_blank"
    className="text-purple-700 font-medium hover:text-purple-900 hover:underline"
  >
    Terms & Conditions
  </Link>

  {" "}and{" "}

  <Link
    href="/privacy"
    target="_blank"
    className="text-purple-700 font-medium hover:text-purple-900 hover:underline"
  >
    Privacy Policy
  </Link>
</label>

</div>


<button
  type="button"
  onClick={handleRegister}
  disabled={loading}
  className="mt-8 w-full cursor-pointer h-14 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] text-white font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>

<p className="text-center text-sm text-gray-600 mt-8">

  Already have an account?

  <a
    href="/student/login"
    className="ml-2 font-semibold text-purple-700 hover:underline cursor-pointer"
  >
    Login
  </a>

</p>

        </div>
        </div>
          </div>

   

    </main>
  );
}