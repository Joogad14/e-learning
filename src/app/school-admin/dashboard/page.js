"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  FaBars,
  FaBell,
  FaBook,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaChartBar,
  FaClipboardList,
  FaCog,
  FaEnvelope,
  FaFileAlt,
  FaHome,
  FaMoneyBillWave,
  FaSearch,
  FaSignOutAlt,
  FaTimes,
  FaUserGraduate,
  FaUsers,
} from "react-icons/fa";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";

export default function SchoolAdminDashboard() {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
  totalStudents: 0,
  totalLecturers: 0,
  totalCourses: 0,
  totalRevenue: 0,
});

const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/school-admin/login");
        return;
      }

      try {
        const idToken = await user.getIdToken();
        console.log("SCHOOL ADMIN TOKEN:", idToken);

        const response = await fetch("/api/school-admin/verify", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          await signOut(auth);
          router.replace("/school-admin/login");
          return;
        }

        setAdmin(result.data);
        const statsResponse = await fetch("/api/school-admin/stats", {
  method: "GET",
  headers: {
    Authorization: `Bearer ${idToken}`,
  },
});

const statsResult = await statsResponse.json();

if (statsResponse.ok) {
  setStats(statsResult.data);
}
      } catch (error) {
        console.error("School Admin dashboard authentication error:", error);

        await signOut(auth);
        router.replace("/school-admin/login");
      } finally {
        setLoading(false);
        setStatsLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/school-admin/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navigation = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/school-admin/dashboard",
      active: true,
    },
    {
      name: "Students",
      icon: <FaUserGraduate />,
      path: "/school-admin/students",
    },
    {
      name: "Lecturers",
      icon: <FaChalkboardTeacher />,
      path: "/school-admin/lecturers",
    },
    {
      name: "Courses",
      icon: <FaBook />,
      path: "/school-admin/courses",
    },
    {
      name: "Examinations",
      icon: <FaClipboardList />,
      path: "/school-admin/examinations",
    },
    {
      name: "Results",
      icon: <FaFileAlt />,
      path: "/school-admin/results",
    },
    {
      name: "Attendance",
      icon: <FaCalendarAlt />,
      path: "/school-admin/attendance",
    },
    {
      name: "Fees & Payments",
      icon: <FaMoneyBillWave />,
      path: "/school-admin/payments",
    },
    {
      name: "Communications",
      icon: <FaEnvelope />,
      path: "/school-admin/communications",
    },
    {
      name: "Reports & Analytics",
      icon: <FaChartBar />,
      path: "/school-admin/reports",
    },
    {
      name: "Settings",
      icon: <FaCog />,
      path: "/school-admin/settings",
    },
  ];

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f4f6fb]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-700"></div>

          <p className="mt-4 text-sm text-gray-500">
            Loading School Admin Dashboard...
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

          

            {/* Institution */}
<div className="relative shrink-0 border-b border-white/10 px-5 py-6">
  <button
    onClick={() => setMobileMenuOpen(false)}
    className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 lg:hidden"
  >
    <FaTimes />
  </button>

  {/* Institution Logo + Name */}
  <div className="flex items-center gap-4">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
  <img
    src="/images/institutions/ui.jpg"
    alt="University of Ibadan Logo"
    className="h-full w-full object-contain p-1"
  />
</div>

    <div className="min-w-0">
      <h2 className="text-base font-bold leading-6 text-white">
        {admin?.institution || "Institution"}
      </h2>

      <p className="mt-1 text-sm font-medium text-purple-200">
        {admin?.institutionCode || ""}
      </p>
    </div>
  </div>

  {/* P.O. Box + Address */}
  <div className="mt-5">
    <p className="text-sm font-medium leading-6 text-purple-100">
      P.O. Box {admin?.poBox || "22133"}
      <br />
      {admin?.address || "Ibadan, Oyo State"}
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

          {/* Admin Profile */}

          <div className="shrink-0 bg-[#201257] p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#24145f]">
                {admin?.fullName
                  ? admin.fullName.charAt(0).toUpperCase()
                  : "A"}
              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate text-sm font-semibold text-white">
                  {admin?.fullName || "School Administrator"}
                </p>

                <p className="truncate text-xs text-purple-200">
                  School Administrator
                </p>

              </div>

            </div>

            <div className="mt-3">

              <p className="text-[11px] text-purple-300">
                {admin?.schoolAdminId || ""}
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
                  Institution Management Portal
                </p>

              </div>

            </div>

            <div className="flex items-center gap-3">

              {/* Search */}

              <div className="hidden items-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 md:flex">

                <FaSearch className="text-sm text-gray-400" />

                <input
                  type="text"
                  placeholder="Search..."
                  className="ml-2 w-36 bg-transparent text-sm outline-none placeholder:text-gray-400"
                />

              </div>

              {/* Notification */}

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
                  School Admin Portal
                </p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900 lg:text-3xl">
                  Welcome back,{" "}
                  {admin?.fullName?.split(" ")[0] || "Admin"}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Manage your institution and monitor academic activities.
                </p>

              </div>

              <button className="w-fit rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#4338CA] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]">
                Download Report
              </button>

            </div>

            {/* Institution Information */}

            <div className="mt-7 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
                    Institution
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    {admin?.institution || "University of Ibadan"}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    P.O. Box 22133, Ibadan, Oyo State, Nigeria
                  </p>

                </div>

                <div className="rounded-xl bg-purple-50 px-4 py-3">

                  <p className="text-xs text-gray-400">
                    Institution Code
                  </p>

                  <p className="mt-1 text-lg font-bold text-purple-700">
                    {admin?.institutionCode || "UI"}
                  </p>

                </div>

              </div>

            </div>

            {/* Statistics */}

            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {/* Students */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Total Students
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      {statsLoading ? "..." : stats.totalStudents}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Registered students
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-700">
                    <FaUserGraduate />
                  </div>

                </div>

              </div>

              {/* Lecturers */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Total Lecturers
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      {statsLoading ? "..." : stats.totalLecturers}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Active lecturers
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    <FaChalkboardTeacher />
                  </div>

                </div>

              </div>

              {/* Courses */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Total Courses
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      {statsLoading ? "..." : stats.totalCourses}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Available courses
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600">
                    <FaBook />
                  </div>

                </div>

              </div>

              {/* Revenue */}

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Total Revenue
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-gray-900">
                      ₦{statsLoading ? "..." : stats.totalRevenue}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Payment revenue
                    </p>

                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                    <FaMoneyBillWave />
                  </div>

                </div>

              </div>

            </div>

            {/* Lower Dashboard */}

            <div className="mt-7 grid gap-6 xl:grid-cols-3">

              {/* Academic Overview */}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-lg font-bold text-gray-900">
                      Academic Overview
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      Overview of your institution's academic activities.
                    </p>

                  </div>

                  <FaChartBar className="text-xl text-purple-600" />

                </div>

                <div className="mt-8 flex h-56 items-end justify-between gap-3">

                  {[25, 45, 35, 60, 48, 70, 55, 78, 62, 85, 68, 92].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex h-full flex-1 items-end"
                      >
                        <div
                          style={{ height: `${height}%` }}
                          className="w-full rounded-t-lg bg-purple-200"
                        ></div>
                      </div>
                    )
                  )}

                </div>

                <div className="mt-3 flex justify-between text-xs text-gray-400">
                  <span>Jan</span>
                  <span>Mar</span>
                  <span>May</span>
                  <span>Jul</span>
                  <span>Sep</span>
                  <span>Nov</span>
                </div>

              </div>

              {/* Quick Actions */}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <h3 className="text-lg font-bold text-gray-900">
                  Quick Actions
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Frequently used actions.
                </p>

                <div className="mt-6 space-y-3">

                  <button
                    onClick={() =>
                      router.push("/school-admin/lecturers")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-purple-200 hover:bg-purple-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
                      <FaChalkboardTeacher />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Manage Lecturers
                      </span>

                      <span className="block text-xs text-gray-400">
                        Add and manage lecturers
                      </span>
                    </span>

                  </button>

                  <button
                    onClick={() =>
                      router.push("/school-admin/students")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-purple-200 hover:bg-purple-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <FaUsers />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Manage Students
                      </span>

                      <span className="block text-xs text-gray-400">
                        View and manage students
                      </span>
                    </span>

                  </button>

                  <button
                    onClick={() =>
                      router.push("/school-admin/courses")
                    }
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left transition hover:border-purple-200 hover:bg-purple-50"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                      <FaBook />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-gray-800">
                        Manage Courses
                      </span>

                      <span className="block text-xs text-gray-400">
                        Manage academic courses
                      </span>
                    </span>

                  </button>

                </div>

              </div>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}