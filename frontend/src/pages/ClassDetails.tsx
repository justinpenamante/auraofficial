
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  Users,
  FolderOpen,
  ClipboardList,
  TrendingUp,
  Copy,
  Check,
  CalendarDays,
  FileText,
  Search,
  UserRound,
  BookOpen,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const tabs = [
  "Overview",
  "Students",
  "Materials",
  "Assessments",
  "Attendance",
  "Gradebook",
] as const;

type Tab = (typeof tabs)[number];

const performance = [
  { name: "Quiz 1", score: 85 },
  { name: "Quiz 2", score: 90 },
  { name: "Activity 1", score: 87 },
  { name: "Quiz 3", score: 90 },
];

const students = Array.from({ length: 30 }, (_, index) => ({
  id: `2026-${String(index + 1).padStart(4, "0")}`,
  name: `Student ${String(index + 1).padStart(2, "0")}`,
  email: `student${index + 1}@example.com`,
  status: "Active",
  attendance: 90 + (index % 11),
  grade: 80 + (index % 16),
}));

const materials = [
  { name: "Introduction to Databases", type: "PDF", date: "Nov 20, 2026" },
  { name: "SQL Fundamentals", type: "Presentation", date: "Nov 24, 2026" },
  { name: "Database Normalization", type: "Handout", date: "Nov 28, 2026" },
  { name: "Entity Relationship Diagram", type: "PDF", date: "Nov 29, 2026" },
];

const assessments = [
  { name: "Database Quiz 1", type: "Quiz", status: "Completed" },
  { name: "SQL Activity", type: "Activity", status: "Published" },
  { name: "Database Quiz 2", type: "Quiz", status: "Published" },
  { name: "Midterm Examination", type: "Exam", status: "Draft" },
];

const activities = [
  { title: "SQL Fundamentals uploaded", date: "Today" },
  { title: "Quiz 2 published", date: "Yesterday" },
  { title: "Attendance recorded", date: "Nov 28, 2026" },
];

const deadlines = [
  { day: "01", title: "SQL Activity", type: "Activity" },
  { day: "03", title: "Database Quiz", type: "Quiz" },
  { day: "05", title: "Midterm Examination", type: "Exam" },
];

const panel =
  "rounded-xl border bg-card p-6 shadow-sm";

export default function ClassDetails() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.id.includes(search)
  );

  const stats = [
    { title: "Total Students", value: "30", icon: Users },
    { title: "Learning Materials", value: "4", icon: FolderOpen },
    { title: "Assessments", value: "4", icon: ClipboardList },
    { title: "Class Average", value: "88%", icon: TrendingUp },
  ];

  async function copyJoinCode() {
    try {
      await navigator.clipboard.writeText("DBM-B32");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.alert("Unable to copy. Join code: DBM-B32");
    }
  }

  return (
    <div className="space-y-6">

      {/* Back Navigation */}
      <Link
        to="/classes"
        className="inline-flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Classes
      </Link>

      {/* Class Banner */}
      <section className="overflow-hidden rounded-2xl bg-linear-to-r from-violet-700 to-violet-500 p-8 text-white shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <div className="mb-4 inline-flex rounded-lg bg-white/15 px-3 py-1.5 text-sm">
              CS102 · Section B
            </div>

            <h1 className="text-3xl font-bold">
              Database Management
            </h1>

            <p className="mt-2 text-violet-100">
              Academic Year 2026–2027
            </p>
          </div>

          <div className="hidden rounded-2xl bg-white/15 p-5 sm:block">
            <BookOpen className="h-10 w-10" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5" />
            <span className="font-medium">
              30 Enrolled Students
            </span>

            <span className="rounded-full bg-white/20 px-3 py-1 text-xs">
              Active
            </span>
          </div>

          <button
            onClick={copyJoinCode}
            className="flex items-center gap-3 rounded-lg bg-white/15 px-4 py-2.5 transition hover:bg-white/25"
          >
            <span className="text-sm">Join Code:</span>

            <span className="font-bold tracking-wider">
              DBM-B32
            </span>

            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="overflow-x-auto rounded-xl border bg-card px-4 shadow-sm">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setSearch("");
              }}
              className={`border-b-2 px-2 py-4 text-sm font-medium transition ${
                activeTab === tab
                  ? "border-violet-600 text-violet-600"
                  : "border-transparent text-muted-foreground hover:text-violet-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "Overview" && (
        <div className="space-y-6">

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.title} className={panel}>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {stat.title}
                  </p>

                  <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>

                <h2 className="mt-4 text-3xl font-bold">
                  {stat.value}
                </h2>
              </div>
            ))}
          </div>

          {/* Performance Chart */}
          <section className={panel}>
            <h2 className="text-lg font-semibold">
              Class Performance
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Average student scores per assessment.
            </p>

            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performance}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    fontSize={12}
                  />

                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    axisLine={false}
                    tickLine={false}
                    fontSize={12}
                  />

                  <Tooltip
                    formatter={(value) => `${value}%`}
                    cursor={{ fill: "#f5f3ff" }}
                  />

                  <Bar
                    dataKey="score"
                    name="Average Score"
                    fill="#8b5cf6"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={65}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

            {/* Recent Activities */}
            <section className={panel}>
              <h2 className="text-lg font-semibold">
                Recent Activities
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Latest updates in this class.
              </p>

              <div className="mt-5 divide-y">
                {activities.map((activity) => (
                  <div
                    key={activity.title}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="rounded-lg bg-violet-100 p-3 text-violet-600">
                      <FileText className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {activity.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Deadlines */}
            <section className={panel}>
              <h2 className="text-lg font-semibold">
                Upcoming Deadlines
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Scheduled class activities and assessments.
              </p>

              <div className="mt-5 divide-y">
                {deadlines.map((deadline) => (
                  <div
                    key={deadline.title}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                      <span className="text-xs font-medium">
                        DEC
                      </span>
                      <span className="text-xl font-bold">
                        {deadline.day}
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-medium">
                        {deadline.title}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {deadline.type}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      )}

      {/* Students Tab */}
      {activeTab === "Students" && (
        <section className={panel}>
          <h2 className="text-lg font-semibold">
            Student Roster
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View students enrolled in this class.
          </p>

          <div className="relative my-6">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search students..."
              className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Email Address</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-violet-100 p-2 text-violet-600">
                          <UserRound className="h-4 w-4" />
                        </div>
                        <span className="font-medium">
                          {student.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">{student.id}</td>
                    <td className="p-4">{student.email}</td>

                    <td className="p-4">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-muted-foreground">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Materials Tab */}
      {activeTab === "Materials" && (
        <section className={panel}>
          <h2 className="text-lg font-semibold">
            Learning Materials
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Teaching resources available in this class.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {materials.map((material) => (
              <div
                key={material.name}
                className="flex items-center gap-4 rounded-xl border p-5"
              >
                <div className="rounded-xl bg-violet-100 p-4 text-violet-600">
                  <FolderOpen className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {material.name}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {material.type} · {material.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Assessments Tab */}
      {activeTab === "Assessments" && (
        <section className={panel}>
          <h2 className="text-lg font-semibold">
            Class Assessments
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Quizzes, activities, and examinations.
          </p>

          <div className="mt-6 divide-y">
            {assessments.map((assessment) => (
              <div
                key={assessment.name}
                className="flex items-center justify-between gap-4 py-5"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                    <ClipboardList className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-medium">
                      {assessment.name}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {assessment.type}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    assessment.status === "Draft"
                      ? "bg-gray-100 text-gray-600"
                      : assessment.status === "Completed"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-violet-100 text-violet-700"
                  }`}
                >
                  {assessment.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Attendance Tab */}
      {activeTab === "Attendance" && (
        <section className={panel}>
          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-violet-600" />

            <h2 className="text-lg font-semibold">
              Attendance Overview
            </h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Sample attendance records for enrolled students.
          </p>

          <div className="mt-6 divide-y">
            {students.map((student) => (
              <div
                key={student.id}
                className="flex items-center gap-4 py-4"
              >
                <span className="w-28 text-sm font-medium">
                  {student.name}
                </span>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-violet-500"
                    style={{ width: `${student.attendance}%` }}
                  />
                </div>

                <span className="w-12 text-right text-sm font-medium">
                  {student.attendance}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gradebook Tab */}
      {activeTab === "Gradebook" && (
        <section className={panel}>
          <h2 className="text-lg font-semibold">
            Class Gradebook
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Preview of student academic performance.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Student ID</th>
                  <th className="p-4">Average Grade</th>
                  <th className="p-4">Remarks</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {students.map((student) => (
                  <tr key={student.id}>
                    <td className="p-4 font-medium">
                      {student.name}
                    </td>

                    <td className="p-4">{student.id}</td>

                    <td className="p-4 font-semibold text-violet-600">
                      {student.grade}%
                    </td>

                    <td className="p-4">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
                        Passed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <footer className="pb-2 text-center text-xs text-muted-foreground">
        AURA — AI-Assisted Teaching Workspace
      </footer>
    </div>
  );
}
