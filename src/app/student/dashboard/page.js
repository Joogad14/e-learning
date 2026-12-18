"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";
import { toast } from "react-toastify";

import {
  FaChartPie,
  FaBook,
  FaBookOpen,
  FaClipboardList,
  FaFileAlt,
  FaGraduationCap,
  FaCalendarCheck,
  FaCreditCard,
  FaBullhorn,
  FaComments,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function StudentDashboard() {
  const router = useRouter();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/student/login");
        return;
      }

      try {
        const idToken = await user.getIdToken();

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
            result.message ||
              "You are not authorized to access the Student portal."
          );

          router.push("/student/login");
          return;
        }

        setStudent(result.data);
      } catch (error) {
        console.error("Student dashboard authentication error:", error);

        await signOut(auth);

        toast.error("Authentication verification failed.");
        router.push("/student/login");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);

      toast.success("Logged out successfully.");

      router.push("/student/login");
    } catch (error) {
      console.error("Logout error:", error);

      toast.error("Failed to logout.");
    }
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: FaChartPie,
      color: "text-purple-400",
    },
    {
      name: "My Courses",
      icon: FaBook,
      color: "text-blue-400",
    },
    {
      name: "Lecture Materials",
      icon: FaBookOpen,
      color: "text-green-400",
    },
    {
      name: "Assignments",
      icon: FaClipboardList,
      color: "text-yellow-400",
    },
    {
      name: "Examinations",
      icon: FaFileAlt,
      color: "text-orange-400",
    },
    {
      name: "Results & Grades",
      icon: FaGraduationCap,
      color: "text-pink-400",
    },
    {
      name: "Attendance",
      icon: FaCalendarCheck,
      color: "text-cyan-400",
    },
    {
      name: "Fees & Payments",
      icon: FaCreditCard,
      color: "text-emerald-400",
    },
    {
      name: "Announcements",
      icon: FaBullhorn,
      color: "text-red-400",
    },
    {
      name: "Messages",
      icon: FaComments,
      color: "text-indigo-400",
    },
    {
      name: "Profile & Settings",
      icon: FaCog,
      color: "text-gray-300",
    },
  ];

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName);
    setMobileMenuOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f6fb]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-700 rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600 font-medium">
            Loading Student Dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!student) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside className="w-72 h-screen bg-[#24145f] text-white fixed left-0 top-0 hidden lg:flex flex-col z-30">
        {/* LOGO */}
        <div className="px-6 py-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center">
              <span className="text-[#24145f] font-extrabold text-lg">
                JM
              </span>
            </div>

            <div>
              <h1 className="text-lg font-bold">
                JMEdusphere
              </h1>

              <p className="text-xs text-purple-200">
                Student Portal
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 px-4 py-6 overflow-y-auto">
          <p className="text-[11px] uppercase tracking-wider text-purple-300 px-3 mb-3">
            Main Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  activeMenu === item.name
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-purple-100 hover:bg-white/10"
                }`}
              >
                <item.icon
                  className={`text-lg ${item.color}`}
                />

                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* USER AREA */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-3">
            <div className="w-10 h-10 rounded-full bg-purple-200 text-[#24145f] flex items-center justify-center font-bold">
              {student.fullName?.charAt(0)?.toUpperCase() ||
                "S"}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">
                {student.fullName}
              </p>

              <p className="text-xs text-purple-300 truncate">
                {student.jmesId || "Student"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-2 px-4 py-3 rounded-xl text-sm text-purple-100 hover:bg-red-500/20 hover:text-white transition text-left flex items-center gap-3"
          >
            <FaSignOutAlt className="text-red-400" />

            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 h-screen w-72 bg-[#24145f] text-white z-50 flex flex-col lg:hidden transform transition-transform duration-300 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* MOBILE LOGO */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
              <span className="text-[#24145f] font-extrabold">
                JM
              </span>
            </div>

            <div>
              <h1 className="font-bold">
                JMEdusphere
              </h1>

              <p className="text-xs text-purple-200">
                Student Portal
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div className="flex-1 px-4 py-6 overflow-y-auto">
          <p className="text-[11px] uppercase tracking-wider text-purple-300 px-3 mb-3">
            Main Menu
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                  activeMenu === item.name
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-purple-100 hover:bg-white/10"
                }`}
              >
                <item.icon
                  className={`text-lg ${item.color}`}
                />

                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* MOBILE USER AREA */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-3">
            <div className="w-10 h-10 rounded-full bg-purple-200 text-[#24145f] flex items-center justify-center font-bold">
              {student.fullName?.charAt(0)?.toUpperCase() ||
                "S"}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">
                {student.fullName}
              </p>

              <p className="text-xs text-purple-300 truncate">
                {student.jmesId || "Student"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-2 px-4 py-3 rounded-xl text-sm text-purple-100 hover:bg-red-500/20 hover:text-white transition text-left flex items-center gap-3"
          >
            <FaSignOutAlt className="text-red-400" />

            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="lg:ml-72 min-w-0">
        {/* TOP BAR */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
            >
              <FaBars className="text-[#24145f]" />
            </button>

            <div>
              <p className="text-xs sm:text-sm text-gray-500">
                Student Portal
              </p>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {activeMenu}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* NOTIFICATIONS */}
            <button className="relative w-10 h-10 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center">
              <FaBell className="text-gray-600" />

              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* STUDENT */}
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {student.fullName}
                </p>

                <p className="text-xs text-gray-500">
                  {student.email}
                </p>
              </div>

              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold">
                {student.fullName?.charAt(0)?.toUpperCase() ||
                  "S"}
              </div>
            </div>

            {/* MOBILE AVATAR */}
            <div className="sm:hidden w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center font-bold">
              {student.fullName?.charAt(0)?.toUpperCase() ||
                "S"}
            </div>
          </div>
        </header>

        {/* PAGE */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* WELCOME */}
          <section className="bg-gradient-to-r from-[#6D28D9] to-[#4338CA] rounded-2xl p-5 sm:p-6 lg:p-8 text-white shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <p className="text-purple-200 text-sm mb-2">
                  Welcome back
                </p>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                  {student.fullName}
                </h1>

                <p className="mt-2 text-sm sm:text-base text-purple-100 max-w-xl">
                  Stay on top of your courses, assignments,
                  examinations and academic progress.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 min-w-[200px]">
                <p className="text-xs text-purple-200">
                  Student ID
                </p>

                <p className="text-lg font-bold mt-1">
                  {student.jmesId || "Not assigned"}
                </p>
              </div>
            </div>
          </section>

          {/* STUDENT INFORMATION */}
          <section className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Student Information
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Your academic information
                </p>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 capitalize">
                {student.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <p className="text-xs text-gray-500">
                  Institution
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {student.institution || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Faculty
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {student.faculty || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Department
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {student.department || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Level
                </p>

                <p className="font-semibold text-gray-900 mt-1">
                  {student.level || "Not provided"}
                </p>
              </div>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
            {/* COURSES */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FaBook className="text-purple-600 text-lg" />
                </div>

                <span className="text-xs text-gray-400">
                  Academic
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-5">
                My Courses
              </p>

              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                0
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Courses enrolled
              </p>
            </div>

            {/* ASSIGNMENTS */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FaClipboardList className="text-blue-600 text-lg" />
                </div>

                <span className="text-xs text-gray-400">
                  Pending
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Assignments
              </p>

              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                0
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Pending assignments
              </p>
            </div>

            {/* ATTENDANCE */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center">
                  <FaCalendarCheck className="text-orange-600 text-lg" />
                </div>

                <span className="text-xs text-gray-400">
                  Attendance
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Attendance
              </p>

              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                0%
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Overall attendance
              </p>
            </div>

            {/* CGPA */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-green-100 flex items-center justify-center">
                  <FaGraduationCap className="text-green-600 text-lg" />
                </div>

                <span className="text-xs text-gray-400">
                  Results
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-5">
                Current CGPA
              </p>

              <h3 className="text-3xl font-bold text-gray-900 mt-1">
                0.00
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                Academic performance
              </p>
            </div>
          </section>

          {/* LOWER SECTION */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
            {/* COURSES */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    My Courses
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Your currently enrolled courses
                  </p>
                </div>

                <button className="text-sm font-semibold text-purple-700 hover:text-purple-900">
                  View All
                </button>
              </div>

              <div className="mt-6 border border-dashed border-gray-300 rounded-xl py-10 text-center">
                <FaBook className="text-purple-500 text-4xl mx-auto" />

                <p className="font-semibold text-gray-700 mt-3">
                  No courses available
                </p>

                <p className="text-sm text-gray-400 mt-1">
                  Your courses will appear here.
                </p>
              </div>
            </div>

            {/* UPCOMING */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Upcoming Activities
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Important academic activities
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                    <FaFileAlt className="text-purple-600" />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      No upcoming examinations
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Examination schedules will appear here.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                  <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <FaClipboardList className="text-blue-600" />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">
                      No pending assignments
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Assignment deadlines will appear here.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Quick Actions
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Quickly access important student services.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaBook className="text-purple-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Courses
                </p>
              </button>

              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaBookOpen className="text-blue-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Materials
                </p>
              </button>

              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaClipboardList className="text-green-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Assignments
                </p>
              </button>

              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaGraduationCap className="text-pink-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Results
                </p>
              </button>

              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaCreditCard className="text-emerald-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Payments
                </p>
              </button>

              <button className="p-4 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition text-left">
                <FaComments className="text-indigo-600 text-2xl" />

                <p className="text-sm font-semibold mt-3">
                  Messages
                </p>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}