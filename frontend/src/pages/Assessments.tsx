
import { useState } from "react";

import {
  ClipboardList,
  Send,
  FilePen,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Plus,
  Search,
  ArrowRight,
  Eye,
  X,
  CalendarDays,
  ListChecks,
  Settings2,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

type AssessmentType = "Quiz" | "Activity" | "Exam";

type AssessmentStatus = "Draft" | "Published" | "Completed";

type Assessment = {
  id: number;
  title: string;
  type: AssessmentType;
  subject: string;
  items: number;
  status: AssessmentStatus;
  deadline: string;
  questionType: string;
  instructions: string;
  answerKey: string;
  rubric: string;
};

const initialAssessments: Assessment[] = [
  {
    id: 1,
    title: "Programming Quiz 1",
    type: "Quiz",
    subject: "CS101 · Section A",
    items: 20,
    status: "Published",
    deadline: "2026-12-04",
    questionType: "Multiple Choice",
    instructions: "Choose the correct answer.",
    answerKey: "",
    rubric: "",
  },
  {
    id: 2,
    title: "SQL Activity",
    type: "Activity",
    subject: "CS102 · Section B",
    items: 10,
    status: "Published",
    deadline: "2026-12-05",
    questionType: "Written Response",
    instructions: "Answer each database exercise.",
    answerKey: "",
    rubric: "",
  },
  {
    id: 3,
    title: "Web Development Exam",
    type: "Exam",
    subject: "CS103 · Section C",
    items: 50,
    status: "Draft",
    deadline: "2026-12-10",
    questionType: "Mixed Question Types",
    instructions: "Read each question carefully.",
    answerKey: "",
    rubric: "",
  },
  {
    id: 4,
    title: "Data Structures Quiz",
    type: "Quiz",
    subject: "CS104 · Section D",
    items: 25,
    status: "Completed",
    deadline: "2026-11-25",
    questionType: "Multiple Choice",
    instructions: "Select the best answer.",
    answerKey: "",
    rubric: "",
  },
  {
    id: 5,
    title: "Networking Activity",
    type: "Activity",
    subject: "CS105 · Section E",
    items: 15,
    status: "Draft",
    deadline: "2026-12-08",
    questionType: "Identification",
    instructions: "Identify the networking concepts.",
    answerKey: "",
    rubric: "",
  },
  {
    id: 6,
    title: "Software Engineering Quiz",
    type: "Quiz",
    subject: "CS106 · Section F",
    items: 30,
    status: "Completed",
    deadline: "2026-11-27",
    questionType: "True or False",
    instructions: "Determine whether each statement is true or false.",
    answerKey: "",
    rubric: "",
  },
];

const subjects = [
  "CS101 · Section A",
  "CS102 · Section B",
  "CS103 · Section C",
  "CS104 · Section D",
  "CS105 · Section E",
  "CS106 · Section F",
];

const assessmentTypes: AssessmentType[] = [
  "Quiz",
  "Activity",
  "Exam",
];

const questionTypes = [
  "Multiple Choice",
  "True or False",
  "Identification",
  "Essay",
  "Written Response",
  "Mixed Question Types",
];

const tabs = [
  "All Assessments",
  "Quizzes",
  "Activities",
  "Examinations",
];

const aiTools = [
  {
    title: "Generate Quiz",
    description:
      "Create multiple choice, true or false, and identification questions.",
    type: "Quiz" as const,
    icon: ClipboardList,
  },
  {
    title: "Generate Activity",
    description:
      "Prepare written exercises and classroom learning activities.",
    type: "Activity" as const,
    icon: FilePen,
  },
  {
    title: "Generate Exam",
    description:
      "Create comprehensive assessments with multiple question types.",
    type: "Exam" as const,
    icon: GraduationCap,
  },
];

const statusStyles = {
  Draft: "bg-slate-100 text-slate-600",
  Published: "bg-violet-100 text-violet-700",
  Completed: "bg-emerald-100 text-emerald-700",
};

const typeStyles = {
  Quiz: {
    icon: ClipboardList,
    color: "bg-violet-100 text-violet-600",
  },
  Activity: {
    icon: FilePen,
    color: "bg-blue-100 text-blue-600",
  },
  Exam: {
    icon: GraduationCap,
    color: "bg-orange-100 text-orange-600",
  },
};

const panel = "rounded-xl border bg-card p-6 shadow-sm";

const inputStyle =
  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm font-medium transition hover:bg-muted";

function formatDate(date: string) {
  if (!date) return "No deadline";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}

function createEmptyForm(type: AssessmentType = "Quiz") {
  return {
    title: "",
    type,
    subject: subjects[0],
    items: 20,
    questionType: "Multiple Choice",
    deadline: "",
    instructions: "",
    answerKey: "",
    rubric: "",
  };
}

export default function Assessments() {
  const [assessments, setAssessments] =
    useState<Assessment[]>(initialAssessments);

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] =
    useState("All Classes");
  const [typeFilter, setTypeFilter] =
    useState("All Types");
  const [statusFilter, setStatusFilter] =
    useState("All Status");
  const [activeTab, setActiveTab] =
    useState("All Assessments");

  const [modal, setModal] = useState<
    "create" | "generate" | "edit" | null
  >(null);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [selectedAssessment, setSelectedAssessment] =
    useState<Assessment | null>(null);

  const [formTab, setFormTab] = useState("Details");

  const [notice, setNotice] = useState("");

  const [form, setForm] = useState(createEmptyForm());

  const filteredAssessments = assessments.filter((item) => {
    const matchesSearch =
      `${item.title} ${item.subject} ${item.type}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesClass =
      classFilter === "All Classes" ||
      item.subject === classFilter;

    const matchesType =
      typeFilter === "All Types" ||
      item.type === typeFilter;

    const matchesStatus =
      statusFilter === "All Status" ||
      item.status === statusFilter;

    const matchesTab =
      activeTab === "All Assessments" ||
      (activeTab === "Quizzes" && item.type === "Quiz") ||
      (activeTab === "Activities" &&
        item.type === "Activity") ||
      (activeTab === "Examinations" &&
        item.type === "Exam");

    return (
      matchesSearch &&
      matchesClass &&
      matchesType &&
      matchesStatus &&
      matchesTab
    );
  });

  function openModal(
    mode: "create" | "generate",
    type: AssessmentType = "Quiz"
  ) {
    setForm(createEmptyForm(type));
    setFormTab("Details");
    setEditingId(null);
    setNotice("");
    setModal(mode);
  }

  function openEdit(item: Assessment) {
    setForm({
      title: item.title,
      type: item.type,
      subject: item.subject,
      items: item.items,
      questionType: item.questionType,
      deadline: item.deadline,
      instructions: item.instructions,
      answerKey: item.answerKey,
      rubric: item.rubric,
    });

    setEditingId(item.id);
    setSelectedAssessment(null);
    setFormTab("Details");
    setModal("edit");
  }

  function resetFilters() {
    setSearch("");
    setClassFilter("All Classes");
    setTypeFilter("All Types");
    setStatusFilter("All Status");
    setActiveTab("All Assessments");
  }

  function saveAssessment(status: AssessmentStatus) {
    if (
      !form.title.trim() ||
      !Number.isInteger(form.items) ||
      form.items < 1 ||
      form.items > 200
    ) {
      setFormTab("Details");
      return;
    }

    if (status === "Published" && !form.deadline) {
      setFormTab("Details");
      return;
    }

    const newAssessment: Assessment = {
      ...form,
      title: form.title.trim(),
      id: editingId ?? Date.now(),
      status,
    };

    if (modal === "edit") {
      setAssessments((previous) =>
        previous.map((item) =>
          item.id === editingId ? newAssessment : item
        )
      );
    } else {
      setAssessments((previous) => [
        newAssessment,
        ...previous,
      ]);
    }

    setNotice(
      modal === "generate"
        ? "Sample AI assessment added as a draft."
        : status === "Published"
          ? "Assessment marked as published for UI preview."
          : "Sample assessment saved successfully."
    );

    resetFilters();
    setModal(null);
    setEditingId(null);
  }

  const validForm =
    form.title.trim().length > 0 &&
    Number.isInteger(form.items) &&
    form.items >= 1 &&
    form.items <= 200;

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Assessments
          </h1>

          <p className="mt-1 text-muted-foreground">
            Create, organize, and manage student assessments.
          </p>
        </div>

        <button
          onClick={() => openModal("create")}
          className={primaryButton}
        >
          <Plus className="h-4 w-4" />
          Create Assessment
        </button>
      </div>

      {/* Notification */}
      {notice && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 className="h-5 w-5" />

          <span className="flex-1">{notice}</span>

          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Assessments"
          value={assessments.length}
          description="Created assessments"
          icon={ClipboardList}
        />

        <StatCard
          title="Published"
          value={
            assessments.filter(
              (item) => item.status === "Published"
            ).length
          }
          description="Available to students"
          icon={Send}
        />

        <StatCard
          title="Drafts"
          value={
            assessments.filter(
              (item) => item.status === "Draft"
            ).length
          }
          description="Unpublished assessments"
          icon={FilePen}
        />

        <StatCard
          title="Completed"
          value={
            assessments.filter(
              (item) => item.status === "Completed"
            ).length
          }
          description="Finished assessments"
          icon={CheckCircle2}
        />
      </div>

      {/* AI Assessment Generator */}
      <section className={panel}>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              AI Assessment Generator
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Create assessments with AI assistance.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {aiTools.map((tool) => (
            <button
              key={tool.title}
              onClick={() =>
                openModal("generate", tool.type)
              }
              className="group rounded-xl border border-violet-200 bg-violet-50/70 p-5 text-left transition hover:border-violet-400 hover:bg-violet-100/70"
            >
              <div className="inline-flex rounded-xl bg-violet-100 p-3 text-violet-600">
                <tool.icon className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-semibold">
                {tool.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {tool.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-violet-600">
                <Sparkles className="h-4 w-4" />

                Generate with AI

                <ArrowRight className="ml-auto h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* My Assessments */}
      <div>
        <h2 className="text-xl font-semibold">
          My Assessments
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          View and manage quizzes, activities, and examinations.
        </p>
      </div>

      {/* Search and Filters */}
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 xl:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search assessments..."
              className={`${inputStyle} pl-10`}
            />
          </div>

          <select
            aria-label="Filter by class"
            value={classFilter}
            onChange={(event) =>
              setClassFilter(event.target.value)
            }
            className="rounded-lg border bg-background px-4 py-2.5 text-sm"
          >
            <option>All Classes</option>

            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>

          <select
            aria-label="Filter by type"
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
            className="rounded-lg border bg-background px-4 py-2.5 text-sm"
          >
            <option>All Types</option>

            {assessmentTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="rounded-lg border bg-background px-4 py-2.5 text-sm"
          >
            <option>All Status</option>
            <option>Draft</option>
            <option>Published</option>
            <option>Completed</option>
          </select>
        </div>
      </section>

      {/* Assessment Tabs */}
      <div className="flex flex-wrap gap-5 border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setTypeFilter("All Types");
            }}
            className={`border-b-2 px-2 pb-3 text-sm font-medium transition ${
              activeTab === tab
                ? "border-violet-600 text-violet-600"
                : "border-transparent text-muted-foreground hover:text-violet-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Assessments Table */}
      <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <h3 className="font-semibold">
              Assessment List
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Showing {filteredAssessments.length} of{" "}
              {assessments.length} assessments
            </p>
          </div>

          <ClipboardList className="h-5 w-5 text-violet-600" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-medium">
                  Assessment
                </th>

                <th className="px-5 py-4 font-medium">
                  Class / Section
                </th>

                <th className="px-5 py-4 font-medium">
                  Items
                </th>

                <th className="px-5 py-4 font-medium">
                  Deadline
                </th>

                <th className="px-5 py-4 font-medium">
                  Status
                </th>

                <th className="px-5 py-4 text-right font-medium">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {filteredAssessments.map((item) => {
                const style = typeStyles[item.type];
                const AssessmentIcon = style.icon;

                return (
                  <tr
                    key={item.id}
                    className="transition hover:bg-muted/30"
                  >
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`rounded-xl p-3 ${style.color}`}
                        >
                          <AssessmentIcon className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-medium">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.type}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-5 text-muted-foreground">
                      {item.subject}
                    </td>

                    <td className="px-5 py-5 font-medium">
                      {item.items}
                    </td>

                    <td className="px-5 py-5 text-muted-foreground">
                      {formatDate(item.deadline)}
                    </td>

                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            setSelectedAssessment(item)
                          }
                          title="View Assessment"
                          aria-label="View assessment"
                          className="rounded-lg border p-2 text-muted-foreground transition hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Eye className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => openEdit(item)}
                          title="Edit Assessment"
                          aria-label="Edit assessment"
                          className="rounded-lg border p-2 text-muted-foreground transition hover:bg-violet-50 hover:text-violet-600"
                        >
                          <Settings2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredAssessments.length === 0 && (
          <div className="p-12 text-center">
            <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground" />

            <h3 className="mt-4 font-semibold">
              No assessments found
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filters.
            </p>

            <button
              onClick={resetFilters}
              className={`${secondaryButton} mt-5`}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* Create / Generate / Edit Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="assessment-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border bg-card shadow-xl"
          >

            {/* Fixed Modal Header */}
            <div className="flex shrink-0 items-start justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  {modal === "generate" ? (
                    <Sparkles className="h-6 w-6" />
                  ) : (
                    <ClipboardList className="h-6 w-6" />
                  )}
                </div>

                <div>
                  <h2
                    id="assessment-modal-title"
                    className="text-xl font-semibold"
                  >
                    {modal === "generate"
                      ? `Generate ${form.type}`
                      : modal === "edit"
                        ? "Edit Assessment"
                        : "Create Assessment"}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Configure your assessment details.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setModal(null)}
                aria-label="Close dialog"
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex shrink-0 gap-4 overflow-x-auto border-b px-6">
              {["Details", "Answer Key", "Rubric"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setFormTab(tab)}
                    className={`whitespace-nowrap border-b-2 py-4 text-sm font-medium ${
                      formTab === tab
                        ? "border-violet-600 text-violet-600"
                        : "border-transparent text-muted-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {/* Scrollable Modal Body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">

              {formTab === "Details" && (
                <>
                  {modal === "generate" && (
                    <div className="flex gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-700">
                      <Sparkles className="h-5 w-5 shrink-0" />

                      <p>
                        AI assessment generation interface
                        preview. Actual AI processing will
                        be integrated in a future stage.
                      </p>
                    </div>
                  )}

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      {modal === "generate"
                        ? "Topic / Assessment Title"
                        : "Assessment Title"}
                    </span>

                    <input
                      autoFocus
                      value={form.title}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          title: event.target.value,
                        })
                      }
                      placeholder="e.g. Database Fundamentals Quiz"
                      className={inputStyle}
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="text-sm font-medium">
                        Assessment Type
                      </span>

                      <select
                        value={form.type}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            type: event.target
                              .value as AssessmentType,
                          })
                        }
                        className={inputStyle}
                      >
                        {assessmentTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-medium">
                        Number of Questions
                      </span>

                      <input
                        type="number"
                        min={1}
                        max={200}
                        value={form.items}
                        onChange={(event) =>
                          setForm({
                            ...form,
                            items: Number(event.target.value),
                          })
                        }
                        className={inputStyle}
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Question Type
                    </span>

                    <select
                      value={form.questionType}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          questionType: event.target.value,
                        })
                      }
                      className={inputStyle}
                    >
                      {questionTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Assign to Class
                    </span>

                    <select
                      value={form.subject}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          subject: event.target.value,
                        })
                      }
                      className={inputStyle}
                    >
                      {subjects.map((subject) => (
                        <option key={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Deadline
                    </span>

                    <input
                      type="date"
                      value={form.deadline}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          deadline: event.target.value,
                        })
                      }
                      className={inputStyle}
                    />

                    <span className="text-xs text-muted-foreground">
                      A deadline is required to publish.
                    </span>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Instructions / Learning Objectives
                    </span>

                    <textarea
                      rows={4}
                      value={form.instructions}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          instructions: event.target.value,
                        })
                      }
                      placeholder="Enter assessment instructions..."
                      className={`${inputStyle} resize-none`}
                    />
                  </label>
                </>
              )}

              {/* Answer Key Tab */}
              {formTab === "Answer Key" && (
                <>
                  <div className="flex items-center gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">
                    <ListChecks className="h-6 w-6 text-violet-600" />

                    <div>
                      <h3 className="font-medium text-violet-700">
                        Answer Key Setup
                      </h3>

                      <p className="mt-1 text-sm text-violet-600">
                        Configure correct answers for objective
                        assessments.
                      </p>
                    </div>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Answer Key
                    </span>

                    <textarea
                      rows={10}
                      value={form.answerKey}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          answerKey: event.target.value,
                        })
                      }
                      placeholder={"1. A\n2. C\n3. B\n4. D\n5. A"}
                      className={`${inputStyle} resize-none`}
                    />
                  </label>

                  <p className="text-xs text-muted-foreground">
                    Enter the correct answers for each item.
                    Automatic checking is not yet connected.
                  </p>
                </>
              )}

              {/* Rubric Tab */}
              {formTab === "Rubric" && (
                <>
                  <div className="flex items-center gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">
                    <FilePen className="h-6 w-6 text-violet-600" />

                    <div>
                      <h3 className="font-medium text-violet-700">
                        Grading Rubric
                      </h3>

                      <p className="mt-1 text-sm text-violet-600">
                        Define grading criteria for written
                        assessments.
                      </p>
                    </div>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium">
                      Rubric / Grading Criteria
                    </span>

                    <textarea
                      rows={10}
                      value={form.rubric}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          rubric: event.target.value,
                        })
                      }
                      placeholder={
                        "Content Accuracy — 40 points\nOrganization — 30 points\nClarity — 20 points\nGrammar — 10 points"
                      }
                      className={`${inputStyle} resize-none`}
                    />
                  </label>

                  <p className="text-xs text-muted-foreground">
                    Rubric configuration is for frontend
                    demonstration only.
                  </p>
                </>
              )}
            </div>

            {/* Fixed Modal Footer */}
            <div className="flex shrink-0 flex-wrap justify-end gap-3 border-t bg-card p-5">
              <button
                onClick={() => setModal(null)}
                className={secondaryButton}
              >
                Cancel
              </button>

              {modal === "generate" ? (
                <button
                  disabled={!validForm}
                  onClick={() => saveAssessment("Draft")}
                  className={primaryButton}
                >
                  <Sparkles className="h-4 w-4" />
                  Generate Preview
                </button>
              ) : (
                <>
                  <button
                    disabled={!validForm}
                    onClick={() => saveAssessment("Draft")}
                    className={`${secondaryButton} disabled:opacity-50`}
                  >
                    Save as Draft
                  </button>

                  <button
                    disabled={!validForm || !form.deadline}
                    onClick={() => saveAssessment("Published")}
                    className={primaryButton}
                  >
                    <Send className="h-4 w-4" />
                    Publish Preview
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {/* Assessment Preview Modal */}
      {selectedAssessment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedAssessment(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="assessment-preview-title"
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border bg-card shadow-xl"
          >
            <div className="flex shrink-0 items-start justify-between border-b p-6">
              <div>
                <h2
                  id="assessment-preview-title"
                  className="text-xl font-semibold"
                >
                  {selectedAssessment.title}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedAssessment.subject}
                </p>
              </div>

              <button
                onClick={() => setSelectedAssessment(null)}
                aria-label="Close preview"
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6">
              <div className="flex items-center justify-between rounded-xl border border-violet-200 bg-violet-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-violet-100 p-4 text-violet-600">
                    <ClipboardList className="h-8 w-8" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {selectedAssessment.type}
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {selectedAssessment.items} questions
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedAssessment.status]}`}
                >
                  {selectedAssessment.status}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border p-4">
                  <p className="text-xs text-muted-foreground">
                    Question Type
                  </p>

                  <p className="mt-2 font-medium">
                    {selectedAssessment.questionType}
                  </p>
                </div>

                <div className="rounded-xl border p-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    Deadline
                  </div>

                  <p className="mt-2 font-medium">
                    {formatDate(selectedAssessment.deadline)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold">
                  Instructions
                </h3>

                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                  {selectedAssessment.instructions ||
                    "No instructions provided."}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <h3 className="flex items-center gap-2 font-medium">
                  <ListChecks className="h-5 w-5 text-violet-600" />
                  Answer Key
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">
                  {selectedAssessment.answerKey ||
                    "No answer key configured."}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <h3 className="flex items-center gap-2 font-medium">
                  <FilePen className="h-5 w-5 text-violet-600" />
                  Grading Rubric
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">
                  {selectedAssessment.rubric ||
                    "No grading rubric configured."}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 justify-end gap-3 border-t p-5">
              <button
                onClick={() => setSelectedAssessment(null)}
                className={secondaryButton}
              >
                Close
              </button>

              <button
                onClick={() => openEdit(selectedAssessment)}
                className={primaryButton}
              >
                <FilePen className="h-4 w-4" />
                Edit Assessment
              </button>
            </div>
          </section>
        </div>
      )}

      <footer className="pb-2 text-center text-xs text-muted-foreground">
        AURA — AI-Assisted Teaching Workspace
      </footer>
    </div>
  );
}
