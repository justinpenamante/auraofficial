import { useState } from "react";
import {
  Files,
  Clock,
  FileCheck,
  CircleCheck,
  Layers,
  ScanText,
  Search,
  ArrowRight,
  Eye,
  X,
  Upload,
  Sparkles,
  ClipboardList,
  Check,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

type Status = "Pending" | "For Review" | "Approved";

type Submission = {
  id: number;
  student: string;
  assessment: string;
  section: string;
  type: string;
  date: string;
  score: number | null;
  total: number;
  status: Status;
};

type CheckingMode = "batch" | "individual" | "review";

const initialSubmissions: Submission[] = [
  {
    id: 1,
    student: "Student 001",
    assessment: "Programming Quiz 1",
    section: "CS101 · Section A",
    type: "Objective",
    date: "Nov 30, 2026",
    score: null,
    total: 20,
    status: "Pending",
  },
  {
    id: 2,
    student: "Student 002",
    assessment: "SQL Activity",
    section: "CS102 · Section B",
    type: "Written",
    date: "Nov 30, 2026",
    score: 8,
    total: 10,
    status: "For Review",
  },
  {
    id: 3,
    student: "Student 003",
    assessment: "Data Structures Quiz",
    section: "CS104 · Section D",
    type: "Objective",
    date: "Nov 29, 2026",
    score: 23,
    total: 25,
    status: "Approved",
  },
  {
    id: 4,
    student: "Student 004",
    assessment: "SQL Activity",
    section: "CS102 · Section B",
    type: "Written",
    date: "Nov 29, 2026",
    score: null,
    total: 10,
    status: "Pending",
  },
  {
    id: 5,
    student: "Student 005",
    assessment: "Networking Activity",
    section: "CS105 · Section E",
    type: "Written",
    date: "Nov 28, 2026",
    score: 12,
    total: 15,
    status: "For Review",
  },
  {
    id: 6,
    student: "Student 006",
    assessment: "Software Engineering Quiz",
    section: "CS106 · Section F",
    type: "Objective",
    date: "Nov 27, 2026",
    score: 28,
    total: 30,
    status: "Approved",
  },
];

const checkingTools = [
  {
    mode: "batch" as const,
    title: "Batch Checking",
    description:
      "Check multiple objective assessments using an answer key.",
    action: "Start Batch Checking",
    icon: Layers,
  },
  {
    mode: "individual" as const,
    title: "Individual Checking",
    description:
      "Review written submissions using OCR and AI-assisted scoring.",
    action: "Check Submission",
    icon: ScanText,
  },
  {
    mode: "review" as const,
    title: "Grade Review & Override",
    description:
      "Review, modify, and approve AI-suggested grades.",
    action: "Review Grades",
    icon: FileCheck,
  },
];

const statusStyles: Record<Status, string> = {
  Pending: "bg-amber-100 text-amber-700",
  "For Review": "bg-violet-100 text-violet-700",
  Approved: "bg-emerald-100 text-emerald-700",
};

const inputClass =
  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

export default function AssessmentChecking() {
  const [submissions, setSubmissions] =
    useState(initialSubmissions);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All Status");

  const [mode, setMode] =
    useState<CheckingMode | null>(null);

  const [selectedId, setSelectedId] =
    useState<number | null>(null);

  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [processed, setProcessed] = useState(false);

  const [batchAssessment, setBatchAssessment] =
    useState("Programming Quiz 1");

  const [notice, setNotice] = useState("");

  const selectedSubmission = submissions.find(
    (item) => item.id === selectedId
  );

  const pendingCount = submissions.filter(
    (item) => item.status === "Pending"
  ).length;

  const reviewCount = submissions.filter(
    (item) => item.status === "For Review"
  ).length;

  const approvedCount = submissions.filter(
    (item) => item.status === "Approved"
  ).length;

  const filteredSubmissions = submissions.filter(
    (item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(query) ||
        item.assessment.toLowerCase().includes(query) ||
        item.section.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All Status" ||
        item.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  function clearPreview() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setPreviewUrl("");
    setFileName("");
  }

  function openModal(
    checkingMode: CheckingMode,
    submission?: Submission
  ) {
    clearPreview();

    const defaultSubmission =
      submission ??
      submissions.find((item) =>
        checkingMode === "review"
          ? item.status === "For Review"
          : item.type === "Written" &&
            item.status === "Pending"
      );

    setMode(checkingMode);
    setSelectedId(defaultSubmission?.id ?? null);
    setScore(
      defaultSubmission?.score?.toString() ?? ""
    );
    setFeedback("");
    setProcessed(false);
    setNotice("");
  }

  function closeModal() {
    clearPreview();
    setMode(null);
    setProcessed(false);
  }

  function selectSubmission(id: number) {
    const submission = submissions.find(
      (item) => item.id === id
    );

    clearPreview();
    setSelectedId(id);
    setScore(submission?.score?.toString() ?? "");
    setFeedback("");
    setProcessed(false);
  }

  function generatePreview() {
    if (!selectedSubmission) return;

    setScore(
      Math.round(
        selectedSubmission.total * 0.8
      ).toString()
    );

    setFeedback(
      "Sample feedback: The response demonstrates a good understanding of the topic. Additional explanation may improve the answer."
    );

    setProcessed(true);
  }

  function saveGrade(status: Status) {
    if (!selectedSubmission || score.trim() === "")
      return;

    const numericScore = Number(score);

    if (
      !Number.isFinite(numericScore) ||
      numericScore < 0 ||
      numericScore > selectedSubmission.total
    ) {
      return;
    }

    setSubmissions((previous) =>
      previous.map((item) =>
        item.id === selectedId
          ? {
              ...item,
              score: numericScore,
              status,
            }
          : item
      )
    );

    setNotice(
      status === "Approved"
        ? "Grade approved successfully in this preview."
        : "Submission moved to grade review."
    );

    closeModal();
  }

  function runBatchPreview() {
    setSubmissions((previous) =>
      previous.map((item) =>
        item.assessment === batchAssessment &&
        item.type === "Objective" &&
        item.status === "Pending"
          ? {
              ...item,
              score: Math.round(item.total * 0.85),
              status: "For Review",
            }
          : item
      )
    );

    setNotice(
      "Batch checking preview completed. Results are ready for review."
    );

    closeModal();
  }

  const validScore =
    selectedSubmission !== undefined &&
    score.trim() !== "" &&
    Number.isFinite(Number(score)) &&
    Number(score) >= 0 &&
    Number(score) <= selectedSubmission.total;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Assessment Checking
        </h1>

        <p className="mt-1 text-muted-foreground">
          Review student submissions and manage
          AI-assisted grading.
        </p>
      </div>

      {/* Success Message */}
      {notice && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CircleCheck className="h-5 w-5" />

          <span className="flex-1">{notice}</span>

          <button onClick={() => setNotice("")}>
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Submissions"
          value={submissions.length}
          description="Received submissions"
          icon={Files}
        />

        <StatCard
          title="Pending Checking"
          value={pendingCount}
          description="Awaiting assessment"
          icon={Clock}
        />

        <StatCard
          title="For Grade Review"
          value={reviewCount}
          description="Awaiting teacher approval"
          icon={FileCheck}
        />

        <StatCard
          title="Approved Grades"
          value={approvedCount}
          description="Reviewed and approved"
          icon={CircleCheck}
        />
      </div>

      {/* Checking Tools */}
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Sparkles className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Assessment Checking Tools
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Select a checking method for student
              submissions.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {checkingTools.map((tool) => {
            const Icon = tool.icon;

            return (
              <button
                key={tool.mode}
                onClick={() => openModal(tool.mode)}
                className="flex flex-col rounded-xl border border-violet-200 bg-violet-50/70 p-5 text-left transition hover:border-violet-400 hover:bg-violet-100/60"
              >
                <div className="mb-4 w-fit rounded-xl bg-violet-100 p-3 text-violet-600">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-semibold">
                  {tool.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>

                <div className="mt-5 flex w-full items-center justify-between text-sm font-medium text-violet-600">
                  {tool.action}
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Submissions */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">
            Recent Submissions
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Monitor and review submitted assessments.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search students, assessments, or classes..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className={`${inputClass} sm:w-44`}
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>For Review</option>
            <option>Approved</option>
          </select>
        </div>

        {/* Submission Table */}
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <div>
              <h3 className="font-semibold">
                Submission List
              </h3>

              <p className="mt-1 text-xs text-muted-foreground">
                Showing {filteredSubmissions.length} of{" "}
                {submissions.length} submissions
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
                    Assessment
                  </th>
                  <th className="px-5 py-4 font-medium">
                    Class / Section
                  </th>
                  <th className="px-5 py-4 font-medium">
                    Score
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
                {filteredSubmissions.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-600">
                          S{String(item.id).padStart(2, "0")}
                        </div>

                        <div>
                          <p className="font-medium">
                            {item.student}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.date}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-5">
                      <p className="font-medium">
                        {item.assessment}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {item.type}
                      </p>
                    </td>

                    <td className="px-5 py-5 text-muted-foreground">
                      {item.section}
                    </td>

                    <td className="px-5 py-5 font-medium">
                      {item.score ?? "—"} / {item.total}
                    </td>

                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-5 text-right">
                      <button
                        onClick={() =>
                          openModal(
                            item.status === "Pending"
                              ? "individual"
                              : "review",
                            item
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:border-violet-300 hover:text-violet-600"
                      >
                        <Eye className="h-4 w-4" />

                        {item.status === "Pending"
                          ? "Check"
                          : "Review"}
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredSubmissions.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center text-muted-foreground"
                    >
                      No matching submissions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Checking Modal */}
      {mode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checking-title"
            className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl bg-card shadow-2xl ${
              mode === "batch"
                ? "max-w-xl"
                : "max-w-5xl"
            }`}
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  {mode === "batch" ? (
                    <Layers className="h-6 w-6" />
                  ) : mode === "individual" ? (
                    <ScanText className="h-6 w-6" />
                  ) : (
                    <FileCheck className="h-6 w-6" />
                  )}
                </div>

                <div>
                  <h2
                    id="checking-title"
                    className="text-xl font-semibold"
                  >
                    {mode === "batch"
                      ? "Batch Checking"
                      : mode === "individual"
                        ? "Individual Checking"
                        : "Grade Review & Override"}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Assessment checking workspace
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close dialog"
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">
              <div className="flex gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-700">
                <Sparkles className="h-5 w-5 shrink-0" />

                <p>
                  Frontend demonstration only. OCR,
                  automated checking, and AI-generated
                  scores are simulated.
                </p>
              </div>

              {mode === "batch" ? (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Select Assessment
                    </label>

                    <select
                      value={batchAssessment}
                      onChange={(event) =>
                        setBatchAssessment(
                          event.target.value
                        )
                      }
                      className={inputClass}
                    >
                      <option>Programming Quiz 1</option>
                      <option>Data Structures Quiz</option>
                      <option>
                        Software Engineering Quiz
                      </option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Answer Key Preview
                    </label>

                    <div className="grid grid-cols-5 gap-2 rounded-xl border p-4">
                      {Array.from(
                        { length: 10 },
                        (_, index) => (
                          <div
                            key={index}
                            className="rounded-lg bg-muted p-3 text-center text-sm"
                          >
                            <p className="text-xs text-muted-foreground">
                              {index + 1}
                            </p>

                            <p className="mt-1 font-semibold text-violet-600">
                              {
                                ["A", "B", "C", "D"][
                                  index % 4
                                ]
                              }
                            </p>
                          </div>
                        )
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Illustrative answer key only.
                    </p>
                  </div>

                  <div className="rounded-xl border bg-muted/30 p-4">
                    <p className="text-sm text-muted-foreground">
                      Pending objective submissions
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                      {
                        submissions.filter(
                          (item) =>
                            item.assessment ===
                              batchAssessment &&
                            item.type === "Objective" &&
                            item.status === "Pending"
                        ).length
                      }
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Submission Selector */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Student Submission
                    </label>

                    <select
                      value={selectedId ?? ""}
                      onChange={(event) =>
                        selectSubmission(
                          Number(event.target.value)
                        )
                      }
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a submission
                      </option>

                      {submissions
                        .filter((item) =>
                          mode === "review"
                            ? item.status !== "Pending"
                            : item.status === "Pending"
                        )
                        .map((item) => (
                          <option
                            key={item.id}
                            value={item.id}
                          >
                            {item.student} —{" "}
                            {item.assessment}
                          </option>
                        ))}
                    </select>
                  </div>

                  {selectedSubmission && (
                    <div className="grid gap-5 lg:grid-cols-2">
                      {/* Left: Student Paper */}
                      <div className="space-y-4 rounded-xl border p-4">
                        <h3 className="font-semibold">
                          Student Submission
                        </h3>

                        <div className="rounded-lg bg-muted/50 p-3 text-sm">
                          <p className="font-medium">
                            {selectedSubmission.student}
                          </p>

                          <p className="mt-1 text-muted-foreground">
                            {selectedSubmission.assessment}
                          </p>
                        </div>

                        {previewUrl ? (
                          <div className="flex min-h-64 items-center justify-center rounded-xl border bg-muted/30 p-3">
                            <img
                              src={previewUrl}
                              alt="Selected student paper"
                              className="max-h-80 max-w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border bg-muted/30 p-6 text-center">
                            <Files className="mb-3 h-12 w-12 text-muted-foreground" />

                            <p className="font-medium">
                              Submission Preview
                            </p>

                            <p className="mt-2 text-xs text-muted-foreground">
                              Select a sample image to
                              preview a student paper.
                            </p>
                          </div>
                        )}

                        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-violet-300 bg-violet-50 p-4 text-sm text-violet-600 hover:bg-violet-100">
                          <Upload className="h-4 w-4" />

                          {fileName || "Select Sample Image"}

                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(event) => {
                              const file =
                                event.target.files?.[0];

                              if (!file) return;

                              clearPreview();
                              setFileName(file.name);
                              setPreviewUrl(
                                URL.createObjectURL(file)
                              );
                              setProcessed(false);
                            }}
                          />
                        </label>
                      </div>

                      {/* Right: AI Results */}
                      <div className="space-y-4 rounded-xl border p-4">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-violet-600" />

                          <h3 className="font-semibold">
                            AI-Assisted Review
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            OCR Extracted Text
                          </label>

                          <div className="min-h-28 rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed text-muted-foreground">
                            {processed
                              ? "Sample extracted text: The student explains the fundamental concepts of the lesson and provides relevant examples."
                              : "Simulated extracted text will appear here after generating a preview."}
                          </div>
                        </div>

                        {mode === "individual" && (
                          <button
                            onClick={generatePreview}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-100 px-4 py-3 text-sm font-medium text-violet-700 hover:bg-violet-200"
                          >
                            <Sparkles className="h-4 w-4" />
                            Generate AI Preview
                          </button>
                        )}

                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            Teacher's Final Score
                          </label>

                          <div className="flex items-center gap-3">
                            <input
                              type="number"
                              min={0}
                              max={selectedSubmission.total}
                              value={score}
                              onChange={(event) =>
                                setScore(event.target.value)
                              }
                              placeholder="Enter score"
                              className={inputClass}
                            />

                            <span className="whitespace-nowrap text-sm text-muted-foreground">
                              / {selectedSubmission.total}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            Teacher Feedback Preview
                          </label>

                          <textarea
                            rows={4}
                            value={feedback}
                            onChange={(event) =>
                              setFeedback(event.target.value)
                            }
                            placeholder="Enter feedback or comments..."
                            className={`${inputClass} resize-none`}
                          />
                        </div>

                        <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-700">
                          Teachers must review and verify
                          suggested scores before approval.
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex shrink-0 flex-wrap justify-end gap-3 border-t p-5">
              <button
                onClick={closeModal}
                className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              {mode === "batch" ? (
                <button
                  onClick={runBatchPreview}
                  disabled={
                    !submissions.some(
                      (item) =>
                        item.assessment ===
                          batchAssessment &&
                        item.type === "Objective" &&
                        item.status === "Pending"
                    )
                  }
                  className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4" />
                  Run Batch Preview
                </button>
              ) : (
                <>
                  <button
                    onClick={() => saveGrade("For Review")}
                    disabled={!validScore}
                    className="rounded-lg border border-violet-200 px-5 py-2.5 text-sm font-medium text-violet-600 hover:bg-violet-50 disabled:opacity-50"
                  >
                    Save for Review
                  </button>

                  <button
                    onClick={() => saveGrade("Approved")}
                    disabled={!validScore}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
                  >
                    <Check className="h-4 w-4" />
                    Approve Grade
                  </button>
                </>
              )}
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