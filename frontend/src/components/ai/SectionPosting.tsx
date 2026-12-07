import { useContext, useState } from "react";

import {
  X,
  Send,
  CalendarDays,
  Users,
  BookOpen,
  Clock,
  CheckCircle2,
  Info,
  Search,
} from "lucide-react";

import { ClassContext } from "@/context/class-context";

type PostingMode = "now" | "scheduled";

type PostingData = {
  title: string;
  instructions: string;
  classIds: string[];
  mode: PostingMode;
  availableAt: string;
  deadline: string;
  status: "Published" | "Scheduled";
};

type SectionPostingProps = {
  title: string;
  type: string;
  onClose: () => void;
  onPost: (data: PostingData) => void;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

const labelClass =
  "mb-2 block text-sm font-medium text-slate-700";

export default function SectionPosting({
  title,
  type,
  onClose,
  onPost,
}: SectionPostingProps) {
  const context = useContext(ClassContext);

  const [postingTitle, setPostingTitle] =
    useState(title);

  const [instructions, setInstructions] =
    useState("");

  const [selectedClasses, setSelectedClasses] =
    useState<string[]>([]);

  const [search, setSearch] = useState("");

  const [mode, setMode] =
    useState<PostingMode>("now");

  const [availableAt, setAvailableAt] =
    useState("");

  const [deadline, setDeadline] =
    useState("");

  const [error, setError] = useState("");

  const [showConfirmation, setShowConfirmation] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const activeClasses = (
    context?.classes ?? []
  ).filter(
    (item) => item.status === "Active"
  );

  const filteredClasses = activeClasses.filter(
    (item) =>
      `${item.name} ${item.subjectCode} ${item.section}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const selectedItems = activeClasses.filter(
    (item) => selectedClasses.includes(item.id)
  );

  const totalStudents = selectedItems.reduce(
    (total, item) => total + item.students,
    0
  );

  const isAssessment =
    type === "Activity" || type === "Quiz";

  const allSelected =
    activeClasses.length > 0 &&
    activeClasses.every((item) =>
      selectedClasses.includes(item.id)
    );

  function toggleClass(id: string) {
    setSelectedClasses((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    setError("");
  }

  function toggleAllClasses() {
    if (allSelected) {
      setSelectedClasses([]);
    } else {
      setSelectedClasses(
        activeClasses.map((item) => item.id)
      );
    }

    setError("");
  }

  function validatePosting() {
    if (!postingTitle.trim()) {
      setError("Please enter a posting title.");
      return;
    }

    if (selectedItems.length === 0) {
      setError(
        "Please select at least one class or section."
      );
      return;
    }

    if (mode === "scheduled") {
      if (!availableAt) {
        setError(
          "Please select an availability date and time."
        );
        return;
      }

      if (
        new Date(availableAt).getTime() <= Date.now()
      ) {
        setError(
          "The scheduled date must be in the future."
        );
        return;
      }
    }

    if (isAssessment && !deadline) {
      setError(
        "Please specify an assessment deadline."
      );
      return;
    }

    if (isAssessment && deadline) {
      const startTime =
        mode === "scheduled"
          ? new Date(availableAt).getTime()
          : Date.now();

      if (
        new Date(deadline).getTime() <= startTime
      ) {
        setError(
          "The deadline must be after the availability date."
        );
        return;
      }
    }

    setError("");
    setShowConfirmation(true);
  }

  function confirmPosting() {
    const data: PostingData = {
      title: postingTitle.trim(),
      instructions: instructions.trim(),
      classIds: selectedItems.map(
        (item) => item.id
      ),
      mode,
      availableAt:
        mode === "now"
          ? new Date().toISOString()
          : new Date(availableAt).toISOString(),
      deadline:
        isAssessment && deadline
          ? new Date(deadline).toISOString()
          : "",
      status:
        mode === "now"
          ? "Published"
          : "Scheduled",
    };

    onPost(data);
    setShowConfirmation(false);
    setSuccess(true);
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="posting-heading"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Send size={21} />
            </div>

            <div>
              <h2
                id="posting-heading"
                className="font-semibold text-slate-900"
              >
                Post to Class
              </h2>

              <p className="text-xs text-slate-500">
                Configure material publication
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close posting window"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">

            <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={42} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              {mode === "now"
                ? "Material Published"
                : "Material Scheduled"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {postingTitle}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {selectedItems.length} classes ·{" "}
              {totalStudents} students
            </p>

            <p className="mt-4 text-xs text-amber-600">
              Frontend simulation only. Actual
              publication requires backend integration.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-violet-600 px-8 py-3 text-sm font-medium text-white hover:bg-violet-700"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-y-auto p-6">

              {/* Approved Material */}

              <div className="mb-6 flex items-center gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">

                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <BookOpen size={21} />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-slate-900">
                    {title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {type}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  Approved
                </span>
              </div>

              <div className="grid gap-6 lg:grid-cols-[1fr_280px]">

                <div className="space-y-6">

                  {/* Posting Information */}

                  <section>
                    <h3 className="mb-4 font-semibold text-slate-900">
                      Posting Information
                    </h3>

                    <label
                      htmlFor="posting-title"
                      className={labelClass}
                    >
                      Posting Title *
                    </label>

                    <input
                      id="posting-title"
                      value={postingTitle}
                      onChange={(event) =>
                        setPostingTitle(
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />

                    <label
                      htmlFor="posting-instructions"
                      className={`${labelClass} mt-4`}
                    >
                      Instructions for Students
                    </label>

                    <textarea
                      id="posting-instructions"
                      rows={4}
                      value={instructions}
                      onChange={(event) =>
                        setInstructions(
                          event.target.value
                        )
                      }
                      placeholder="Enter additional instructions for your students..."
                      className={`${inputClass} resize-y`}
                    />
                  </section>

                  {/* Class Selection */}

                  <section>
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold text-slate-900">
                        Select Classes *
                      </h3>

                      <button
                        type="button"
                        onClick={toggleAllClasses}
                        className="text-sm font-medium text-violet-600 hover:text-violet-700"
                      >
                        {allSelected
                          ? "Deselect All"
                          : "Select All"}
                      </button>
                    </div>

                    <div className="relative mb-3">
                      <Search
                        size={17}
                        className="absolute left-3 top-3.5 text-slate-400"
                      />

                      <input
                        value={search}
                        onChange={(event) =>
                          setSearch(
                            event.target.value
                          )
                        }
                        placeholder="Search classes..."
                        aria-label="Search classes"
                        className={`${inputClass} pl-10`}
                      />
                    </div>

                    <div className="max-h-72 space-y-2 overflow-y-auto">

                      {filteredClasses.length === 0 && (
                        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
                          No active classes found.
                        </div>
                      )}

                      {filteredClasses.map((item) => {
                        const selected =
                          selectedClasses.includes(
                            item.id
                          );

                        return (
                          <label
                            key={item.id}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                              selected
                                ? "border-violet-400 bg-violet-50"
                                : "border-slate-200 hover:bg-slate-50"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() =>
                                toggleClass(item.id)
                              }
                              className="size-4 accent-violet-600"
                            />

                            <div className="flex size-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                              <Users size={19} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-slate-900">
                                {item.name}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {item.subjectCode} ·{" "}
                                {item.section}
                              </p>
                            </div>

                            <span className="text-xs text-slate-500">
                              {item.students} students
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </section>

                  {/* Publication Schedule */}

                  <section>
                    <h3 className="mb-4 font-semibold text-slate-900">
                      Publication Schedule
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">

                      <button
                        type="button"
                        onClick={() => {
                          setMode("now");
                          setError("");
                        }}
                        className={`rounded-xl border p-4 text-left ${
                          mode === "now"
                            ? "border-violet-500 bg-violet-50"
                            : "border-slate-200"
                        }`}
                      >
                        <Send
                          size={20}
                          className="mb-3 text-violet-600"
                        />

                        <p className="text-sm font-medium">
                          Post Now
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Make available immediately
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMode("scheduled");
                          setError("");
                        }}
                        className={`rounded-xl border p-4 text-left ${
                          mode === "scheduled"
                            ? "border-violet-500 bg-violet-50"
                            : "border-slate-200"
                        }`}
                      >
                        <CalendarDays
                          size={20}
                          className="mb-3 text-violet-600"
                        />

                        <p className="text-sm font-medium">
                          Schedule Post
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          Publish at a specified time
                        </p>
                      </button>
                    </div>

                    {mode === "scheduled" && (
                      <div className="mt-4">
                        <label
                          htmlFor="availability-date"
                          className={labelClass}
                        >
                          Availability Date and Time *
                        </label>

                        <input
                          id="availability-date"
                          type="datetime-local"
                          value={availableAt}
                          onChange={(event) =>
                            setAvailableAt(
                              event.target.value
                            )
                          }
                          className={inputClass}
                        />
                      </div>
                    )}

                    {isAssessment && (
                      <div className="mt-4">
                        <label
                          htmlFor="posting-deadline"
                          className={labelClass}
                        >
                          Submission Deadline *
                        </label>

                        <input
                          id="posting-deadline"
                          type="datetime-local"
                          value={deadline}
                          onChange={(event) =>
                            setDeadline(
                              event.target.value
                            )
                          }
                          className={inputClass}
                        />

                        <p className="mt-2 text-xs text-slate-500">
                          Specify when students must
                          submit this assessment.
                        </p>
                      </div>
                    )}
                  </section>
                </div>

                {/* Posting Summary */}

                <aside className="space-y-4">

                  <div className="rounded-xl border border-slate-200 p-5">
                    <h3 className="mb-5 flex items-center gap-2 font-semibold text-slate-900">
                      <Send
                        size={17}
                        className="text-violet-600"
                      />
                      Posting Summary
                    </h3>

                    <div className="space-y-4 text-sm">

                      <div>
                        <p className="text-xs text-slate-500">
                          Material Type
                        </p>

                        <p className="mt-1 font-medium">
                          {type}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Selected Classes
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-violet-600">
                          {selectedItems.length}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">
                          Total Students
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-slate-900">
                          {totalStudents}
                        </p>
                      </div>

                      <div className="border-t border-slate-200 pt-4">
                        <p className="text-xs text-slate-500">
                          Publication
                        </p>

                        <p className="mt-2 flex items-center gap-2 font-medium">
                          <Clock
                            size={16}
                            className="text-violet-600"
                          />

                          {mode === "now"
                            ? "Immediately"
                            : "Scheduled"}
                        </p>

                        {mode === "scheduled" &&
                          availableAt && (
                            <p className="mt-2 text-xs text-slate-500">
                              {new Date(
                                availableAt
                              ).toLocaleString()}
                            </p>
                          )}
                      </div>

                      {isAssessment && deadline && (
                        <div>
                          <p className="text-xs text-slate-500">
                            Submission Deadline
                          </p>

                          <p className="mt-1 font-medium">
                            {new Date(
                              deadline
                            ).toLocaleString()}
                          </p>
                        </div>
                      )}

                      {selectedItems.length > 0 && (
                        <div className="border-t border-slate-200 pt-4">
                          <p className="mb-3 text-xs text-slate-500">
                            Selected Sections
                          </p>

                          <div className="space-y-2">
                            {selectedItems.map(
                              (item) => (
                                <div
                                  key={item.id}
                                  className="rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-700"
                                >
                                  {item.name} —{" "}
                                  {item.section}
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
                    <h4 className="flex items-center gap-2 text-sm font-medium text-violet-700">
                      <Info size={16} />
                      Teacher Control
                    </h4>

                    <p className="mt-2 text-xs leading-relaxed text-violet-700">
                      Only approved instructional
                      materials should be published
                      to selected classes.
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-700">
                    This is a frontend demonstration.
                    Actual publication and scheduling
                    require backend integration.
                  </div>
                </aside>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                >
                  {error}
                </div>
              )}
            </div>

            {/* Footer */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 p-5">

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={validatePosting}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white hover:bg-violet-700"
              >
                {mode === "now" ? (
                  <Send size={17} />
                ) : (
                  <CalendarDays size={17} />
                )}

                {mode === "now"
                  ? "Post Material"
                  : "Schedule Material"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Confirmation Dialog */}

      {showConfirmation && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 p-4">

          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-posting-heading"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Send size={23} />
            </div>

            <h3
              id="confirm-posting-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Confirm Publication
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              You are about to{" "}
              {mode === "now"
                ? "publish"
                : "schedule"}{" "}
              this material for{" "}
              <strong>
                {selectedItems.length} classes
              </strong>{" "}
              with{" "}
              <strong>
                {totalStudents} students
              </strong>
              .
            </p>

            <p className="mt-3 text-xs text-amber-600">
              This action is a frontend simulation.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  setShowConfirmation(false)
                }
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmPosting}
                className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}