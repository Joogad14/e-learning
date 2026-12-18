"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaBars,
  FaBell,
  FaBook,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaClipboardList,
  FaCog,
  FaEnvelope,
  FaFileAlt,
  FaHome,
  FaSignOutAlt,
  FaTimes,
  FaUserGraduate,
  FaUsers,
  FaUpload,
  FaCheckCircle,
} from "react-icons/fa";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";

export default function LecturerDashboard() {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lecturer, setLecturer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/lecturer/login");
        return;
      }

      try {
        const idToken = await user.getIdToken();

        const response = await fetch("/api/lecturer/verify", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          await signOut(auth);
          router.replace("/lecturer/login");
          return;
        }

        setLecturer(result.data);
      } catch (error) {
        console.error(
          "Lecturer dashboard authentication error:",
          error
        );

        await signOut(auth);
        router.replace("/lecturer/login");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/lecturer/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navigation = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/lecturer/dashboard",
      active: true,
    },
    {
      name: "My Courses",
      icon: <FaBook />,
      path: "/lecturer/courses",
    },
    {
      name: "My Students",
      icon: <FaUserGraduate />,
      path: "/lecturer/students",
    },
    {
      name: "Assignments",
      icon: <FaClipboardList />,
      path: "/lecturer/assignments",
    },
    {
      name: "Lecture Materials",
      icon: <FaUpload />,
      path: "/lecturer/materials",
    },
    {
      name: "Attendance",
      icon: <FaCalendarAlt />,
      path: "/lecturer/attendance",
    },
    {
      name: "Examinations",
      icon: <FaFileAlt />,
      path: "/lecturer/examinations",
    },
    {
      name: "Results & Grading",
      icon: <FaCheckCircle />,
      path: "/lecturer/results",
    },
    {
      name: "Announcements",
      icon: <FaEnvelope />,
      path: "/lecturer/announcements",
    },
    {
      name: "Messages",
      icon: <FaEnvelope />,
      path: "/lecturer/messages",
    },
    {
      name: "Settings",
      icon: <FaCog />,
      path: "/lecturer/settings",
    },
  ];

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f4f6fb]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-700"></div>

          <p className="mt-4 text-sm text-gray-500">
            Loading Lecturer Dashboard...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f6fb]">
      <div className="flex min-h-screen">

        {/* ================= SIDEBAR ================= */}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[270px] shrink-0 flex-col overflow-y-auto bg-[#24145f] text-white transition-transform duration-300 lg:static lg:z-auto lg:flex lg:translate-x-0 ${
            mobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >

          {/* Lecturer / Institution */}

          <div className="relative shrink-0 border-b border-white/10 px-5 py-6">

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 lg:hidden"
            >
              <FaTimes />
            </button>

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
                <img
                  src="/images/institutions/ui.jpg"
                  alt="Institution Logo"
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div className="min-w-0">

                <h2 className="text-base font-bold leading-6 text-white">
                  {lecturer?.institution || "Institution"}
                </h2>

                <p className="mt-1 text-sm font-medium text-purple-200">
                  {lecturer?.institutionCode || ""}
                </p>

              </div>

            </div>

            <div className="mt-5">

              <p className="text-sm font-medium leading-6 text-purple-100">
                {lecturer?.faculty || "Faculty"}
                <br />
                {lecturer?.department || "Department"}
              </p>

            </div>

          </div>

          {/* Navigation */}

          <nav className="shrink-0 border-b border-white/15 px-4 py-5">

            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-purple-300">
              Main Menu
            </p>

            <div className="space-y-1">

              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    if (item.active) return;

                    setMobileMenuOpen(false);
                    router.push(item.path);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    item.active
                      ? "bg-white text-[#24145f] shadow-sm"
                      : "text-purple-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="w-5 text-center">
                    {item.icon}
                  </span>

                  <span>{item.name}</span>
                </button>
              ))}

            </div>

          </nav>

          {/* Lecturer Profile */}

          <div className="shrink-0 bg-[#201257] p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#24145f]">
                {lecturer?.fullName
                  ? lecturer.fullName.charAt(0).toUpperCase()
                  : "L"}
              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate text-sm font-semibold text-white">
                  {lecturer?.fullName || "Lecturer"}
                </p>

                <p className="truncate text-xs text-purple-200">
                  Lecturer
                </p>

              </div>

            </div>

            <div className="mt-3">

              <p className="text-[11px] text-purple-300">
                {lecturer?.lecturerId || ""}
              </p>

            </div>

            <button
              onClick={handleLogout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <FaSignOutAlt />
              Sign Out
            </button>

          </div>

        </aside>

        {/* ================= MOBILE OVERLAY ================= */}

        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}

        {/* ================= MAIN CONTENT ================= */}

        <section className="min-w-0 flex-1">

          {/* Top Bar */}

          <header className="flex h-[76px] items-center justify-between border-b border-gray-200 bg-white px-5 lg:px-8">

            <div className="flex items-center gap-4">

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-xl text-gray-700 lg:hidden"
              >
                <FaBars />
              </button>

              <div>

                <h1 className="text-xl font-bold text-gray-900">
                  Dashboard
                </h1>

                <p className="hidden text-xs text-gray-400 sm:block">
                  Lecturer Teaching Portal
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50">

                <FaBell />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>

              </button>

            </div>

          </header>

          {/* Dashboard Content */}

          <div className="p-5 lg:p-8">

            {/* Welcome */}

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

              <div>

                <p className="text-sm font-semibold text-purple-700">
                  Lecturer Portal
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900 lg:text-3xl">
                  Welcome back,{" "}
                  {lecturer?.fullName?.split(" ")[0] || "Lecturer"}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Manage your courses, students, assessments and academic activities.
                </p>

              </div>

              <button className="w-fit rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]">
                View My Courses
              </button>

            </div>

            {/* Lecturer Information */}

            <div className="mt-7 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                    Lecturer Information
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    {lecturer?.fullName || "Lecturer"}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {lecturer?.designation || "Lecturer"} ·{" "}
                    {lecturer?.department || "Department"}
                  </p>

                </div>

                <div className="rounded-xl bg-purple-50 px-4 py-3">

                  <p className="text-xs text-gray-400">
                    Lecturer ID
                  </p>

                  <p className="mt-1 text-lg font-bold text-purple-700">
                    {lecturer?.lecturerId || "JME/UI/Lecturer/0001"}
                  </p>

                </div>

              </div>

            </div>

            {/* Statistics */}

            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {/* Courses */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      My Courses
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      0
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Active courses
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-700">
                    <FaBook />
                  </div>

                </div>

              </div>

              {/* Students */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      My Students
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      0
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Enrolled students
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    <FaUserGraduate />
                  </div>

                </div>

              </div>

              {/* Assignments */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Assignments
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      0
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Awaiting grading
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
                    <FaClipboardList />
                  </div>

                </div>

              </div>

              {/* Results */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Results
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      0
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Pending submission
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                    <FaCheckCircle />
                  </div>

                </div>

              </div>

            </div>

            {/* Lower Dashboard */}

            <div className="mt-7 grid gap-6 xl:grid-cols-3">

              {/* My Courses */}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-lg font-bold text-gray-900">
                      My Courses
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      Courses assigned to you.
                    </p>

                  </div>

                  <FaBook className="text-xl text-purple-600" />

                </div>

                <div className="mt-6 rounded-xl border border-dashed border-gray-200 p-8 text-center">

                  <FaBook className="mx-auto text-3xl text-purple-300" />

                  <p className="mt-3 text-sm font-medium text-gray-600">
                    No courses assigned yet
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Your assigned courses will appear here.
                  </p>

                </div>

              </div>

              {/* Quick Actions */}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="text-lg font-bold text-gray-900">
                  Quick Actions
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Frequently used teaching actions.
                </p>

                <div className="mt-6 space-y-3">

                  <button
                    onClick={() =>
                      router.push("/lecturer/materials")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-purple-200 hover:bg-purple-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
                      <FaUpload />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Upload Material
                      </span>

                      <span className="block text-xs text-gray-400">
                        Upload lecture materials
                      </span>
                    </span>

                  </button>

                  <button
                    onClick={() =>
                      router.push("/lecturer/assignments")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <FaClipboardList />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Manage Assignments
                      </span>

                      <span className="block text-xs text-gray-400">
                        Create and grade assignments
                      </span>
                    </span>

                  </button>

                  <button
                    onClick={() =>
                      router.push("/lecturer/attendance")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-green-200 hover:bg-green-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                      <FaCalendarAlt />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Mark Attendance
                      </span>

                      <span className="block text-xs text-gray-400">
                        Record student attendance
                      </span>
                    </span>

                  </button>

                </div>

              </div>

            </div>

            {/* Upcoming Activities */}

            <div className="mt-7 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-lg font-bold text-gray-900">
                    Upcoming Activities
                  </h3>

                  <p className="mt-1 text-sm text-gray-400">
                    Your upcoming academic activities.
                  </p>

                </div>

                <FaCalendarAlt className="text-xl text-purple-600" />

              </div>

              <div className="mt-6 rounded-xl border border-dashed border-gray-200 p-8 text-center">

                <FaCalendarAlt className="mx-auto text-3xl text-purple-300" />

                <p className="mt-3 text-sm font-medium text-gray-600">
                  No upcoming activities
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Classes, examinations and deadlines will appear here.
                </p>

              </div>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}