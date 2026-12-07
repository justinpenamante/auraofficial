import { useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  Clock,
  CalendarCheck,
  CalendarDays,
  Plus,
  Search,
  TriangleAlert,
  X,
  Check,
  CircleCheck,
  Pencil,
  ClipboardList,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import StatCard from "@/components/dashboard/StatCard";

type AttendanceStatus = "Present" | "Late" | "Absent";

type Student = {
  id: number;
  name: string;
  section: string;
  attendanceRate: number;
};

type AttendanceRecord = {
  studentId: number;
  date: string;
  status: AttendanceStatus;
  time: string;
};

const sections = [
  "CS101 · Section A",
  "CS102 · Section B",
  "CS103 · Section C",
  "CS104 · Section D",
  "CS105 · Section E",
  "CS106 · Section F",
];

const students: Student[] = Array.from(
  { length: 30 },
  (_, index) => ({
    id: index + 1,
    name: `Student ${String(index + 1).padStart(3, "0")}`,
    section: sections[Math.floor(index / 5)],
    attendanceRate:
      index === 2
        ? 72
        : index === 7
          ? 75
          : index === 12
            ? 78
            : 85 + (index % 16),
  })
);

const initialRecords: AttendanceRecord[] = students.map(
  (student, index) => ({
    studentId: student.id,
    date: "2026-11-30",
    status:
      index === 3
        ? "Absent"
        : index === 1 || index === 8
          ? "Late"
          : "Present",
    time:
      index === 3
        ? "—"
        : index === 1 || index === 8
          ? "8:15 AM"
          : "8:00 AM",
  })
);

const weeklyAttendance = [
  { day: "Mon", Present: 90, Late: 6, Absent: 4 },
  { day: "Tue", Present: 86, Late: 8, Absent: 6 },
  { day: "Wed", Present: 94, Late: 4, Absent: 2 },
  { day: "Thu", Present: 88, Late: 7, Absent: 5 },
  { day: "Fri", Present: 90, Late: 6, Absent: 4 },
];

const statusStyles: Record<AttendanceStatus, string> = {
  Present: "bg-emerald-100 text-emerald-700",
  Late: "bg-amber-100 text-amber-700",
  Absent: "bg-red-100 text-red-600",
};

const statusOptions: AttendanceStatus[] = [
  "Present",
  "Late",
  "Absent",
];

const inputClass =
  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

export default function Attendance() {
  const [records, setRecords] = useState(initialRecords);

  const [search, setSearch] = useState("");
  const [sectionFilter, setSectionFilter] =
    useState("All Classes");

  const [statusFilter, setStatusFilter] =
    useState("All Status");

  const [selectedDate, setSelectedDate] =
    useState("2026-11-30");

  const [showModal, setShowModal] = useState(false);

  const [modalSection, setModalSection] =
    useState(sections[0]);

  const [modalDate, setModalDate] =
    useState("2026-11-30");

  const [draftAttendance, setDraftAttendance] =
    useState<Record<number, AttendanceStatus>>({});

  const [notice, setNotice] = useState("");

  const dailyRecords = records.filter(
    (record) => record.date === selectedDate
  );

  const presentCount = dailyRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const lateCount = dailyRecords.filter(
    (record) => record.status === "Late"
  ).length;

  const absentCount = dailyRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const attendanceRate =
    dailyRecords.length > 0
      ? Math.round(
          (presentCount / dailyRecords.length) * 100
        )
      : 0;

  const atRiskStudents = students.filter(
    (student) => student.attendanceRate < 80
  );

  const filteredRecords = dailyRecords
    .map((record) => ({
      ...record,
      student: students.find(
        (student) => student.id === record.studentId
      )!,
    }))
    .filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.student.name.toLowerCase().includes(query) ||
        record.student.section.toLowerCase().includes(query);

      const matchesSection =
        sectionFilter === "All Classes" ||
        record.student.section === sectionFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        record.status === statusFilter;

      return (
        matchesSearch &&
        matchesSection &&
        matchesStatus
      );
    });

  const modalStudents = students.filter(
    (student) => student.section === modalSection
  );

  function loadDraft(section: string, date: string) {
    const draft: Record<number, AttendanceStatus> = {};

    students
      .filter((student) => student.section === section)
      .forEach((student) => {
        const existingRecord = records.find(
          (record) =>
            record.studentId === student.id &&
            record.date === date
        );

        draft[student.id] =
          existingRecord?.status ?? "Present";
      });

    setDraftAttendance(draft);
  }

  function openAttendanceModal(
    section = sections[0],
    date = selectedDate
  ) {
    setModalSection(section);
    setModalDate(date);
    loadDraft(section, date);
    setNotice("");
    setShowModal(true);
  }

  function markAllPresent() {
    const draft: Record<number, AttendanceStatus> = {};

    modalStudents.forEach((student) => {
      draft[student.id] = "Present";
    });

    setDraftAttendance(draft);
  }

  function saveAttendance() {
    if (!modalDate) return;

    const updatedRecords: AttendanceRecord[] =
      modalStudents.map((student) => {
        const status =
          draftAttendance[student.id] ?? "Present";

        return {
          studentId: student.id,
          date: modalDate,
          status,
          time:
            status === "Absent"
              ? "—"
              : status === "Late"
                ? "8:15 AM"
                : "8:00 AM",
        };
      });

    const studentIds = modalStudents.map(
      (student) => student.id
    );

    setRecords((previous) => [
      ...previous.filter(
        (record) =>
          !(
            record.date === modalDate &&
            studentIds.includes(record.studentId)
          )
      ),
      ...updatedRecords,
    ]);

    setSelectedDate(modalDate);
    setSectionFilter(modalSection);
    setStatusFilter("All Status");
    setSearch("");
    setShowModal(false);

    setNotice(
      `Attendance saved for ${modalSection} in this preview.`
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Attendance
          </h1>

          <p className="mt-1 text-muted-foreground">
            Monitor and manage student attendance records.
          </p>
        </div>

        <button
          onClick={() =>
            openAttendanceModal(
              sectionFilter === "All Classes"
                ? sections[0]
                : sectionFilter
            )
          }
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
        >
          <Plus className="h-4 w-4" />
          Record Attendance
        </button>
      </div>

      {/* Success Notice */}
      {notice && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CircleCheck className="h-5 w-5" />

          <span className="flex-1">{notice}</span>

          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Students"
          value={students.length}
          description="Sample enrolled students"
          icon={Users}
        />

        <StatCard
          title="Present"
          value={presentCount}
          description={`${attendanceRate}% marked present`}
          icon={UserCheck}
        />

        <StatCard
          title="Late"
          value={lateCount}
          description="Late arrivals"
          icon={Clock}
        />

        <StatCard
          title="Absent"
          value={absentCount}
          description="Missing students"
          icon={UserX}
        />
      </div>

      {/* Attendance Overview and Alerts */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Weekly Attendance Chart */}
        <section className="rounded-2xl border bg-card p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Attendance Overview
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Sample weekly student attendance trends.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              This Week
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyAttendance}
                barGap={4}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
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
                  tickFormatter={(value) => `${value}%`}
                  axisLine={false}
                  tickLine={false}
                  fontSize={12}
                />

                <Tooltip
                  formatter={(value) => `${value}%`}
                  cursor={{ fill: "#f5f3ff" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                  }}
                />

                <Legend />

                <Bar
                  dataKey="Present"
                  fill="#8b5cf6"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={32}
                />

                <Bar
                  dataKey="Late"
                  fill="#f59e0b"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={32}
                />

                <Bar
                  dataKey="Absent"
                  fill="#ef4444"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Attendance Alerts */}
        <section className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <TriangleAlert className="h-6 w-6" />
            </div>

            <div>
              <h2 className="font-semibold">
                Attendance Alerts
              </h2>

              <p className="mt-1 text-xs text-muted-foreground">
                Students requiring attention
              </p>
            </div>
          </div>

          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-medium text-amber-700">
              {atRiskStudents.length} students flagged
            </p>

            <p className="mt-1 text-xs text-amber-600">
              Sample attendance rate below 80%.
            </p>
          </div>

          <div className="divide-y">
            {atRiskStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between gap-3 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-semibold text-red-600">
                    S{String(student.id).padStart(2, "0")}
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      {student.name}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {student.section}
                    </p>
                  </div>
                </div>

                <span className="text-sm font-semibold text-red-600">
                  {student.attendanceRate}%
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Attendance Records */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">
            Attendance Records
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View and manage daily student attendance.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm xl:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search students or sections..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={sectionFilter}
            onChange={(event) =>
              setSectionFilter(event.target.value)
            }
            className={`${inputClass} xl:w-52`}
          >
            <option>All Classes</option>

            {sections.map((section) => (
              <option key={section}>{section}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className={`${inputClass} xl:w-36`}
          >
            <option>All Status</option>
            <option>Present</option>
            <option>Late</option>
            <option>Absent</option>
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
            className={`${inputClass} xl:w-44`}
          />
        </div>

        {/* Attendance Table */}
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h3 className="font-semibold">
                Student Attendance
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Showing {filteredRecords.length} of{" "}
                {dailyRecords.length} records
              </p>
            </div>

            <ClipboardList className="h-5 w-5 text-violet-600" />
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
                    Date
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Time In
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right font-medium">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr
                    key={`${record.studentId}-${record.date}`}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600">
                          S{String(record.studentId).padStart(2, "0")}
                        </div>

                        <div>
                          <p className="font-medium">
                            {record.student.name}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            ID: {String(record.studentId).padStart(4, "0")}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {record.student.section}
                    </td>

                    <td className="px-5 py-4 text-muted-foreground">
                      {new Date(
                        `${record.date}T00:00:00`
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>

                    <td className="px-5 py-4">
                      {record.time}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() =>
                          openAttendanceModal(
                            record.student.section,
                            record.date
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:border-violet-300 hover:text-violet-600"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center"
                    >
                      <CalendarDays className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                      <p className="font-medium">
                        No attendance records found
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Try changing the filters or recording attendance.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Record Attendance Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="attendance-title"
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  <CalendarCheck className="h-6 w-6" />
                </div>

                <div>
                  <h2
                    id="attendance-title"
                    className="text-xl font-semibold"
                  >
                    Record Attendance
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Mark student attendance for your class.
                  </p>
                </div>
              </div>

              <button
                aria-label="Close dialog"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="attendance-section"
                    className="text-sm font-medium"
                  >
                    Class / Section
                  </label>

                  <select
                    id="attendance-section"
                    value={modalSection}
                    onChange={(event) => {
                      setModalSection(event.target.value);
                      loadDraft(
                        event.target.value,
                        modalDate
                      );
                    }}
                    className={inputClass}
                  >
                    {sections.map((section) => (
                      <option key={section}>
                        {section}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="attendance-date"
                    className="text-sm font-medium"
                  >
                    Attendance Date
                  </label>

                  <input
                    id="attendance-date"
                    type="date"
                    value={modalDate}
                    onChange={(event) => {
                      setModalDate(event.target.value);
                      loadDraft(
                        modalSection,
                        event.target.value
                      );
                    }}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Live Attendance Counts */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-2xl font-bold text-emerald-600">
                    {
                      Object.values(draftAttendance).filter(
                        (status) => status === "Present"
                      ).length
                    }
                  </p>

                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    Present
                  </p>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
                  <p className="text-2xl font-bold text-amber-600">
                    {
                      Object.values(draftAttendance).filter(
                        (status) => status === "Late"
                      ).length
                    }
                  </p>

                  <p className="mt-1 text-xs font-medium text-amber-700">
                    Late
                  </p>
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-2xl font-bold text-red-600">
                    {
                      Object.values(draftAttendance).filter(
                        (status) => status === "Absent"
                      ).length
                    }
                  </p>

                  <p className="mt-1 text-xs font-medium text-red-700">
                    Absent
                  </p>
                </div>
              </div>

              {/* Student Roster */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">
                      Student Roster
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {modalStudents.length} enrolled students
                    </p>
                  </div>

                  <button
                    onClick={markAllPresent}
                    className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
                  >
                    <Check className="h-4 w-4" />
                    Mark All Present
                  </button>
                </div>

                <div className="divide-y rounded-xl border">
                  {modalStudents.map((student) => (
                    <div
                      key={student.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600">
                          S{String(student.id).padStart(2, "0")}
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {student.name}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            ID: {String(student.id).padStart(4, "0")}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {statusOptions.map((status) => (
                          <button
                            key={status}
                            title={status}
                            aria-label={`${student.name}: ${status}`}
                            aria-pressed={
                              draftAttendance[student.id] === status
                            }
                            onClick={() =>
                              setDraftAttendance((previous) => ({
                                ...previous,
                                [student.id]: status,
                              }))
                            }
                            className={`flex h-9 w-10 items-center justify-center rounded-lg border text-sm font-semibold transition ${
                              draftAttendance[student.id] === status
                                ? status === "Present"
                                  ? "border-emerald-300 bg-emerald-100 text-emerald-700"
                                  : status === "Late"
                                    ? "border-amber-300 bg-amber-100 text-amber-700"
                                    : "border-red-300 bg-red-100 text-red-600"
                                : "bg-background text-muted-foreground hover:bg-muted"
                            }`}
                          >
                            {status.charAt(0)}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Status Legend */}
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    P — Present
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    L — Late
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    A — Absent
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-xs leading-relaxed text-violet-700">
                Frontend demonstration only. Attendance records
                are stored temporarily in React state. Sample
                arrival times are used for this preview.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex shrink-0 justify-end gap-3 border-t p-5">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              <button
                onClick={saveAttendance}
                disabled={!modalDate}
                className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                Save Attendance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pb-2 text-center text-xs text-muted-foreground">
        AURA — AI-Assisted Teaching Workspace
      </div>
    </div>
  );
}