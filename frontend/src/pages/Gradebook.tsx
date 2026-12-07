import { useState } from "react";
import {
  Users,
  BookOpen,
  CircleCheck,
  TriangleAlert,
  Download,
  Search,
  Settings2,
  Pencil,
  X,
  GraduationCap,
  Save,
  Calculator,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

type StudentGrade = {
  id: number;
  name: string;
  section: string;
  quiz: number;
  activity: number;
  exam: number;
};

const sections = [
  "CS101 · Section A",
  "CS102 · Section B",
  "CS103 · Section C",
  "CS104 · Section D",
  "CS105 · Section E",
  "CS106 · Section F",
];

const initialGrades: StudentGrade[] = Array.from(
  { length: 30 },
  (_, index) => ({
    id: index + 1,
    name: `Student ${String(index + 1).padStart(3, "0")}`,
    section: sections[Math.floor(index / 5)],
    quiz: [90, 85, 70, 94, 88, 92, 87, 72, 95, 89][index % 10],
    activity: [94, 88, 74, 96, 90, 93, 89, 73, 97, 91][index % 10],
    exam: [92, 88, 72, 95, 92, 94, 90, 74, 96, 93][index % 10],
  })
);

const inputClass =
  "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

export default function Gradebook() {
  const [grades, setGrades] = useState(initialGrades);
  const [search, setSearch] = useState("");
  const [section, setSection] = useState("All Classes");
  const [status, setStatus] = useState("All Status");

  const [weights, setWeights] = useState({
    quiz: 30,
    activity: 30,
    exam: 40,
  });

  const [draftWeights, setDraftWeights] = useState(weights);
  const [showSettings, setShowSettings] = useState(false);
  const [editingStudent, setEditingStudent] =
    useState<StudentGrade | null>(null);

  function calculateGrade(student: StudentGrade) {
    return Number(
      (
        (student.quiz * weights.quiz +
          student.activity * weights.activity +
          student.exam * weights.exam) /
        100
      ).toFixed(2)
    );
  }

  const classGrades = grades.filter(
    (student) =>
      section === "All Classes" || student.section === section
  );

  const average = classGrades.length
    ? classGrades.reduce(
        (total, student) => total + calculateGrade(student),
        0
      ) / classGrades.length
    : 0;

  const passing = classGrades.filter(
    (student) => calculateGrade(student) >= 75
  ).length;

  const atRisk = classGrades.length - passing;

  const filteredGrades = classGrades.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      String(student.id).padStart(4, "0").includes(search);

    const grade = calculateGrade(student);

    const matchesStatus =
      status === "All Status" ||
      (status === "Passed" && grade >= 75) ||
      (status === "At Risk" && grade < 75);

    return matchesSearch && matchesStatus;
  });

  const totalWeight =
    draftWeights.quiz +
    draftWeights.activity +
    draftWeights.exam;

  function saveGrade() {
    if (!editingStudent) return;

    setGrades((previous) =>
      previous.map((student) =>
        student.id === editingStudent.id
          ? editingStudent
          : student
      )
    );

    setEditingStudent(null);
  }

  function exportGrades() {
    const rows = [
      "Student,Class,Quiz,Activity,Exam,Final Grade,Status",
      ...filteredGrades.map((student) =>
        [
          student.name,
          student.section,
          student.quiz,
          student.activity,
          student.exam,
          calculateGrade(student),
          calculateGrade(student) >= 75 ? "Passed" : "At Risk",
        ].join(",")
      ),
    ];

    const blob = new Blob([rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AURA-Gradebook-Preview.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gradebook</h1>

          <p className="mt-1 text-muted-foreground">
            Manage and monitor student academic performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              setDraftWeights(weights);
              setShowSettings(true);
            }}
            className="flex items-center gap-2 rounded-xl border bg-card px-4 py-3 text-sm font-medium hover:bg-muted"
          >
            <Settings2 className="h-4 w-4" />
            Grading Settings
          </button>

          <button
            onClick={exportGrades}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
          >
            <Download className="h-4 w-4" />
            Export Grades
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Students"
          value={classGrades.length}
          description="Sample student records"
          icon={Users}
        />

        <StatCard
          title="Class Average"
          value={`${average.toFixed(1)}%`}
          description="Overall academic performance"
          icon={BookOpen}
        />

        <StatCard
          title="Passing Students"
          value={passing}
          description="Grades of 75% and above"
          icon={CircleCheck}
        />

        <StatCard
          title="At-Risk Students"
          value={atRisk}
          description="Grades below 75%"
          icon={TriangleAlert}
        />
      </div>

      {/* Grading Breakdown */}
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Calculator className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Grading Breakdown
            </h2>

            <p className="text-sm text-muted-foreground">
              Current sample grading weight distribution.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              label: "Quizzes",
              value: weights.quiz,
              color: "bg-violet-500",
            },
            {
              label: "Activities",
              value: weights.activity,
              color: "bg-blue-500",
            },
            {
              label: "Examinations",
              value: weights.exam,
              color: "bg-emerald-500",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>

                <span className="text-xl font-bold">
                  {item.value}%
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gradebook Heading */}
      <div>
        <h2 className="text-xl font-semibold">
          Student Gradebook
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          View, review, and update student grades.
        </p>
      </div>

      {/* Filters */}
      <section className="flex flex-wrap gap-3 rounded-2xl border bg-card p-4 shadow-sm">
        <div className="relative min-w-50 flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="text"
            placeholder="Search student name or ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={`${inputClass} pl-11`}
          />
        </div>

        <select
          value={section}
          onChange={(event) => setSection(event.target.value)}
          className="rounded-xl border bg-background px-4 py-3 text-sm"
        >
          <option>All Classes</option>

          {sections.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border bg-background px-4 py-3 text-sm"
        >
          <option>All Status</option>
          <option>Passed</option>
          <option>At Risk</option>
        </select>
      </section>

      {/* Gradebook Table */}
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h3 className="font-semibold">Grade Records</h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Showing {filteredGrades.length} of {classGrades.length} students
            </p>
          </div>

          <GraduationCap className="h-6 w-6 text-violet-600" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-medium">Student</th>
                <th className="px-5 py-4 font-medium">Class / Section</th>
                <th className="px-5 py-4 text-center font-medium">
                  Quiz ({weights.quiz}%)
                </th>
                <th className="px-5 py-4 text-center font-medium">
                  Activity ({weights.activity}%)
                </th>
                <th className="px-5 py-4 text-center font-medium">
                  Exam ({weights.exam}%)
                </th>
                <th className="px-5 py-4 text-center font-medium">
                  Final Grade
                </th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredGrades.map((student) => {
                const finalGrade = calculateGrade(student);
                const passed = finalGrade >= 75;

                return (
                  <tr
                    key={student.id}
                    className="border-t transition-colors hover:bg-muted/30"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600">
                          S{String(student.id).padStart(2, "0")}
                        </div>

                        <div>
                          <p className="font-medium">{student.name}</p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            ID: {String(student.id).padStart(4, "0")}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-5 text-muted-foreground">
                      {student.section}
                    </td>

                    <td className="px-5 py-5 text-center">
                      {student.quiz}
                    </td>

                    <td className="px-5 py-5 text-center">
                      {student.activity}
                    </td>

                    <td className="px-5 py-5 text-center">
                      {student.exam}
                    </td>

                    <td className="px-5 py-5 text-center">
                      <span
                        className={`font-bold ${
                          passed
                            ? "text-emerald-600"
                            : "text-red-600"
                        }`}
                      >
                        {finalGrade.toFixed(2)}%
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          passed
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {passed ? "Passed" : "At Risk"}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-right">
                      <button
                        onClick={() => setEditingStudent({ ...student })}
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-muted"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredGrades.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-muted-foreground"
                  >
                    No matching student records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Grading Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card shadow-xl">

            <div className="flex items-center justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  <Settings2 className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Grading Settings
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Configure grading percentages.
                  </p>
                </div>
              </div>

              <button onClick={() => setShowSettings(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();

                if (totalWeight === 100) {
                  setWeights(draftWeights);
                  setShowSettings(false);
                }
              }}
            >
              <div className="space-y-5 p-6">
                <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-700">
                  Configure how quizzes, activities, and examinations
                  contribute to the final grade.
                </div>

                {(
                  [
                    ["quiz", "Quiz Weight (%)"],
                    ["activity", "Activity Weight (%)"],
                    ["exam", "Exam Weight (%)"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-2">
                    <label
                      htmlFor={`weight-${key}`}
                      className="text-sm font-medium"
                    >
                      {label}
                    </label>

                    <input
                      id={`weight-${key}`}
                      type="number"
                      min={0}
                      max={100}
                      required
                      value={draftWeights[key]}
                      onChange={(event) =>
                        setDraftWeights({
                          ...draftWeights,
                          [key]: Number(event.target.value),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                ))}

                <div className="flex items-center justify-between rounded-xl border p-4">
                  <span className="font-medium">Total Weight</span>

                  <span
                    className={`text-xl font-bold ${
                      totalWeight === 100
                        ? "text-emerald-600"
                        : "text-red-600"
                    }`}
                  >
                    {totalWeight}%
                  </span>
                </div>

                {totalWeight !== 100 && (
                  <p className="text-sm text-red-600">
                    The total grading weight must equal 100%.
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t p-6">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="rounded-xl border px-5 py-3 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={totalWeight !== 100}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Grade Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card shadow-xl">

            <div className="flex items-center justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  <Pencil className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Edit Student Grade
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    Review and update grade records.
                  </p>
                </div>
              </div>

              <button onClick={() => setEditingStudent(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveGrade();
              }}
            >
              <div className="space-y-5 p-6">
                <div className="rounded-xl border bg-muted/30 p-4">
                  <p className="font-semibold">
                    {editingStudent.name}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {editingStudent.section}
                  </p>
                </div>

                {(
                  [
                    ["quiz", "Quiz Grade"],
                    ["activity", "Activity Grade"],
                    ["exam", "Examination Grade"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-2">
                    <label
                      htmlFor={`grade-${key}`}
                      className="text-sm font-medium"
                    >
                      {label}
                    </label>

                    <input
                      id={`grade-${key}`}
                      type="number"
                      min={0}
                      max={100}
                      step="0.01"
                      required
                      value={editingStudent[key]}
                      onChange={(event) =>
                        setEditingStudent({
                          ...editingStudent,
                          [key]: Number(event.target.value),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                ))}

                <div className="rounded-xl border border-violet-200 bg-violet-50 p-5">
                  <p className="text-sm text-violet-600">
                    Calculated Final Grade
                  </p>

                  <p className="mt-2 text-3xl font-bold text-violet-700">
                    {calculateGrade(editingStudent).toFixed(2)}%
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t p-6">
                <button
                  type="button"
                  onClick={() => setEditingStudent(null)}
                  className="rounded-xl border px-5 py-3 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
                >
                  <Save className="h-4 w-4" />
                  Save Grade
                </button>
              </div>
            </form>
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