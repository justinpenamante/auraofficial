
import { useState } from "react";
import {
  BookOpen,
  Users,
  Layers,
  Plus,
  Search,
  LayoutGrid,
  List,
  MoreVertical,
  Copy,
  Check,
  ArrowRight,
  Archive,
  ArchiveRestore,
  Pencil,
  X,
  FolderOpen,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

type ClassItem = {
  id: string;
  name: string;
  subjectCode: string;
  section: string;
  joinCode: string;
  students: number;
  color: string;
  status: "Active" | "Archived";
};

const initialClasses: ClassItem[] = [
  {
    id: "1",
    name: "Introduction to Programming",
    subjectCode: "CS101",
    section: "Section A",
    joinCode: "PRG-A21",
    students: 32,
    color: "#7c3aed",
    status: "Active",
  },
  {
    id: "2",
    name: "Database Management",
    subjectCode: "CS102",
    section: "Section B",
    joinCode: "DBM-B32",
    students: 30,
    color: "#2563eb",
    status: "Active",
  },
  {
    id: "3",
    name: "Web Development",
    subjectCode: "CS103",
    section: "Section C",
    joinCode: "WEB-C43",
    students: 28,
    color: "#059669",
    status: "Active",
  },
  {
    id: "4",
    name: "Data Structures",
    subjectCode: "CS104",
    section: "Section D",
    joinCode: "DST-D54",
    students: 35,
    color: "#d97706",
    status: "Active",
  },
  {
    id: "5",
    name: "Computer Networks",
    subjectCode: "CS105",
    section: "Section E",
    joinCode: "NET-E65",
    students: 25,
    color: "#db2777",
    status: "Active",
  },
  {
    id: "6",
    name: "Software Engineering",
    subjectCode: "CS106",
    section: "Section F",
    joinCode: "SWE-F76",
    students: 30,
    color: "#0891b2",
    status: "Active",
  },
];

const classColors = [
  "#7c3aed",
  "#2563eb",
  "#059669",
  "#d97706",
  "#db2777",
  "#0891b2",
];

const emptyForm = {
  name: "",
  subjectCode: "",
  section: "",
  color: "#7c3aed",
};

export default function Classes() {
  const [classes, setClasses] = useState(initialClasses);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Classes");
  const [view, setView] = useState<"grid" | "list">("grid");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] =
    useState<ClassItem | null>(null);

  const [selectedClassId, setSelectedClassId] =
    useState<string | null>(null);

  const [openMenu, setOpenMenu] =
    useState<string | null>(null);

  const [copiedId, setCopiedId] =
    useState<string | null>(null);

  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const activeClasses = classes.filter(
    (item) => item.status === "Active"
  );

  const totalStudents = activeClasses.reduce(
    (total, item) => total + item.students,
    0
  );

  const selectedClass = classes.find(
    (item) => item.id === selectedClassId
  );

  const filteredClasses = classes.filter((item) => {
    const matchesSearch = `
      ${item.name}
      ${item.subjectCode}
      ${item.section}
      ${item.joinCode}
    `
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesFilter =
      filter === "All Classes" ||
      item.status === filter;

    return matchesSearch && matchesFilter;
  });

  function showMessage(text: string) {
    setMessage(text);
  }

  function openCreateModal() {
    setEditingClass(null);
    setForm(emptyForm);
    setIsModalOpen(true);
    setOpenMenu(null);
  }

  function openEditModal(item: ClassItem) {
    setEditingClass(item);

    setForm({
      name: item.name,
      subjectCode: item.subjectCode,
      section: item.section,
      color: item.color,
    });

    setOpenMenu(null);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingClass(null);
    setForm(emptyForm);
  }

  function generateJoinCode() {
    let code: string;

    do {
      code = crypto.randomUUID()
        .replace(/-/g, "")
        .slice(0, 6)
        .toUpperCase();
    } while (
      classes.some((item) => item.joinCode === code)
    );

    return code;
  }

  function handleSaveClass() {
    const name = form.name.trim();
    const subjectCode = form.subjectCode.trim();
    const section = form.section.trim();

    if (!name || !subjectCode || !section) {
      return;
    }

    const duplicate = classes.some(
      (item) =>
        item.id !== editingClass?.id &&
        item.subjectCode.toLowerCase() ===
          subjectCode.toLowerCase() &&
        item.section.toLowerCase() ===
          section.toLowerCase()
    );

    if (duplicate) {
      showMessage(
        "This subject and section already exist."
      );
      return;
    }

    if (editingClass) {
      setClasses((previous) =>
        previous.map((item) =>
          item.id === editingClass.id
            ? {
                ...item,
                name,
                subjectCode,
                section,
                color: form.color,
              }
            : item
        )
      );

      showMessage("Class updated successfully.");
    } else {
      const newClass: ClassItem = {
        id: crypto.randomUUID(),
        name,
        subjectCode,
        section,
        joinCode: generateJoinCode(),
        students: 0,
        color: form.color,
        status: "Active",
      };

      setClasses((previous) => [
        newClass,
        ...previous,
      ]);

      setFilter("All Classes");
      setSearch("");

      showMessage("Class created successfully.");
    }

    closeModal();
  }

  function toggleArchive(item: ClassItem) {
    const isArchived = item.status === "Archived";

    setClasses((previous) =>
      previous.map((classItem) =>
        classItem.id === item.id
          ? {
              ...classItem,
              status: isArchived
                ? "Active"
                : "Archived",
            }
          : classItem
      )
    );

    setOpenMenu(null);

    showMessage(
      isArchived
        ? "Class restored successfully."
        : "Class archived successfully."
    );
  }

  async function copyJoinCode(item: ClassItem) {
    try {
      await navigator.clipboard.writeText(
        item.joinCode
      );

      setCopiedId(item.id);

      showMessage("Join code copied to clipboard.");

      window.setTimeout(() => {
        setCopiedId((current) =>
          current === item.id ? null : current
        );
      }, 2000);
    } catch {
      showMessage("Unable to copy the join code.");
    }
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Classes & Sections
          </h1>

          <p className="mt-1 text-muted-foreground">
            Manage your classes, sections, and student rosters.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Create Class
        </button>
      </div>

      {/* Notification Message */}
      {message && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3"
        >
          <p className="text-sm text-primary">
            {message}
          </p>

          <button
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Classes"
          value={classes.length}
          description="Created classes"
          icon={BookOpen}
        />

        <StatCard
          title="Active Sections"
          value={activeClasses.length}
          description="Currently active"
          icon={Layers}
        />

        <StatCard
          title="Total Students"
          value={totalStudents}
          description="Enrolled in active classes"
          icon={Users}
        />
      </div>

      {/* Class List Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            My Classes
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your teaching classes.
          </p>
        </div>

        <span className="text-sm text-muted-foreground">
          {filteredClasses.length} classes
        </span>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center">

        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search classes, subjects, or sections..."
            className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </div>

        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value)
          }
          className="rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
        >
          <option>All Classes</option>
          <option>Active</option>
          <option>Archived</option>
        </select>

        {/* Grid and List Toggle */}
        <div className="flex w-fit items-center gap-1 rounded-lg border bg-background p-1">
          <button
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={`rounded-md p-2 transition-colors ${
              view === "grid"
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>

          <button
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={`rounded-md p-2 transition-colors ${
              view === "list"
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Class Details Preview */}
      {selectedClass && (
        <section className="space-y-4 rounded-xl border bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                {selectedClass.name}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {selectedClass.subjectCode} ·{" "}
                {selectedClass.section}
              </p>
            </div>

            <button
              onClick={() => setSelectedClassId(null)}
              aria-label="Close class details"
              className="rounded-lg p-2 hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Enrolled Students
              </p>

              <p className="mt-2 text-2xl font-bold">
                {selectedClass.students}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Join Code
              </p>

              <p className="mt-2 text-xl font-bold text-primary">
                {selectedClass.joinCode}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Status
              </p>

              <p className="mt-2 font-semibold">
                {selectedClass.status}
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            The complete class workspace and student roster
            will be available in the next development stage.
          </p>
        </section>
      )}

      {/* Class Cards */}
      {filteredClasses.length > 0 ? (
        <div
          className={`grid gap-5 ${
            view === "grid"
              ? "grid-cols-1 md:grid-cols-2 2xl:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {filteredClasses.map((item) => (
            <article
              key={item.id}
              className="relative rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Colored Top Border */}
              <div
                className="h-1.5 rounded-t-xl"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <div className="space-y-4 p-5">

                {/* Class Card Header */}
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${item.color}15`,
                      color: item.color,
                    }}
                  >
                    <BookOpen className="h-6 w-6" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.status}
                    </span>

                    {/* Card Options */}
                    <div className="relative">
                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === item.id
                              ? null
                              : item.id
                          )
                        }
                        aria-label="Class options"
                        aria-expanded={openMenu === item.id}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>

                      {openMenu === item.id && (
                        <div className="absolute right-0 top-10 z-20 w-44 rounded-lg border bg-card p-1 shadow-lg">
                          <button
                            onClick={() =>
                              openEditModal(item)
                            }
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
                          >
                            <Pencil className="h-4 w-4" />
                            Edit Class
                          </button>

                          <button
                            onClick={() =>
                              toggleArchive(item)
                            }
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
                          >
                            {item.status === "Active" ? (
                              <>
                                <Archive className="h-4 w-4" />
                                Archive Class
                              </>
                            ) : (
                              <>
                                <ArchiveRestore className="h-4 w-4" />
                                Restore Class
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Class Information */}
                <div>
                  <h3 className="text-lg font-semibold">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.subjectCode} · {item.section}
                  </p>
                </div>

                {/* Student Count */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />

                  <span>
                    {item.students} enrolled students
                  </span>
                </div>

                {/* Join Code */}
                <div className="flex items-center justify-between rounded-lg border border-primary/10 bg-primary/5 p-3">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Join Code
                    </p>

                    <p className="mt-1 font-mono text-base font-bold tracking-wider text-primary">
                      {item.joinCode}
                    </p>
                  </div>

                  <button
                    onClick={() => copyJoinCode(item)}
                    aria-label="Copy join code"
                    title="Copy join code"
                    className="rounded-lg p-2 text-primary transition-colors hover:bg-primary/10"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* View Class */}
                <div className="border-t pt-4">
                  <button
                    onClick={() => {
                      setSelectedClassId(item.id);
                      setOpenMenu(null);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                  >
                    View Class
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card px-6 py-16 text-center shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FolderOpen className="h-8 w-8" />
          </div>

          <h3 className="text-lg font-semibold">
            No classes found
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Try changing your search or filter,
            or create a new class.
          </p>

          <button
            onClick={openCreateModal}
            className="mt-5 flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
          >
            <Plus className="h-4 w-4" />
            Create Class
          </button>
        </div>
      )}

      {/* Create and Edit Class Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="class-modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border bg-card shadow-xl"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                closeModal();
              }
            }}
          >

            {/* Modal Header */}
            <div className="flex items-start justify-between border-b p-6">
              <div>
                <h2
                  id="class-modal-title"
                  className="text-xl font-semibold"
                >
                  {editingClass
                    ? "Edit Class"
                    : "Create New Class"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {editingClass
                    ? "Update your class information."
                    : "Enter the information for your new class."}
                </p>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSaveClass();
              }}
            >
              <div className="space-y-5 p-6">

                {/* Class Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="class-name"
                    className="text-sm font-medium"
                  >
                    Class / Subject Name
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="class-name"
                    type="text"
                    required
                    autoFocus
                    value={form.name}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. Introduction to Computing"
                    className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                {/* Subject Code */}
                <div className="space-y-2">
                  <label
                    htmlFor="subject-code"
                    className="text-sm font-medium"
                  >
                    Subject Code
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="subject-code"
                    type="text"
                    required
                    value={form.subjectCode}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        subjectCode: event.target.value,
                      })
                    }
                    placeholder="e.g. CS107"
                    className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                {/* Section */}
                <div className="space-y-2">
                  <label
                    htmlFor="section-name"
                    className="text-sm font-medium"
                  >
                    Section Name
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="section-name"
                    type="text"
                    required
                    value={form.section}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        section: event.target.value,
                      })
                    }
                    placeholder="e.g. Section G"
                    className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                {/* Class Color */}
                <div className="space-y-3">
                  <p className="text-sm font-medium">
                    Class Color
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {classColors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        aria-label={`Select color ${color}`}
                        aria-pressed={form.color === color}
                        onClick={() =>
                          setForm({
                            ...form,
                            color,
                          })
                        }
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110 ${
                          form.color === color
                            ? "ring-2 ring-primary ring-offset-2"
                            : ""
                        }`}
                        style={{
                          backgroundColor: color,
                        }}
                      >
                        {form.color === color && (
                          <Check className="h-4 w-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Join Code Information */}
                {!editingClass && (
                  <div className="rounded-lg border border-primary/10 bg-primary/5 p-3">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      A unique join code will be automatically
                      generated for this class.
                    </p>
                  </div>
                )}

                {message && (
                  <p
                    role="status"
                    className="text-sm text-primary"
                  >
                    {message}
                  </p>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 border-t p-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    !form.name.trim() ||
                    !form.subjectCode.trim() ||
                    !form.section.trim()
                  }
                  className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingClass
                    ? "Save Changes"
                    : "Create Class"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
