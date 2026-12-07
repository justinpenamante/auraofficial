
import { useState } from "react";

import {
  FolderOpen,
  BookOpen,
  Presentation,
  FileText,
  Plus,
  Upload,
  Search,
  Sparkles,
  Eye,
  X,
  CalendarDays,
  ArrowRight,
  FilePlus,
  CheckCircle2,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

type MaterialType =
  | "Lesson Plan"
  | "Presentation"
  | "Handout";

type Material = {
  id: number;
  title: string;
  type: MaterialType;
  subject: string;
  date: string;
  description: string;
};

const initialMaterials: Material[] = [
  {
    id: 1,
    title: "Introduction to Programming",
    type: "Lesson Plan",
    subject: "CS101 · Section A",
    date: "Nov 28, 2026",
    description:
      "Introduction to programming concepts, algorithms, and problem-solving techniques.",
  },
  {
    id: 2,
    title: "SQL Fundamentals",
    type: "Presentation",
    subject: "CS102 · Section B",
    date: "Nov 27, 2026",
    description:
      "An introduction to SQL commands, database queries, and relational databases.",
  },
  {
    id: 3,
    title: "HTML & CSS Basics",
    type: "Handout",
    subject: "CS103 · Section C",
    date: "Nov 26, 2026",
    description:
      "Learning resources covering HTML structure and CSS styling.",
  },
  {
    id: 4,
    title: "Arrays and Linked Lists",
    type: "Lesson Plan",
    subject: "CS104 · Section D",
    date: "Nov 25, 2026",
    description:
      "A structured lesson about arrays, linked lists, and data organization.",
  },
  {
    id: 5,
    title: "Network Fundamentals",
    type: "Presentation",
    subject: "CS105 · Section E",
    date: "Nov 24, 2026",
    description:
      "An overview of computer networks, protocols, and network architectures.",
  },
  {
    id: 6,
    title: "Agile Development",
    type: "Handout",
    subject: "CS106 · Section F",
    date: "Nov 23, 2026",
    description:
      "A guide to Agile development principles and software development practices.",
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

const materialTypes: MaterialType[] = [
  "Lesson Plan",
  "Presentation",
  "Handout",
];

const tabs = [
  "All Materials",
  "Lesson Plans",
  "Presentations",
  "Handouts",
];

const typeStyles = {
  "Lesson Plan": {
    icon: BookOpen,
    color: "text-violet-600",
    background: "bg-violet-100",
  },
  Presentation: {
    icon: Presentation,
    color: "text-orange-600",
    background: "bg-orange-100",
  },
  Handout: {
    icon: FileText,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
};

const aiTools = [
  {
    title: "Generate Lesson Plan",
    description: "Create structured and organized teaching plans.",
    type: "Lesson Plan" as const,
    icon: BookOpen,
  },
  {
    title: "Generate Presentation",
    description: "Prepare engaging classroom presentations.",
    type: "Presentation" as const,
    icon: Presentation,
  },
  {
    title: "Generate Handout",
    description: "Create supplementary student learning resources.",
    type: "Handout" as const,
    icon: FileText,
  },
];

const panel =
  "rounded-xl border bg-card p-6 shadow-sm";

const inputStyle =
  "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border bg-card px-4 py-2.5 text-sm font-medium transition hover:bg-muted";

export default function Materials() {
  const [materials, setMaterials] =
    useState<Material[]>(initialMaterials);

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] =
    useState("All Classes");

  const [typeFilter, setTypeFilter] =
    useState("All Types");

  const [activeTab, setActiveTab] =
    useState("All Materials");

  const [modal, setModal] = useState<
    "create" | "generate" | "upload" | null
  >(null);

  const [selectedMaterial, setSelectedMaterial] =
    useState<Material | null>(null);

  const [notice, setNotice] = useState("");

  const [fileName, setFileName] = useState("");

  const [form, setForm] = useState({
    title: "",
    type: "Lesson Plan" as MaterialType,
    subject: subjects[0],
    description: "",
  });

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch =
      `${material.title} ${material.subject} ${material.type}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesClass =
      classFilter === "All Classes" ||
      material.subject === classFilter;

    const matchesType =
      typeFilter === "All Types" ||
      material.type === typeFilter;

    const matchesTab =
      activeTab === "All Materials" ||
      (activeTab === "Lesson Plans" &&
        material.type === "Lesson Plan") ||
      (activeTab === "Presentations" &&
        material.type === "Presentation") ||
      (activeTab === "Handouts" &&
        material.type === "Handout");

    return (
      matchesSearch &&
      matchesClass &&
      matchesType &&
      matchesTab
    );
  });

  function openModal(
    mode: "create" | "generate" | "upload",
    type: MaterialType = "Lesson Plan"
  ) {
    setForm({
      title: "",
      type,
      subject: subjects[0],
      description: "",
    });

    setFileName("");
    setNotice("");
    setModal(mode);
  }

  function savePreviewMaterial() {
    if (!form.title.trim()) return;
    if (modal === "upload" && !fileName) return;

    const newMaterial: Material = {
      id: Date.now(),
      title: form.title.trim(),
      type: form.type,
      subject: form.subject,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      description:
        form.description ||
        "Sample teaching material for frontend preview.",
    };

    setMaterials((previous) => [
      newMaterial,
      ...previous,
    ]);

    setSearch("");
    setActiveTab("All Materials");
    setClassFilter("All Classes");
    setTypeFilter("All Types");

    setNotice(
      modal === "generate"
        ? "Sample AI material added for UI preview."
        : modal === "upload"
          ? "File selected for preview. No file was uploaded."
          : "Sample material created successfully."
    );

    setModal(null);
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Learning Materials
          </h1>

          <p className="mt-1 text-muted-foreground">
            Create, organize, and share teaching resources.
          </p>
        </div>

        <button
          onClick={() => openModal("create")}
          className={primaryButton}
        >
          <Plus className="h-4 w-4" />
          Create Material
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
          title="Total Materials"
          value={materials.length}
          description="Available resources"
          icon={FolderOpen}
        />

        <StatCard
          title="Lesson Plans"
          value={
            materials.filter(
              (item) => item.type === "Lesson Plan"
            ).length
          }
          description="Teaching plans"
          icon={BookOpen}
        />

        <StatCard
          title="Presentations"
          value={
            materials.filter(
              (item) => item.type === "Presentation"
            ).length
          }
          description="Classroom slide decks"
          icon={Presentation}
        />

        <StatCard
          title="Handouts"
          value={
            materials.filter(
              (item) => item.type === "Handout"
            ).length
          }
          description="Student resources"
          icon={FileText}
        />
      </div>

      {/* AI Teaching Tools */}
      <section className={panel}>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Sparkles className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              AI Teaching Tools
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Generate teaching resources with AI assistance.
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

      {/* My Materials Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">
            My Materials
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your teaching resources.
          </p>
        </div>

        <button
          onClick={() => openModal("upload")}
          className={secondaryButton}
        >
          <Upload className="h-4 w-4" />
          Upload File
        </button>
      </div>

      {/* Search and Filters */}
      <section className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row">

          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search learning materials..."
              className={`${inputStyle} pl-10`}
            />
          </div>

          <select
            value={classFilter}
            onChange={(event) =>
              setClassFilter(event.target.value)
            }
            className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none"
          >
            <option>All Classes</option>

            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
            className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none"
          >
            <option>All Types</option>

            {materialTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Material Tabs */}
      <div className="flex flex-wrap items-center gap-5 border-b">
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

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredMaterials.length} of{" "}
        {materials.length} materials
      </p>

      {/* Material Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredMaterials.map((material) => {
          const style = typeStyles[material.type];
          const MaterialIcon = style.icon;

          return (
            <article
              key={material.id}
              className="flex flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`rounded-xl p-4 ${style.background} ${style.color}`}
                >
                  <MaterialIcon className="h-7 w-7" />
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${style.background} ${style.color}`}
                >
                  {material.type}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                {material.title}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {material.subject}
              </p>

              <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">
                {material.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays className="h-4 w-4" />

                Updated {material.date}
              </div>

              <div className="mt-auto pt-5">
                <div className="border-t pt-4">
                  <button
                    onClick={() =>
                      setSelectedMaterial(material)
                    }
                    className={`${secondaryButton} w-full`}
                  >
                    <Eye className="h-4 w-4" />
                    View Material
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredMaterials.length === 0 && (
        <div className="rounded-xl border bg-card p-12 text-center">
          <FolderOpen className="mx-auto h-12 w-12 text-muted-foreground" />

          <h3 className="mt-4 text-lg font-semibold">
            No materials found
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Try changing your search or filters.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setClassFilter("All Classes");
              setTypeFilter("All Types");
              setActiveTab("All Materials");
            }}
            className={`${secondaryButton} mt-5`}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Create / Generate / Upload Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="material-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border bg-card shadow-xl"
          >
            <div className="flex items-start justify-between border-b p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                  {modal === "generate" ? (
                    <Sparkles className="h-6 w-6" />
                  ) : modal === "upload" ? (
                    <Upload className="h-6 w-6" />
                  ) : (
                    <FilePlus className="h-6 w-6" />
                  )}
                </div>

                <div>
                  <h2
                    id="material-modal-title"
                    className="text-xl font-semibold"
                  >
                    {modal === "generate"
                      ? `Generate ${form.type}`
                      : modal === "upload"
                        ? "Upload Learning Material"
                        : "Create Learning Material"}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Configure your teaching resource.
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

            <form
              onSubmit={(event) => {
                event.preventDefault();
                savePreviewMaterial();
              }}
            >
              <div className="space-y-5 p-6">

                {modal === "generate" && (
                  <div className="flex gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-700">
                    <Sparkles className="h-5 w-5 shrink-0" />

                    <p>
                      AI generation interface preview.
                      Actual AI processing will be integrated
                      in a future development stage.
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <label
                    htmlFor="material-title"
                    className="text-sm font-medium"
                  >
                    {modal === "generate"
                      ? "Topic / Lesson Title"
                      : "Material Title"}
                  </label>

                  <input
                    id="material-title"
                    required
                    autoFocus
                    value={form.title}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        title: event.target.value,
                      })
                    }
                    placeholder="e.g. Introduction to Databases"
                    className={inputStyle}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="material-type"
                    className="text-sm font-medium"
                  >
                    Material Type
                  </label>

                  <select
                    id="material-type"
                    value={form.type}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        type: event.target.value as MaterialType,
                      })
                    }
                    className={inputStyle}
                  >
                    {materialTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="material-class"
                    className="text-sm font-medium"
                  >
                    Assign to Class
                  </label>

                  <select
                    id="material-class"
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
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="material-description"
                    className="text-sm font-medium"
                  >
                    {modal === "generate"
                      ? "Learning Objectives / Instructions"
                      : "Description"}
                  </label>

                  <textarea
                    id="material-description"
                    rows={4}
                    value={form.description}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        description: event.target.value,
                      })
                    }
                    placeholder="Enter additional details..."
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                {modal === "upload" && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Select File
                    </label>

                    <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-violet-200 bg-violet-50/50 p-8 text-center hover:bg-violet-50">
                      <Upload className="h-8 w-8 text-violet-600" />

                      <span className="mt-3 text-sm font-medium">
                        {fileName || "Click to select a file"}
                      </span>

                      <span className="mt-1 text-xs text-muted-foreground">
                        PDF, DOCX, PPTX, or TXT
                      </span>

                      <input
                        type="file"
                        accept=".pdf,.docx,.pptx,.txt"
                        className="sr-only"
                        onChange={(event) =>
                          setFileName(
                            event.target.files?.[0]?.name || ""
                          )
                        }
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t p-6">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    !form.title.trim() ||
                    (modal === "upload" && !fileName)
                  }
                  className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  {modal === "generate" ? (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Generate Preview
                    </>
                  ) : modal === "upload" ? (
                    <>
                      <Upload className="h-4 w-4" />
                      Add File Preview
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Create Material
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Material Preview Modal */}
      {selectedMaterial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMaterial(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border bg-card shadow-xl"
          >
            <div className="flex items-start justify-between border-b p-6">
              <div>
                <h2
                  id="preview-title"
                  className="text-xl font-semibold"
                >
                  {selectedMaterial.title}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedMaterial.subject}
                </p>
              </div>

              <button
                onClick={() => setSelectedMaterial(null)}
                aria-label="Close preview"
                className="rounded-lg p-2 hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-col items-center rounded-xl border bg-muted/30 p-12 text-center">
                <div className="rounded-2xl bg-violet-100 p-6 text-violet-600">
                  <FileText className="h-12 w-12" />
                </div>

                <h3 className="mt-5 font-semibold">
                  Material Preview
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Document preview interface for frontend demonstration.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border p-4">
                  <p className="text-xs text-muted-foreground">
                    Material Type
                  </p>

                  <p className="mt-2 font-medium">
                    {selectedMaterial.type}
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <p className="text-xs text-muted-foreground">
                    Last Updated
                  </p>

                  <p className="mt-2 font-medium">
                    {selectedMaterial.date}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold">
                  Description
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {selectedMaterial.description}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t p-6">
              <button
                onClick={() => setSelectedMaterial(null)}
                className={secondaryButton}
              >
                Close Preview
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
