
import {
  BookOpen,
  Users,
  ClipboardList,
  FolderOpen,
  CalendarDays,
  UserPlus,
  Sparkles,
  ClipboardPlus,
  ScanText,
  FileText,
  CalendarCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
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
} from "recharts";

import StatCard from "@/components/dashboard/StatCard";

// Sample Class Performance Data
const performanceData = [
  { name: "Section A", average: 85 },
  { name: "Section B", average: 92 },
  { name: "Section C", average: 78 },
  { name: "Section D", average: 88 },
  { name: "Section E", average: 95 },
  { name: "Section F", average: 83 },
];

// Sample Attendance Data
const attendanceData = [
  { name: "Present", value: 90, color: "#8b5cf6" },
  { name: "Late", value: 6, color: "#f59e0b" },
  { name: "Absent", value: 4, color: "#ef4444" },
];

// Quick Actions
const quickActions = [
  {
    title: "Create Class",
    description: "Set up a new class",
    icon: UserPlus,
    path: "/classes",
  },
  {
    title: "Generate Lesson",
    description: "Create AI-assisted lessons",
    icon: Sparkles,
    path: "/ai-assistant",
  },
  {
    title: "Create Quiz",
    description: "Build an assessment",
    icon: ClipboardPlus,
    path: "/assessments",
  },
  {
    title: "Check Submissions",
    description: "Review student answers",
    icon: ScanText,
    path: "/checking",
  },
];

// Sample Recent Activities
const recentActivities = [
  {
    title: "Programming Quiz 1 created",
    time: "10 minutes ago",
    icon: ClipboardList,
  },
  {
    title: "Lesson 3 uploaded",
    time: "1 hour ago",
    icon: FileText,
  },
  {
    title: "Attendance recorded",
    time: "2 hours ago",
    icon: CalendarCheck,
  },
  {
    title: "New student joined Section A",
    time: "Yesterday",
    icon: UserPlus,
  },
];

// Sample Upcoming Deadlines
const upcomingDeadlines = [
  {
    day: "01",
    month: "DEC",
    title: "Programming Quiz 1",
    section: "Section A",
  },
  {
    day: "03",
    month: "DEC",
    title: "Database Activity",
    section: "Section B",
  },
  {
    day: "05",
    month: "DEC",
    title: "Web Development Quiz",
    section: "Section C",
  },
];

export default function Dashboard() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="mt-1 text-muted-foreground">
            Welcome to your AURA teaching workspace.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm text-muted-foreground shadow-sm">
          <CalendarDays className="h-4 w-4 text-primary" />
          {currentDate}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Classes"
          value={6}
          description="Active classes"
          icon={BookOpen}
        />

        <StatCard
          title="Total Students"
          value={180}
          description="Enrolled students"
          icon={Users}
        />

        <StatCard
          title="Assessments"
          value={12}
          description="Created assessments"
          icon={ClipboardList}
        />

        <StatCard
          title="Learning Materials"
          value={24}
          description="Uploaded resources"
          icon={FolderOpen}
        />
      </div>

      {/* Quick Actions */}
      <section className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Quickly access your frequently used tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              to={action.path}
              className="group flex items-center gap-4 rounded-xl border border-primary/15 bg-primary/5 p-4 transition-all hover:border-primary/40 hover:bg-primary/10"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <action.icon className="h-5 w-5" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Class Performance */}
        <section className="min-w-0 rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">
                Class Performance
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Average assessment scores per section.
              </p>
            </div>

            <Link
              to="/analytics"
              className="shrink-0 text-sm font-medium text-primary hover:underline"
            >
              View report
            </Link>
          </div>

          <div className="h-65 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={performanceData}
                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e5e7eb"
                />

                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value}%`}
                />

                <Tooltip
                  cursor={{ fill: "#8b5cf610" }}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #e5e7eb",
                  }}
                />

                <Bar
                  dataKey="average"
                  name="Average Score (%)"
                  fill="#8b5cf6"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Attendance Overview */}
        <section className="min-w-0 rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">
                Attendance Overview
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Overall student attendance distribution.
              </p>
            </div>

            <Link
              to="/attendance"
              className="shrink-0 text-sm font-medium text-primary hover:underline"
            >
              View records
            </Link>
          </div>

          <div className="relative mx-auto h-55 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendanceData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={3}
                  stroke="none"
                >
                  {attendanceData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">
                90%
              </span>

              <span className="text-sm text-muted-foreground">
                Present
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {attendanceData.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-sm text-muted-foreground">
                  {item.name}
                </span>

                <span className="text-sm font-semibold">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Activities and Deadlines */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Recent Activities */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold">
              Recent Activities
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Latest updates from your teaching workspace.
            </p>
          </div>

          <div className="divide-y">
            {recentActivities.map((activity) => (
              <div
                key={activity.title}
                className="flex items-center gap-4 py-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <activity.icon className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    {activity.title}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Deadlines */}
        <section className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Upcoming Deadlines
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Scheduled assessments and activities.
              </p>
            </div>

            <CalendarDays className="h-5 w-5 text-primary" />
          </div>

          <div className="divide-y">
            {upcomingDeadlines.map((deadline) => (
              <div
                key={deadline.title}
                className="flex items-center gap-4 py-4"
              >
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="text-lg font-bold leading-none">
                    {deadline.day}
                  </span>

                  <span className="mt-1 text-[10px] font-semibold">
                    {deadline.month}
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {deadline.title}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {deadline.section}
                  </p>
                </div>

                <Link
                  to="/assessments"
                  aria-label={`View ${deadline.title}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Needs Attention */}
      <section className="rounded-xl border bg-card p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
            <AlertCircle className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Needs Attention
            </h2>

            <p className="text-sm text-muted-foreground">
              Items that require your review.
            </p>
          </div>
        </div>

        <div className="divide-y">
          <Link
            to="/checking"
            className="flex items-center justify-between gap-3 py-4 hover:text-primary"
          >
            <div>
              <p className="text-sm font-medium">
                Pending submissions for checking
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Student submissions awaiting review.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
                15
              </span>

              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>

          <Link
            to="/attendance"
            className="flex items-center justify-between gap-3 py-4 hover:text-primary"
          >
            <div>
              <p className="text-sm font-medium">
                Students needing attendance support
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Review students with low attendance.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
                5
              </span>

              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <div className="pb-2 text-center text-xs text-muted-foreground">
        AURA — AI-Assisted Teaching Workspace
      </div>
    </div>
  );
}
