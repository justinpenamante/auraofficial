import { useState } from "react";
import {
  Users,
  GraduationCap,
  CalendarCheck,
  TriangleAlert,
  Download,
  TrendingUp,
  BarChart3,
  ClipboardList,
  Filter,
  Eye,
  X,
  CheckCircle2,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const classData = [
  {
    code: "CS101",
    section: "Section A",
    name: "Introduction to Programming",
    students: 32,
    grade: 89,
    attendance: 94,
    atRisk: 1,
  },
  {
    code: "CS102",
    section: "Section B",
    name: "Database Management",
    students: 30,
    grade: 92,
    attendance: 96,
    atRisk: 1,
  },
  {
    code: "CS103",
    section: "Section C",
    name: "Web Development",
    students: 28,
    grade: 85,
    attendance: 91,
    atRisk: 2,
  },
  {
    code: "CS104",
    section: "Section D",
    name: "Data Structures",
    students: 35,
    grade: 88,
    attendance: 93,
    atRisk: 1,
  },
  {
    code: "CS105",
    section: "Section E",
    name: "Computer Networks",
    students: 25,
    grade: 83,
    attendance: 89,
    atRisk: 2,
  },
  {
    code: "CS106",
    section: "Section F",
    name: "Software Engineering",
    students: 30,
    grade: 87,
    attendance: 92,
    atRisk: 1,
  },
];

const performanceData = [
  { month: "Jun", grade: 78 },
  { month: "Jul", grade: 82 },
  { month: "Aug", grade: 81 },
  { month: "Sep", grade: 86 },
  { month: "Oct", grade: 85 },
  { month: "Nov", grade: 87.4 },
];

const attendanceData = [
  { day: "Mon", Present: 92, Late: 5, Absent: 3 },
  { day: "Tue", Present: 89, Late: 7, Absent: 4 },
  { day: "Wed", Present: 95, Late: 3, Absent: 2 },
  { day: "Thu", Present: 91, Late: 6, Absent: 3 },
  { day: "Fri", Present: 93, Late: 4, Absent: 3 },
];

const assessmentData = [
  { name: "Quizzes", value: 86 },
  { name: "Activities", value: 91 },
  { name: "Examinations", value: 85 },
];

const gradeDistribution = [
  { name: "90–100", value: 64, color: "#10b981" },
  { name: "85–89", value: 52, color: "#8b5cf6" },
  { name: "80–84", value: 34, color: "#3b82f6" },
  { name: "75–79", value: 22, color: "#f59e0b" },
  { name: "Below 75", value: 8, color: "#ef4444" },
];

const atRiskStudents = [
  {
    id: "0003",
    name: "Student 003",
    code: "CS101",
    section: "Section A",
    grade: 72,
    attendance: 72,
    reason: "Low grade and attendance",
  },
  {
    id: "0008",
    name: "Student 008",
    code: "CS102",
    section: "Section B",
    grade: 74,
    attendance: 75,
    reason: "Low grade and attendance",
  },
  {
    id: "0013",
    name: "Student 013",
    code: "CS103",
    section: "Section C",
    grade: 73,
    attendance: 78,
    reason: "Low grade and attendance",
  },
  {
    id: "0014",
    name: "Student 014",
    code: "CS103",
    section: "Section C",
    grade: 70,
    attendance: 85,
    reason: "Low academic performance",
  },
  {
    id: "0018",
    name: "Student 018",
    code: "CS104",
    section: "Section D",
    grade: 74,
    attendance: 82,
    reason: "Low academic performance",
  },
  {
    id: "0021",
    name: "Student 021",
    code: "CS105",
    section: "Section E",
    grade: 71,
    attendance: 76,
    reason: "Low grade and attendance",
  },
  {
    id: "0024",
    name: "Student 024",
    code: "CS105",
    section: "Section E",
    grade: 73,
    attendance: 88,
    reason: "Low academic performance",
  },
  {
    id: "0028",
    name: "Student 028",
    code: "CS106",
    section: "Section F",
    grade: 74,
    attendance: 79,
    reason: "Low grade and attendance",
  },
];

export default function Analytics() {
  const [selectedClass, setSelectedClass] =
    useState("all");

  const [selectedStudent, setSelectedStudent] =
    useState<(typeof atRiskStudents)[number] | null>(null);

  const [showExport, setShowExport] = useState(false);
  const [reportType, setReportType] = useState("Overall Analytics");
  const [reportFormat, setReportFormat] = useState("PDF");
  const [notice, setNotice] = useState("");

  const filteredClasses = classData.filter(
    (item) =>
      selectedClass === "all" ||
      item.code === selectedClass
  );

  const filteredStudents = atRiskStudents.filter(
    (student) =>
      selectedClass === "all" ||
      student.code === selectedClass
  );

  const totalStudents = filteredClasses.reduce(
    (total, item) => total + item.students,
    0
  );

  const averageGrade =
    filteredClasses.reduce(
      (total, item) =>
        total + item.grade * item.students,
      0
    ) / totalStudents;

  const averageAttendance =
    filteredClasses.reduce(
      (total, item) =>
        total + item.attendance * item.students,
      0
    ) / totalStudents;

  const stats = [
    {
      label: "Total Students",
      value: totalStudents.toString(),
      description: "Enrolled students",
      icon: Users,
    },
    {
      label: "Average Grade",
      value: `${averageGrade.toFixed(1)}%`,
      description: "Overall academic performance",
      icon: GraduationCap,
    },
    {
      label: "Attendance Rate",
      value: `${averageAttendance.toFixed(1)}%`,
      description: "Average student attendance",
      icon: CalendarCheck,
    },
    {
      label: "At-Risk Students",
      value: filteredStudents.length.toString(),
      description: "Students requiring attention",
      icon: TriangleAlert,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Analytics
          </h1>

          <p className="mt-1 text-muted-foreground">
            Monitor student performance and classroom insights.
          </p>
        </div>

        <button
          onClick={() => setShowExport(true)}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={20} />

          <span className="flex-1">{notice}</span>

          <button onClick={() => setNotice("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-sm">

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-violet-100 p-2 text-violet-600">
            <Filter size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Analytics Filters
            </p>
            <p className="text-xs text-muted-foreground">
              Filter class summaries and student records.
            </p>
          </div>
        </div>

        <select
          value={selectedClass}
          onChange={(event) =>
            setSelectedClass(event.target.value)
          }
          className="rounded-lg border bg-muted/40 px-4 py-2.5 text-sm outline-none focus:border-violet-500"
        >
          <option value="all">All Classes</option>

          {classData.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code} · {item.section}
            </option>
          ))}
        </select>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {stat.label}
                </p>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold">
                {stat.value}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Performance Trend */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm xl:col-span-2">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Student Performance Trend
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Sample overall academic performance over time.
              </p>
            </div>

            <TrendingUp
              size={22}
              className="text-violet-600"
            />
          </div>

          <div className="mt-6 h-72">

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>

                <defs>
                  <linearGradient
                    id="performanceGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#8b5cf6"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="100%"
                      stopColor="#8b5cf6"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                />

                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                  tickFormatter={(value) => `${value}%`}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="grade"
                  name="Average Grade (%)"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  fill="url(#performanceGradient)"
                  dot={{
                    r: 4,
                    fill: "#7c3aed",
                  }}
                />

              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">

          <h2 className="text-lg font-semibold">
            Grade Distribution
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Sample overall student grade ranges.
          </p>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {gradeDistribution.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {gradeDistribution.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <span className="text-muted-foreground">
                    {item.name}
                  </span>
                </div>

                <span className="font-medium">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Class and Attendance Charts */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* Class Performance */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Class Performance
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Compare average grades across classes.
              </p>
            </div>

            <BarChart3
              size={22}
              className="text-violet-600"
            />
          </div>

          <div className="mt-6 space-y-5">

            {filteredClasses.map((item) => (
              <div key={item.code}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">

                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {item.code} · {item.section}
                    </p>
                  </div>

                  <span className="font-semibold text-violet-600">
                    {item.grade}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-violet-500"
                    style={{ width: `${item.grade}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Trends */}
        <div className="rounded-2xl border bg-card p-6 shadow-sm">

          <h2 className="text-lg font-semibold">
            Attendance Trends
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Sample overall weekly attendance.
          </p>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={attendanceData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                />

                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                  tickFormatter={(value) => `${value}%`}
                />

                <Tooltip />
                <Legend />

                <Bar
                  dataKey="Present"
                  fill="#8b5cf6"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="Late"
                  fill="#f59e0b"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="Absent"
                  fill="#ef4444"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Assessment Performance */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <ClipboardList size={22} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Assessment Performance
            </h2>

            <p className="text-sm text-muted-foreground">
              Sample overall average scores by assessment type.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {assessmentData.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border bg-muted/20 p-5"
            >
              <p className="text-sm text-muted-foreground">
                {item.name}
              </p>

              <p className="mt-2 text-3xl font-bold">
                {item.value}%
              </p>

              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-violet-100">
                <div
                  className="h-full rounded-full bg-violet-500"
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* At-Risk Students */}
      <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">

        <div className="flex items-center justify-between gap-4 border-b p-6">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <TriangleAlert size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                Students Requiring Attention
              </h2>

              <p className="text-sm text-muted-foreground">
                Monitor students who may need academic support.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
            {filteredStudents.length} Flagged
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">

            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-medium">
                  Student
                </th>

                <th className="px-5 py-4 font-medium">
                  Class / Section
                </th>

                <th className="px-5 py-4 font-medium">
                  Average Grade
                </th>

                <th className="px-5 py-4 font-medium">
                  Attendance
                </th>

                <th className="px-5 py-4 font-medium">
                  Reason
                </th>

                <th className="px-5 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition hover:bg-muted/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600">
                        S{student.id.slice(-2)}
                      </div>

                      <div>
                        <p className="font-medium">
                          {student.name}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          ID: {student.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    {student.code} · {student.section}
                  </td>

                  <td className="px-5 py-4 font-medium text-red-600">
                    {student.grade}%
                  </td>

                  <td
                    className={`px-5 py-4 font-medium ${
                      student.attendance < 80
                        ? "text-red-600"
                        : "text-emerald-600"
                    }`}
                  >
                    {student.attendance}%
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-700">
                      {student.reason}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() =>
                          setSelectedStudent(student)
                        }
                        className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:bg-muted"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-muted-foreground"
                  >
                    No flagged students found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Student Performance Details"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card shadow-xl"
          >
            <div className="flex items-center justify-between border-b p-6">

              <div>
                <h2 className="text-xl font-semibold">
                  Student Performance
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Academic support overview.
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-6">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                  S{selectedStudent.id.slice(-2)}
                </div>

                <div>
                  <h3 className="font-semibold">
                    {selectedStudent.name}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {selectedStudent.code} ·{" "}
                    {selectedStudent.section}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-xl border p-4">
                  <p className="text-sm text-muted-foreground">
                    Average Grade
                  </p>

                  <p className="mt-2 text-2xl font-bold text-red-600">
                    {selectedStudent.grade}%
                  </p>
                </div>

                <div className="rounded-xl border p-4">
                  <p className="text-sm text-muted-foreground">
                    Attendance
                  </p>

                  <p className="mt-2 text-2xl font-bold">
                    {selectedStudent.attendance}%
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800">

                <p className="font-medium">
                  Reason for Flagging
                </p>

                <p className="mt-2 text-sm">
                  {selectedStudent.reason}
                </p>
              </div>

              <div className="rounded-xl border bg-violet-50 p-4">

                <p className="font-medium text-violet-700">
                  Suggested Teacher Action
                </p>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Review the student's assessment results
                  and attendance records. Discuss learning
                  difficulties and provide appropriate
                  academic support.
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t p-6">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Report Modal */}
      {showExport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Export Analytics Report"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card shadow-xl"
          >

            <div className="flex items-center justify-between border-b p-6">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  <Download size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Export Report
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Configure your analytics report.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowExport(false)}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-6">

              <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-700">
                Report export interface preview. Actual
                document generation will be integrated
                in a future development stage.
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Report Type
                </label>

                <select
                  value={reportType}
                  onChange={(event) =>
                    setReportType(event.target.value)
                  }
                  className="w-full rounded-xl border bg-muted/40 px-4 py-3 text-sm outline-none"
                >
                  <option>Overall Analytics</option>
                  <option>Student Performance</option>
                  <option>Attendance Report</option>
                  <option>Assessment Performance</option>
                  <option>At-Risk Students</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  File Format
                </label>

                <select
                  value={reportFormat}
                  onChange={(event) =>
                    setReportFormat(event.target.value)
                  }
                  className="w-full rounded-xl border bg-muted/40 px-4 py-3 text-sm outline-none"
                >
                  <option>PDF</option>
                  <option>Excel</option>
                  <option>CSV</option>
                </select>
              </div>

              <div className="rounded-xl border p-4 text-sm">
                <p className="text-muted-foreground">
                  Selected Class
                </p>

                <p className="mt-1 font-medium">
                  {selectedClass === "all"
                    ? "All Classes"
                    : selectedClass}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t p-6">

              <button
                onClick={() => setShowExport(false)}
                className="rounded-xl border px-5 py-3 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowExport(false);
                  setNotice(
                    `${reportType} (${reportFormat}) preview configured. No file has been downloaded.`
                  );
                }}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
              >
                <Download size={17} />
                Export Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="py-2 text-center text-xs text-muted-foreground">
        AURA — AI-Assisted Teaching Workspace
      </p>
    </div>
  );
}