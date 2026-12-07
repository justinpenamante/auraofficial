import { useContext, useState } from "react";
import { TemplateContext } from "@/context/template-context";
import type { TemplateType, InstructionalTemplate } from "@/context/template-context";
import {
  LayoutTemplate,
  Plus,
  Search,
  BookOpen,
  Presentation,
  FileText,
  ClipboardList,
  ListChecks,
  Eye,
  Copy,
  Pencil,
  Trash2,
  X,
  Lock,
  ArrowUp,
  ArrowDown,
  Save,
  Info,
  Layers,
  FolderOpen,
} from "lucide-react";

type Filter = "All Templates" | "Built-in Templates" | "My Templates";

const templateTypes: TemplateType[] = [
  "Lesson Plan",
  "Presentation",
  "Teaching Aid",
  "Activity",
  "Quiz",
];

const bloomLevels = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

const typeStyles = {
  "Lesson Plan": {
    icon: BookOpen,
    color: "bg-violet-100 text-violet-600",
  },
  Presentation: {
    icon: Presentation,
    color: "bg-blue-100 text-blue-600",
  },
  "Teaching Aid": {
    icon: FileText,
    color: "bg-emerald-100 text-emerald-600",
  },
  Activity: {
    icon: ClipboardList,
    color: "bg-orange-100 text-orange-600",
  },
  Quiz: {
    icon: ListChecks,
    color: "bg-pink-100 text-pink-600",
  },
};

const inputClass =
  "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

const labelClass = "mb-2 block text-sm font-medium";

function emptyTemplate(): InstructionalTemplate {
  return {
    id: crypto.randomUUID(),
    name: "",
    description: "",
    type: "Lesson Plan",
    ownership: "Private",
    sections: [
      {
        id: crypto.randomUUID(),
        title: "",
        instructions: "",
      },
    ],
    formatting: "Standard",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "",
  };
}

function useTemplateData() {
  const context = useContext(TemplateContext);

  if (!context) {
    throw new Error("TemplateProvider is required.");
  }

  return context;
}

export default function Templates() {
  const { templates, setTemplates } = useTemplateData();

  const [search, setSearch] = useState("");
  const [filter, setFilter] =
    useState<Filter>("All Templates");

  const [typeFilter, setTypeFilter] =
    useState("All Types");

  const [editor, setEditor] =
    useState<InstructionalTemplate | null>(null);

  const [preview, setPreview] =
    useState<InstructionalTemplate | null>(null);

  const [deleteTarget, setDeleteTarget] =
    useState<InstructionalTemplate | null>(null);

  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  const builtInCount = templates.filter(
    (template) => template.ownership === "Built-in"
  ).length;

  const privateCount = templates.filter(
    (template) => template.ownership === "Private"
  ).length;

  const filteredTemplates = templates.filter((template) => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      template.name.toLowerCase().includes(keyword) ||
      template.description.toLowerCase().includes(keyword) ||
      template.type.toLowerCase().includes(keyword);

    const matchesOwnership =
      filter === "All Templates" ||
      (filter === "Built-in Templates" &&
        template.ownership === "Built-in") ||
      (filter === "My Templates" &&
        template.ownership === "Private");

    const matchesType =
      typeFilter === "All Types" ||
      template.type === typeFilter;

    return matchesSearch && matchesOwnership && matchesType;
  });

  function handleCreate() {
    setEditor(emptyTemplate());
    setFormError("");
    setNotice("");
  }

  function handleEdit(template: InstructionalTemplate) {
    if (template.ownership === "Built-in") return;

    setEditor({
      ...template,
      sections: template.sections.map((section) => ({
        ...section,
      })),
      cognitiveLevels: [...template.cognitiveLevels],
    });

    setFormError("");
    setNotice("");
  }

  function handleDuplicate(template: InstructionalTemplate) {
    setEditor({
      ...template,
      id: crypto.randomUUID(),
      name: `${template.name} (Copy)`,
      ownership: "Private",
      sections: template.sections.map((section) => ({
        ...section,
        id: crypto.randomUUID(),
      })),
      cognitiveLevels: [...template.cognitiveLevels],
      updatedAt: "",
    });

    setPreview(null);
    setFormError("");
    setNotice("");
  }

  function updateEditor(
    changes: Partial<InstructionalTemplate>
  ) {
    setEditor((previous) =>
      previous ? { ...previous, ...changes } : null
    );
  }

  function handleAddSection() {
    setEditor((previous) =>
      previous
        ? {
            ...previous,
            sections: [
              ...previous.sections,
              {
                id: crypto.randomUUID(),
                title: "",
                instructions: "",
              },
            ],
          }
        : null
    );
  }

  function updateSection(
    id: string,
    field: "title" | "instructions",
    value: string
  ) {
    setEditor((previous) =>
      previous
        ? {
            ...previous,
            sections: previous.sections.map((section) =>
              section.id === id
                ? { ...section, [field]: value }
                : section
            ),
          }
        : null
    );
  }

  function removeSection(id: string) {
    setEditor((previous) =>
      previous
        ? {
            ...previous,
            sections: previous.sections.filter(
              (section) => section.id !== id
            ),
          }
        : null
    );
  }

  function moveSection(
    index: number,
    direction: "up" | "down"
  ) {
    setEditor((previous) => {
      if (!previous) return null;

      const sections = [...previous.sections];

      const targetIndex =
        direction === "up" ? index - 1 : index + 1;

      if (
        targetIndex < 0 ||
        targetIndex >= sections.length
      ) {
        return previous;
      }

      [sections[index], sections[targetIndex]] = [
        sections[targetIndex],
        sections[index],
      ];

      return { ...previous, sections };
    });
  }

  function toggleCognitiveLevel(level: string) {
    setEditor((previous) =>
      previous
        ? {
            ...previous,
            cognitiveLevels:
              previous.cognitiveLevels.includes(level)
                ? previous.cognitiveLevels.filter(
                    (item) => item !== level
                  )
                : [...previous.cognitiveLevels, level],
          }
        : null
    );
  }

  function handleSave() {
    if (!editor) return;

    setFormError("");

    if (!editor.name.trim()) {
      setFormError("Please enter a template name.");
      return;
    }

    if (editor.sections.length === 0) {
      setFormError(
        "Please add at least one template section."
      );
      return;
    }

    if (
      editor.sections.some(
        (section) => !section.title.trim()
      )
    ) {
      setFormError(
        "All template sections must have a title."
      );
      return;
    }

    if (
      editor.alignment === "Manual" &&
      editor.cognitiveLevels.length === 0
    ) {
      setFormError(
        "Please select at least one cognitive level."
      );
      return;
    }

    const savedTemplate: InstructionalTemplate = {
      ...editor,
      name: editor.name.trim(),
      description: editor.description.trim(),
      ownership: "Private",
      sections: editor.sections.map((section) => ({
        ...section,
        title: section.title.trim(),
        instructions: section.instructions.trim(),
      })),
      cognitiveLevels:
        editor.alignment === "Automatic"
          ? []
          : editor.cognitiveLevels,
      updatedAt: new Date().toLocaleDateString(),
    };

    setTemplates((previous) => {
      const exists = previous.some(
        (template) => template.id === savedTemplate.id
      );

      return exists
        ? previous.map((template) =>
            template.id === savedTemplate.id
              ? savedTemplate
              : template
          )
        : [savedTemplate, ...previous];
    });

    setEditor(null);
    setFilter("My Templates");
    setTypeFilter("All Types");
    setSearch("");
    setNotice("Template saved successfully.");
  }

  function handleDelete() {
    if (
      !deleteTarget ||
      deleteTarget.ownership === "Built-in"
    ) {
      return;
    }

    setTemplates((previous) =>
      previous.filter(
        (template) => template.id !== deleteTarget.id
      )
    );

    setDeleteTarget(null);
    setNotice("Template deleted successfully.");
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Instructional Templates
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Create, customize, and manage reusable instructional
            templates.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
        >
          <Plus size={18} />
          Create Template
        </button>

      </div>

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-3">

        {[
          {
            title: "Total Templates",
            value: templates.length,
            icon: LayoutTemplate,
            color: "bg-violet-100 text-violet-600",
          },
          {
            title: "Built-in Templates",
            value: builtInCount,
            icon: Lock,
            color: "bg-blue-100 text-blue-600",
          },
          {
            title: "My Templates",
            value: privateCount,
            icon: FolderOpen,
            color: "bg-emerald-100 text-emerald-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={24} />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  {item.title}
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}

      </div>

      {/* Information Banner */}

      <div className="flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">

        <Info
          size={20}
          className="mt-0.5 shrink-0 text-violet-600"
        />

        <div>
          <h3 className="text-sm font-semibold text-violet-800">
            Reusable instructional templates
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-violet-700">
            Built-in templates are read-only. Duplicate them
            to create personalized versions, or create your
            own private templates from scratch.
          </p>
        </div>

      </div>

      {/* Success Notice */}

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          {notice}

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Search and Filters */}

      <section className="rounded-2xl border bg-card shadow-sm">

        <div className="flex flex-wrap gap-2 border-b p-4">

          {(
            [
              "All Templates",
              "Built-in Templates",
              "My Templates",
            ] as Filter[]
          ).map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === item
                  ? "bg-violet-100 text-violet-700"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        <div className="flex flex-col gap-3 p-4 sm:flex-row">

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
            />

            <input
              aria-label="Search templates"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search templates..."
              className="w-full rounded-xl border bg-background py-3 pr-4 pl-10 text-sm outline-none focus:border-violet-400"
            />

          </div>

          <select
            aria-label="Filter template type"
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
            className="rounded-xl border bg-background px-4 py-3 text-sm outline-none focus:border-violet-400 sm:w-52"
          >
            <option>All Types</option>

            {templateTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>

        </div>

      </section>

      {/* Template Library */}

      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold">
          Template Library
        </h2>

        <span className="text-sm text-muted-foreground">
          {filteredTemplates.length} templates
        </span>

      </div>

      {filteredTemplates.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
            <FolderOpen
              size={28}
              className="text-muted-foreground"
            />
          </div>

          <h3 className="font-semibold">
            No templates found
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Try changing your search or creating a new
            template.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setFilter("All Templates");
              setTypeFilter("All Types");
            }}
            className="mt-5 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Reset Filters
          </button>

        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {filteredTemplates.map((template) => {
            const style = typeStyles[template.type];
            const Icon = style.icon;

            return (
              <article
                key={template.id}
                className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm transition hover:border-violet-200 hover:shadow-md"
              >

                <div className="flex items-start justify-between gap-3">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <span
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                      template.ownership === "Built-in"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-violet-50 text-violet-700"
                    }`}
                  >
                    {template.ownership === "Built-in" && (
                      <Lock size={12} />
                    )}

                    {template.ownership}
                  </span>

                </div>

                <h3 className="mt-4 font-semibold">
                  {template.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-violet-600">
                  {template.type}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {template.description ||
                    "No description provided."}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 text-xs text-muted-foreground">

                  <span className="flex items-center gap-1">
                    <Layers size={14} />
                    {template.sections.length} sections
                  </span>

                  <span>{template.updatedAt}</span>

                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4">

                  <button
                    type="button"
                    onClick={() => setPreview(template)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:bg-muted"
                  >
                    <Eye size={15} />
                    Preview
                  </button>

                  {template.ownership === "Built-in" ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleDuplicate(template)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-100"
                    >
                      <Copy size={15} />
                      Duplicate
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEdit(template)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-100"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      <button
                        type="button"
                        title="Duplicate template"
                        aria-label="Duplicate template"
                        onClick={() =>
                          handleDuplicate(template)
                        }
                        className="rounded-lg border p-2 text-muted-foreground hover:bg-muted"
                      >
                        <Copy size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete template"
                        aria-label="Delete template"
                        onClick={() =>
                          setDeleteTarget(template)
                        }
                        className="rounded-lg border border-red-100 p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}

                </div>

              </article>
            );
          })}

        </div>
      )}

      {/* Template Editor */}

      {editor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-editor-title"
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
          >

            <div className="flex items-center justify-between gap-3 border-b p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <LayoutTemplate size={22} />
                </div>

                <div>
                  <h2
                    id="template-editor-title"
                    className="font-semibold"
                  >
                    {templates.some(
                      (item) => item.id === editor.id
                    )
                      ? "Edit Template"
                      : "Create Template"}
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Customize your instructional template.
                  </p>
                </div>

              </div>

              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setEditor(null)}
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              >
                <X size={20} />
              </button>

            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6">

              {/* Basic Information */}

              <section className="space-y-4">

                <h3 className="font-semibold">
                  Basic Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="template-name"
                      className={labelClass}
                    >
                      Template Name *
                    </label>

                    <input
                      id="template-name"
                      value={editor.name}
                      onChange={(event) =>
                        updateEditor({
                          name: event.target.value,
                        })
                      }
                      placeholder="e.g. My Detailed Lesson Plan"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="template-type"
                      className={labelClass}
                    >
                      Template Type
                    </label>

                    <select
                      id="template-type"
                      value={editor.type}
                      onChange={(event) =>
                        updateEditor({
                          type: event.target
                            .value as TemplateType,
                        })
                      }
                      className={inputClass}
                    >
                      {templateTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="template-description"
                    className={labelClass}
                  >
                    Description
                  </label>

                  <textarea
                    id="template-description"
                    value={editor.description}
                    onChange={(event) =>
                      updateEditor({
                        description: event.target.value,
                      })
                    }
                    rows={3}
                    placeholder="Describe the purpose of this template."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="template-format"
                    className={labelClass}
                  >
                    Formatting Style
                  </label>

                  <select
                    id="template-format"
                    value={editor.formatting}
                    onChange={(event) =>
                      updateEditor({
                        formatting: event.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Standard</option>
                    <option>Academic</option>
                    <option>Minimal</option>
                    <option>Detailed</option>
                  </select>
                </div>

              </section>

              {/* Template Sections */}

              <section className="space-y-4 border-t pt-6">

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <h3 className="font-semibold">
                      Template Sections
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Define the structure and order of generated
                      content.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSection}
                    className="flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 hover:bg-violet-100"
                  >
                    <Plus size={16} />
                    Add Section
                  </button>

                </div>

                {editor.sections.map((section, index) => (
                  <div
                    key={section.id}
                    className="space-y-4 rounded-xl border bg-muted/20 p-4"
                  >

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex items-center gap-2">

                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold text-violet-700">
                          {index + 1}
                        </span>

                        <span className="text-sm font-medium">
                          Section {index + 1}
                        </span>

                      </div>

                      <div className="flex items-center gap-1">

                        <button
                          type="button"
                          aria-label="Move section up"
                          disabled={index === 0}
                          onClick={() =>
                            moveSection(index, "up")
                          }
                          className="rounded-lg border bg-card p-2 hover:bg-muted disabled:opacity-30"
                        >
                          <ArrowUp size={15} />
                        </button>

                        <button
                          type="button"
                          aria-label="Move section down"
                          disabled={
                            index ===
                            editor.sections.length - 1
                          }
                          onClick={() =>
                            moveSection(index, "down")
                          }
                          className="rounded-lg border bg-card p-2 hover:bg-muted disabled:opacity-30"
                        >
                          <ArrowDown size={15} />
                        </button>

                        <button
                          type="button"
                          aria-label="Remove section"
                          disabled={
                            editor.sections.length === 1
                          }
                          onClick={() =>
                            removeSection(section.id)
                          }
                          className="rounded-lg border border-red-100 bg-card p-2 text-red-500 hover:bg-red-50 disabled:opacity-30"
                        >
                          <Trash2 size={15} />
                        </button>

                      </div>

                    </div>

                    <div>
                      <label
                        htmlFor={`section-title-${section.id}`}
                        className={labelClass}
                      >
                        Section Title *
                      </label>

                      <input
                        id={`section-title-${section.id}`}
                        value={section.title}
                        onChange={(event) =>
                          updateSection(
                            section.id,
                            "title",
                            event.target.value
                          )
                        }
                        placeholder="e.g. Learning Objectives"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`section-instructions-${section.id}`}
                        className={labelClass}
                      >
                        Section Instructions
                      </label>

                      <textarea
                        id={`section-instructions-${section.id}`}
                        value={section.instructions}
                        onChange={(event) =>
                          updateSection(
                            section.id,
                            "instructions",
                            event.target.value
                          )
                        }
                        rows={3}
                        placeholder="Describe what content should appear in this section."
                        className={inputClass}
                      />
                    </div>

                  </div>
                ))}

              </section>

              {/* Cognitive Alignment */}

              <section className="space-y-4 border-t pt-6">

                <div>
                  <h3 className="font-semibold">
                    Cognitive-Level Settings
                  </h3>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Configure optional Revised Bloom's Taxonomy
                    preferences.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">

                  {(["Automatic", "Manual"] as const).map(
                    (mode) => (
                      <button
                        type="button"
                        key={mode}
                        aria-pressed={
                          editor.alignment === mode
                        }
                        onClick={() =>
                          updateEditor({
                            alignment: mode,
                          })
                        }
                        className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                          editor.alignment === mode
                            ? "border-violet-400 bg-violet-50 text-violet-700"
                            : "hover:bg-muted"
                        }`}
                      >
                        {mode} Alignment
                      </button>
                    )
                  )}

                </div>

                {editor.alignment === "Manual" && (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                    {bloomLevels.map((level) => (
                      <label
                        key={level}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${
                          editor.cognitiveLevels.includes(level)
                            ? "border-violet-400 bg-violet-50"
                            : "hover:bg-muted"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={editor.cognitiveLevels.includes(
                            level
                          )}
                          onChange={() =>
                            toggleCognitiveLevel(level)
                          }
                          className="h-4 w-4 accent-violet-600"
                        />

                        {level}
                      </label>
                    ))}

                  </div>
                )}

              </section>

              {/* Privacy Notice */}

              <div className="flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">

                <Lock
                  size={18}
                  className="mt-0.5 shrink-0 text-violet-600"
                />

                <p className="text-sm leading-relaxed text-violet-700">
                  This template is private. Changes to this
                  template will not modify previously generated
                  instructional materials.
                </p>

              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {formError}
                </div>
              )}

            </div>

            {/* Editor Footer */}

            <div className="flex flex-wrap justify-end gap-3 border-t p-5">

              <button
                type="button"
                onClick={() => setEditor(null)}
                className="rounded-xl border px-5 py-3 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
              >
                <Save size={17} />
                Save Template
              </button>

            </div>

          </section>

        </div>
      )}

      {/* Template Preview */}

      {preview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-preview-title"
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl"
          >

            <div className="flex items-center justify-between gap-3 border-b p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Eye size={22} />
                </div>

                <div>
                  <h2
                    id="template-preview-title"
                    className="font-semibold"
                  >
                    Template Preview
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Review template structure and settings.
                  </p>
                </div>

              </div>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              >
                <X size={20} />
              </button>

            </div>

            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">

              <div className="rounded-xl border bg-muted/30 p-5">

                <div className="flex flex-wrap items-center gap-2">

                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    {preview.type}
                  </span>

                  <span className="rounded-full border bg-card px-3 py-1 text-xs">
                    {preview.ownership}
                  </span>

                </div>

                <h3 className="mt-4 text-xl font-bold">
                  {preview.name}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {preview.description ||
                    "No description provided."}
                </p>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                <div className="rounded-xl border p-4">

                  <p className="text-xs text-muted-foreground">
                    Formatting Style
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {preview.formatting}
                  </p>

                </div>

                <div className="rounded-xl border p-4">

                  <p className="text-xs text-muted-foreground">
                    Cognitive Alignment
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {preview.alignment}
                  </p>

                </div>

              </div>

              {preview.alignment === "Manual" && (
                <div className="flex flex-wrap gap-2">

                  {preview.cognitiveLevels.map((level) => (
                    <span
                      key={level}
                      className="rounded-full bg-violet-100 px-3 py-1 text-xs text-violet-700"
                    >
                      {level}
                    </span>
                  ))}

                </div>
              )}

              <div className="space-y-3">

                <h3 className="font-semibold">
                  Template Structure
                </h3>

                {preview.sections.map((section, index) => (
                  <div
                    key={section.id}
                    className="flex items-start gap-3 rounded-xl border p-4"
                  >

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-sm font-semibold text-violet-700">
                      {index + 1}
                    </span>

                    <div>
                      <h4 className="text-sm font-semibold">
                        {section.title}
                      </h4>

                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {section.instructions ||
                          "No additional instructions."}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t p-5">

              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-xl border px-5 py-3 text-sm font-medium hover:bg-muted"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleDuplicate(preview)}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
              >
                <Copy size={17} />
                Duplicate Template
              </button>

            </div>

          </section>

        </div>
      )}

      {/* Delete Confirmation */}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-template-title"
            className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-2xl"
          >

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <Trash2 size={24} />
            </div>

            <h2
              id="delete-template-title"
              className="text-lg font-semibold"
            >
              Delete Template?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Are you sure you want to delete{" "}
              <strong>{deleteTarget.name}</strong>?
              Previously generated materials will not be
              affected.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border px-4 py-2.5 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete Template
              </button>

            </div>

          </section>

        </div>
      )}

    </div>
  );
}
