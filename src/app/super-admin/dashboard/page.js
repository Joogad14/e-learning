"use client";

import { useEffect, useState } from "react";
import { auth } from "@/firebase/firebase";
import { useRouter } from "next/navigation";

export default function SuperAdminDashboard() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [stats, setStats] = useState({
  totalInstitutions: 0,
  totalSchoolAdmins: 0,
  totalLecturers: 0,
  totalStudents: 0,
  totalRevenue: 0,
  monthlyRevenue: 0,
  pendingPayments: 0,
  totalCourses: 0,
});

const [statsLoading, setStatsLoading] = useState(true);
  const router = useRouter();

  const [tokenLoading, setTokenLoading] = useState(false);
  const [tokenMessage, setTokenMessage] = useState("");

  const [superAdmin, setSuperAdmin] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const getSuperAdminProfile = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        router.replace("/super-admin/login");
        return;
      }

      const token = await user.getIdToken();

      const response = await fetch("/api/super-admin/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to load Super Admin profile."
        );
      }

      setSuperAdmin(result.data);
    } catch (error) {
      console.error("Super Admin profile error:", error);
    } finally {
      setProfileLoading(false);
    }
  };

  const getDashboardStats = async (user) => {
  try {
    setStatsLoading(true);

    const idToken = await user.getIdToken();

    const response = await fetch("/api/super-admin/stats", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Failed to fetch dashboard statistics:", result.message);
      return;
    }

    setStats(result.data);
  } catch (error) {
    console.error("Dashboard statistics error:", error);
  } finally {
    setStatsLoading(false);
  }
};

 useEffect(() => {
  const loadProfile = async () => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        router.replace("/super-admin/login");
        return;
      }

      await getSuperAdminProfile();
      await getDashboardStats(user);
    });

      return () => unsubscribe();
    };

    loadProfile();
  }, []);

  const getFirebaseToken = async () => {
    try {
      setTokenLoading(true);
      setTokenMessage("");

      const user = auth.currentUser;

      if (!user) {
        setTokenMessage("No Super Admin is currently logged in.");
        return;
      }

      const token = await user.getIdToken(true);

      await navigator.clipboard.writeText(token);

      console.log("SUPER ADMIN FIREBASE ID TOKEN:");
      console.log(token);

      setTokenMessage(
        "Firebase ID token copied to your clipboard."
      );
    } catch (error) {
      console.error("Token error:", error);
      setTokenMessage("Failed to get Firebase ID token.");
    } finally {
      setTokenLoading(false);
    }
  };

  const logout = async () => {
    await auth.signOut();
    router.replace("/super-admin/login");
  };

  const navigation = [
    {
      name: "Dashboard",
      icon: "▣",
      active: true,
      path: "/super-admin/dashboard",
    },
    {
      name: "Institutions",
      icon: "▥",
      path: "/super-admin/institutions",
    },
    {
      name: "School Admins",
      icon: "♙",
      path: "/super-admin/school-admins",
    },
    {
      name: "Lecturers",
      icon: "♧",
      path: "/super-admin/lecturers",
    },
    {
      name: "Students",
      icon: "♙",
      path: "/super-admin/students",
    },
    {
      name: "Courses",
      icon: "▤",
      path: "/super-admin/courses",
    },
    {
      name: "Examinations",
      icon: "☑",
      path: "/super-admin/examinations",
    },
    {
      name: "Session",
      icon: "◷",
      path: "/super-admin/session",
    },
    {
      name: "Reports & Analytics",
      icon: "▥",
      path: "/super-admin/reports",
    },
    {
      name: "Communications",
      icon: "✉",
      path: "/super-admin/communications",
    },
    {
      name: "Audit Logs",
      icon: "▣",
      path: "/super-admin/audit-logs",
    },
    {
      name: "Settings",
      icon: "⚙",
      path: "/super-admin/settings",
    },
  ];

  const displayName = superAdmin?.fullName || "Super Admin";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#f7f7fb] text-gray-900">

      <div className="flex min-h-screen">

        {/* ================= SIDEBAR ================= */}
        <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] shrink-0 flex-col overflow-y-auto bg-[#24145f] text-white transition-transform duration-300 lg:static lg:z-auto lg:flex lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        >
          {/* LOGO */}
          <div className="flex h-[88px] items-center border-b border-white/10 px-6">

            {/* JMEdusphere Logo */}
            <div className="mr-3 flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
              <img
                src="/logo/iconlogo.jpeg"
                alt="JMEdusphere"
                className="h-full w-full object-contain p-1"
              />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">
                JME<span className="font-extrabold">dusphere</span>
              </h1>

              <p className="mt-0.5 text-[9px] text-white/60">
                Smart Education, Better Future
              </p>
            </div>

          </div>

          {/* MOBILE CLOSE BUTTON */}
            <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 lg:hidden"
            >
            ✕
            </button>

          {/* NAVIGATION */}
          <nav className="shrink-0 border-b border-white/15 px-4 py-5">

            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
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
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition ${
                    item.active
                      ? "bg-[#5a32ce] text-white shadow-lg"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >

                  <span className="flex w-5 justify-center text-lg">
                    {item.icon}
                  </span>

                  <span className="text-[13px] font-medium">
                    {item.name}
                  </span>

                </button>
              ))}

            </div>

          </nav>

          {/* USER AREA */}
          <div className="shrink-0 bg-[#201257] p-4">

            <button
              onClick={() =>
                router.push("/super-admin/profile")
              }
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-white/10"
            >

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                {profileLoading ? "..." : initials}
              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate text-sm font-semibold">
                  {profileLoading
                    ? "Loading..."
                    : displayName}
                </p>

                <p className="truncate text-[11px] text-white/50">
                  Super Administrator
                </p>

              </div>

              <span className="text-white/50">
                ›
              </span>

            </button>

            <button
              onClick={logout}
              className="mt-2 w-full rounded-lg px-3 py-2 text-left text-xs text-white/50 hover:bg-white/10 hover:text-white"
            >
              Sign out
            </button>

          </div>

        </aside>

        {mobileMenuOpen && (
        <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
        )}

        {/* ================= MAIN AREA ================= */}
        <main className="flex min-w-0 flex-1 flex-col">

          {/* TOP BAR */}
          <header className="flex h-[76px] items-center justify-between border-b border-gray-200 bg-white px-5 lg:px-8">

            <div className="flex items-center gap-4">

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-xl text-gray-700 lg:hidden"
                >
                ☰
                </button>

              {/* SEARCH */}
              <div className="hidden h-10 w-[300px] items-center gap-3 rounded-xl bg-gray-50 px-4 md:flex">

                <span className="text-lg text-gray-400">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search anything..."
                  className="w-full bg-transparent text-sm outline-none"
                />

              </div>

            </div>

            <div className="flex items-center gap-5">

              {/* NOTIFICATIONS */}
              <button
                onClick={() =>
                  router.push("/super-admin/notifications")
                }
                className="relative text-xl text-gray-600 transition hover:text-purple-600"
                title="Notifications"
              >
                ♧

                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  0
                </span>
              </button>

              {/* MESSAGES */}
              <button
                onClick={() =>
                  router.push("/super-admin/communications")
                }
                className="relative text-xl text-gray-600 transition hover:text-purple-600"
                title="Messages"
              >
                ✉

                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  0
                </span>
              </button>

              {/* SESSION */}
              <button
                onClick={() =>
                  router.push("/super-admin/session")
                }
                className="hidden text-sm text-gray-600 transition hover:text-purple-600 md:block"
                title="Academic Session"
              >
                2026/2027 Session
                <span className="ml-2 text-gray-400">
                  ⌄
                </span>
              </button>

            </div>

          </header>

          {/* ================= PAGE CONTENT ================= */}
          <section className="flex-1 overflow-y-auto p-5 lg:p-8">

            {/* WELCOME */}
            <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <div>

                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                  Welcome back, {profileLoading ? "..." : displayName}!
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  Here's what's happening across JMEdusphere today.
                </p>

              </div>

              {/* TEMPORARY TOKEN BUTTON */}
              <div className="flex flex-col items-start gap-2">

                <button
                  onClick={getFirebaseToken}
                  disabled={tokenLoading}
                  className="rounded-xl bg-[#5a32ce] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#4925b5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {tokenLoading
                    ? "Getting Token..."
                    : "Get Firebase Token"}
                </button>

                {tokenMessage && (
                  <p className="text-xs text-green-600">
                    {tokenMessage}
                  </p>
                )}

              </div>

            </div>

            {/* ================= STATISTICS ================= */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <StatCard
                title="Total Institutions"
                value={statsLoading ? "..." : stats.totalInstitutions}
                subtitle={
                stats.totalInstitutions === 0
                    ? "No institutions yet"
                    : `${stats.totalInstitutions} institution${
                        stats.totalInstitutions === 1 ? "" : "s"
                    } registered`
                }
                icon="▥"
                iconBackground="bg-purple-100"
                iconColor="text-purple-600"
              />

              <StatCard
                title="Total School Admins"
                value={statsLoading ? "..." : stats.totalSchoolAdmins}
                subtitle={
                stats.totalSchoolAdmins === 0
                    ? "No School Admins yet"
                    : `${stats.totalSchoolAdmins} School Admin${
                        stats.totalSchoolAdmins === 1 ? "" : "s"
                    } registered`
                }
                icon="♙"
                iconBackground="bg-blue-100"
                iconColor="text-blue-600"
              />

              <StatCard
                title="Total Lecturers"
                value={statsLoading ? "..." : stats.totalLecturers}
                subtitle={
                stats.totalLecturers === 0
                    ? "No lecturers yet"
                    : `${stats.totalLecturers} lecturer${
                        stats.totalLecturers === 1 ? "" : "s"
                    } registered`
                }
                icon="♧"
                iconBackground="bg-green-100"
                iconColor="text-green-600"
              />

              <StatCard
                title="Total Students"
                value={statsLoading ? "..." : stats.totalStudents}
                subtitle={
                stats.totalStudents === 0
                    ? "No students yet"
                    : `${stats.totalStudents} student${
                        stats.totalStudents === 1 ? "" : "s"
                    } registered`
                }
                icon="♙"
                iconBackground="bg-orange-100"
                iconColor="text-orange-600"
              />

              <StatCard
                title="Total Revenue"
                value="₦0"
                subtitle="No revenue yet"
                icon="₦"
                iconBackground="bg-emerald-100"
                iconColor="text-emerald-600"
              />

              <StatCard
                title="This Month's Revenue"
                value="₦0"
                subtitle="No revenue this month"
                icon="₦"
                iconBackground="bg-teal-100"
                iconColor="text-teal-600"
              />

              <StatCard
                title="Pending Payments"
                value="0"
                subtitle="No pending payments"
                icon="₱"
                iconBackground="bg-yellow-100"
                iconColor="text-yellow-600"
              />

              <StatCard
                title="Total Courses"
                value="0"
                subtitle="No courses yet"
                icon="▤"
                iconBackground="bg-pink-100"
                iconColor="text-pink-600"
                />

            </div>

            {/* ================= MIDDLE SECTION ================= */}
            <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">

              {/* PLATFORM OVERVIEW */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">

                  <div>
                    <h2 className="font-semibold text-gray-900">
                      Platform Overview
                    </h2>

                    <p className="mt-1 text-xs text-gray-400">
                      Platform activity will appear here
                    </p>
                  </div>

                  <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs outline-none">
                    <option>This Month</option>
                    <option>Last Month</option>
                    <option>This Year</option>
                  </select>

                </div>

                {/* EMPTY GRAPH */}
                <div className="relative mt-7 h-[230px] overflow-hidden rounded-xl bg-gray-50">

                  <div className="absolute inset-x-0 top-1/4 border-t border-dashed border-gray-200" />
                  <div className="absolute inset-x-0 top-2/4 border-t border-dashed border-gray-200" />
                  <div className="absolute inset-x-0 top-3/4 border-t border-dashed border-gray-200" />

                  <div className="absolute inset-0 flex items-center justify-center">

                    <div className="text-center">

                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-xl text-purple-500">
                        ▥
                      </div>

                      <p className="mt-3 text-sm font-medium text-gray-600">
                        No platform activity yet
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Activity will appear as users, institutions and payments are added.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="mt-3 flex justify-between text-[10px] text-gray-400">
                  <span>Week 1</span>
                  <span>Week 2</span>
                  <span>Week 3</span>
                  <span>Week 4</span>
                </div>

              </div>

              {/* RECENT ACTIVITIES */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">

                  <h2 className="font-semibold">
                    Recent Activities
                  </h2>

                  <button className="text-xs font-medium text-purple-600">
                    View All
                  </button>

                </div>

                <div className="mt-6 space-y-5">

                  <EmptyActivity
                    icon="▥"
                    title="No institutions registered"
                    description="Your first institution will appear here."
                  />

                  <EmptyActivity
                    icon="♙"
                    title="No School Admins created"
                    description="School Admin activity will appear here."
                  />

                  <EmptyActivity
                    icon="♧"
                    title="No lecturers created"
                    description="Lecturer activity will appear here."
                  />

                  <EmptyActivity
                    icon="♙"
                    title="No students registered"
                    description="Student activity will appear here."
                  />

                </div>

              </div>

            </div>

            {/* ================= LOWER SECTION ================= */}
            <div className="mt-5 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">

              {/* INSTITUTION STATUS */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <h2 className="font-semibold">
                  Institutions by Status
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Institution status overview
                </p>

                <div className="mt-7 flex justify-center">

                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[20px] border-gray-100">

                    <div className="text-center">

                      <p className="text-2xl font-bold">
                        0
                      </p>

                      <p className="text-xs text-gray-400">
                        Total
                      </p>

                    </div>

                  </div>

                </div>

                <div className="mt-6 space-y-3">

                  <StatusRow
                    label="Active"
                    value="0"
                  />

                  <StatusRow
                    label="Inactive"
                    value="0"
                  />

                </div>

              </div>

              {/* USER OVERVIEW */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <h2 className="font-semibold">
                  User Overview
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Current platform users
                </p>

                <div className="mt-6 space-y-5">

                  <UserOverview
                    label="School Admins"
                    value="0"
                  />

                  <UserOverview
                    label="Lecturers"
                    value="0"
                  />

                  <UserOverview
                    label="Students"
                    value="0"
                  />

                </div>

                <div className="mt-7 rounded-xl bg-purple-50 p-4">

                  <p className="text-xs text-purple-600">
                    Platform users
                  </p>

                  <p className="mt-1 text-2xl font-bold text-purple-800">
                    0
                  </p>

                </div>

              </div>

              {/* REVENUE OVERVIEW */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <h2 className="font-semibold">
                  Revenue Overview
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Financial activity across JMEdusphere
                </p>

                <div className="mt-6 rounded-xl bg-emerald-50 p-5">

                  <p className="text-xs text-emerald-600">
                    Total Revenue
                  </p>

                  <p className="mt-1 text-2xl font-bold text-emerald-800">
                    ₦0
                  </p>

                </div>

                <div className="mt-3 rounded-xl bg-gray-50 p-4">

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-gray-500">
                      This Month
                    </span>

                    <span className="text-sm font-semibold text-gray-700">
                      ₦0
                    </span>

                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">

                    <div
                      className="h-full w-0 rounded-full bg-emerald-400"
                    />

                  </div>

                </div>

                <div className="mt-3 rounded-xl bg-yellow-50 p-4">

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-yellow-700">
                      Pending Payments
                    </span>

                    <span className="text-sm font-semibold text-yellow-800">
                      0
                    </span>

                  </div>

                </div>

              </div>

              {/* QUICK ACCESS */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2 xl:col-span-3">

                <h2 className="font-semibold">
                  Quick Access
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Common Super Admin actions
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

                  <QuickAction
                    icon="▥"
                    label="Institutions"
                    onClick={() =>
                      router.push("/super-admin/institutions")
                    }
                  />

                  <QuickAction
                    icon="♙"
                    label="School Admins"
                    onClick={() =>
                      router.push("/super-admin/school-admins")
                    }
                  />

                  <QuickAction
                    icon="♧"
                    label="Lecturers"
                    onClick={() =>
                      router.push("/super-admin/lecturers")
                    }
                  />

                  <QuickAction
                    icon="♙"
                    label="Students"
                    onClick={() =>
                      router.push("/super-admin/students")
                    }
                  />

                  <QuickAction
                    icon="◷"
                    label="Session"
                    onClick={() =>
                      router.push("/super-admin/session")
                    }
                  />

                  <QuickAction
                    icon="▣"
                    label="Reports"
                    onClick={() =>
                      router.push("/super-admin/reports")
                    }
                  />

                </div>

              </div>

            </div>

            {/* FOOTER */}
            <div className="mt-8 flex flex-col justify-between gap-2 border-t border-gray-200 pt-5 text-xs text-gray-400 sm:flex-row">

              <span>
                © 2026 JMEdusphere. All rights reserved.
              </span>

              <span>
                Super Admin Portal · Version 1.0.0
              </span>

            </div>

          </section>

        </main>

      </div>

    </div>
  );
}


/* ============================================================
   STAT CARD
============================================================ */

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBackground,
  iconColor,
}) {
  const chartPoints =
    "0,48 18,41 36,44 54,35 72,38 90,25 108,43 126,34 144,46 162,52 180,45 198,37 216,43 234,31 252,36 270,22";

  const points = chartPoints.split(" ");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            {value}
          </h2>

          <p className="mt-2 text-xs text-gray-400">
            {subtitle}
          </p>

        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBackground} ${iconColor} text-xl`}
        >
          {icon}
        </div>

      </div>

      {/* Sparkline */}
      <div className={`mt-5 h-10 w-full ${iconColor}`}>
        <svg
          viewBox="0 0 270 60"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Line */}
          <polyline
            points={chartPoints}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((point, index) => {
            const [x, y] = point.split(",");

            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="2.2"
                fill="currentColor"
              />
            );
          })}
        </svg>
      </div>

    </div>
  );
}


/* ============================================================
   ACTIVITY
============================================================ */

function EmptyActivity({
  icon,
  title,
  description,
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
        {icon}
      </div>

      <div className="min-w-0">

        <p className="truncate text-sm font-medium text-gray-700">
          {title}
        </p>

        <p className="mt-0.5 truncate text-[11px] text-gray-400">
          {description}
        </p>

      </div>

    </div>
  );
}


/* ============================================================
   STATUS ROW
============================================================ */

function StatusRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-2">

        <span className="h-2.5 w-2.5 rounded-full bg-purple-400" />

        <span className="text-sm text-gray-600">
          {label}
        </span>

      </div>

      <span className="text-sm font-medium text-gray-700">
        {value}
      </span>

    </div>
  );
}


/* ============================================================
   USER OVERVIEW
============================================================ */

function UserOverview({ label, value }) {
  return (
    <div>

      <div className="mb-2 flex items-center justify-between">

        <span className="text-sm text-gray-600">
          {label}
        </span>

        <span className="text-sm font-semibold">
          {value}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-gray-100">

        <div
          className="h-full rounded-full bg-purple-400"
          style={{ width: "0%" }}
        />

      </div>

    </div>
  );
}


/* ============================================================
   QUICK ACTION
============================================================ */

function QuickAction({
  icon,
  label,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="flex min-h-[82px] flex-col items-center justify-center rounded-xl border border-gray-200 p-3 text-center transition hover:border-purple-300 hover:bg-purple-50"
    >

      <span className="text-xl text-purple-600">
        {icon}
      </span>

      <span className="mt-2 text-[11px] font-medium text-gray-700">
        {label}
      </span>

    </button>
  );
}