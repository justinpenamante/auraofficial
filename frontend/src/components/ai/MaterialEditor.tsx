import DocumentExport from "./DocumentExport";
import SectionPosting from "./SectionPosting";
import { useState } from "react";
import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";

import {
  ArrowLeft,
  Download,
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Eye,
  Pencil,
  Save,
  FileText,
  CheckCircle2,
  Undo2,
  Redo2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  X,
  Info,
} from "lucide-react";

interface MaterialEditorProps {
  title: string;
  content: string;
  type: string;
  status: "Draft" | "Approved";
  onReturnToDraft: () => void;
  onClose: () => void;
  onSave: (title: string, content: string) => void;
  onApprove?: (title: string, content: string) => void;
}

export default function MaterialEditor({
  title,
  content,
  type,
  onClose,
  onSave,
  onApprove,
  status,
  onReturnToDraft,
}: MaterialEditorProps) {
  const [documentTitle, setDocumentTitle] =
    useState(title);

  const [mode, setMode] =
    useState<"edit" | "preview">(status === "Approved" ? "preview" : "edit");

  const isApproved = status === "Approved";

  const [showPosting, setShowPosting] = useState(false);

  const [showExport, setShowExport] = useState(false);

  const [postingStatus, setPostingStatus] =
    useState<"Published" | "Scheduled" | null>(null);

  const reviewItems = [
    "Content is accurate and appropriate.",
    "Content aligns with learning objectives.",
    "Material is complete and ready for use.",
  ];

  const [reviewChecks, setReviewChecks] =
    useState<boolean[]>([false, false, false]);

  const reviewComplete = reviewChecks.every(Boolean);

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [initialContent] = useState(() => {
    if (/^<(p|h[1-6]|ul|ol|blockquote|pre)(\s|>)/i.test(content.trim())) {
      return content;
    }

    const escapeText = (text: string) =>
      text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    return content
      .split(/\r?\n/)
      .map((line) => `<p>${escapeText(line) || "<br>"}</p>`)
      .join("");
  });

  const [documentContent, setDocumentContent] =
    useState(initialContent);

  const [plainText, setPlainText] = useState(content);

  const editor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder: "Start editing your material...",
      }),
    ],
    content: initialContent,
    editable: !isApproved,
    editorProps: {
      attributes: {
        class: "min-h-160 outline-none text-sm leading-7 wrap-break-word [&_p]:mb-2 [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:font-bold [&_em]:italic [&_u]:underline",
      },
    },
    onCreate: ({ editor }) => {
      setDocumentContent(editor.getHTML());
      setPlainText(editor.getText());
    },
    onUpdate: ({ editor }) => {
      setDocumentContent(editor.getHTML());
      setPlainText(editor.getText());
      setNotice("");
      setReviewChecks([false, false, false]);
    },
  });

  const toolbarState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      underline: editor?.isActive("underline") ?? false,
      heading1: editor?.isActive("heading", { level: 1 }) ?? false,
      heading2: editor?.isActive("heading", { level: 2 }) ?? false,
      bulletList: editor?.isActive("bulletList") ?? false,
      orderedList: editor?.isActive("orderedList") ?? false,
      left: editor?.isActive({ textAlign: "left" }) ?? false,
      center: editor?.isActive({ textAlign: "center" }) ?? false,
      right: editor?.isActive({ textAlign: "right" }) ?? false,
      canUndo: editor?.can().undo() ?? false,
      canRedo: editor?.can().redo() ?? false,
    }),
  });

  const wordCount = plainText.trim()
    ? plainText.trim().split(/\s+/).length
    : 0;

  const characterCount = plainText.length;

  const hasChanges =
    documentTitle !== title ||
    documentContent !== initialContent;

  function changeMode(value: "edit" | "preview") {
    editor?.setEditable(value === "edit" && !isApproved);
    setMode(value);
  }
  function validateDocument() {
    if (!documentTitle.trim()) {
      setError("Document title is required.");
      return false;
    }

    if (!plainText.trim()) {
      setError("Document content cannot be empty.");
      return false;
    }

    setError("");
    return true;
  }

  function handleSave() {
    if (isApproved || !validateDocument()) return;

    onSave(
      documentTitle.trim(),
      documentContent
    );

    setNotice("Material saved successfully.");
  }

  function handleApprove() {
    if (isApproved || !reviewComplete ||
        !validateDocument() || !onApprove) return;

    if (!window.confirm(
      "Approve this material for classroom use?"
    )) return;

    onApprove(
      documentTitle.trim(),
      documentContent
    );

    setNotice("Material approved successfully.");
  }

  function handleClose() {
    if (
      !isApproved && hasChanges &&
      !window.confirm(
        "You have unsaved changes. Close the editor?"
      )
    ) {
      return;
    }

    onClose();
  }

  const toolbarButton =
    "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">

      {/* Header */}

      <header className="flex flex-wrap items-center justify-between gap-4 border-b bg-card px-6 py-4">

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border p-2.5 transition-colors hover:bg-muted"
            title="Back to AI Assistant"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <FileText className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-lg font-semibold">
              Material Editor
            </h1>

            <p className="text-sm text-muted-foreground">
              Review and customize instructional content
            </p>
          </div>

        </div>

        <div className="flex flex-wrap items-center gap-3">

          <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
  isApproved
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-600"
}`}>
  {status}
</span>

          <button
            type="button"
            onClick={handleSave}
            disabled={isApproved}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>

          {isApproved && (
            <button
              type="button"
              onClick={() => setShowExport(true)}
              className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-100"
            >
              <Download className="h-4 w-4" />
              Export Material
            </button>
          )}

          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
            title="Close editor"
          >
            <X className="h-5 w-5" />
          </button>

        </div>

      </header>

      {/* Main workspace */}

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-muted/40">

        <div className="mx-auto w-full max-w-7xl p-5 lg:p-8">

          {notice && (
            <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">

              <CheckCircle2 className="h-5 w-5" />

              <span className="flex-1">
                {notice}
              </span>

              <button
                type="button"
                onClick={() => setNotice("")}
                title="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>

            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="grid gap-6 xl:grid-cols-[1fr_300px]">

            {/* Editor panel */}

            <section className="min-w-0 overflow-hidden rounded-2xl border bg-card shadow-sm">

              {/* Document title */}

              <div className="border-b p-5">

                <label
                  htmlFor="material-title"
                  className="mb-2 block text-sm font-medium"
                >
                  Document Title
                </label>

                <input
                  id="material-title"
                  value={documentTitle}
                  readOnly={isApproved}
                  onChange={(event) => {
                    setDocumentTitle(event.target.value);
                    setNotice("");
      setReviewChecks([false, false, false]);
                  }}
                  placeholder="Enter document title"
                  className="w-full rounded-xl border bg-muted/40 px-4 py-3 text-lg font-semibold outline-none focus:border-violet-500"
                />

              </div>

                            {/* Toolbar */}

              <div className="flex flex-wrap items-center gap-1 border-b bg-card px-4 py-3">

                {[
                  { label: "Undo", icon: Undo2, action: () => editor?.chain().focus().undo().run(), active: false, disabled: !toolbarState?.canUndo },
                  { label: "Redo", icon: Redo2, action: () => editor?.chain().focus().redo().run(), active: false, disabled: !toolbarState?.canRedo },
                  { label: "Bold", icon: Bold, action: () => editor?.chain().focus().toggleBold().run(), active: toolbarState?.bold },
                  { label: "Italic", icon: Italic, action: () => editor?.chain().focus().toggleItalic().run(), active: toolbarState?.italic },
                  { label: "Underline", icon: Underline, action: () => editor?.chain().focus().toggleUnderline().run(), active: toolbarState?.underline },
                  { label: "Heading 1", icon: Heading1, action: () => editor?.chain().focus().toggleHeading({ level: 1 }).run(), active: toolbarState?.heading1 },
                  { label: "Heading 2", icon: Heading2, action: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), active: toolbarState?.heading2 },
                  { label: "Bullet list", icon: List, action: () => editor?.chain().focus().toggleBulletList().run(), active: toolbarState?.bulletList },
                  { label: "Numbered list", icon: ListOrdered, action: () => editor?.chain().focus().toggleOrderedList().run(), active: toolbarState?.orderedList },
                  { label: "Align left", icon: AlignLeft, action: () => editor?.chain().focus().setTextAlign("left").run(), active: toolbarState?.left },
                  { label: "Align center", icon: AlignCenter, action: () => editor?.chain().focus().setTextAlign("center").run(), active: toolbarState?.center },
                  { label: "Align right", icon: AlignRight, action: () => editor?.chain().focus().setTextAlign("right").run(), active: toolbarState?.right },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    title={item.label}
                    aria-label={item.label}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={item.action}
                    disabled={!editor || isApproved || mode === "preview" || item.disabled}
                    className={`${toolbarButton} ${
                      item.active
                        ? "bg-violet-100 text-violet-600"
                        : ""
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                  </button>
                ))}

                <div className="ml-auto flex items-center gap-1 rounded-xl bg-muted p-1">

                  <button
                    type="button"
                    onClick={() => changeMode("edit")}
                    disabled={isApproved}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      mode === "edit"
                        ? "bg-card text-violet-600 shadow-sm"
                        : "text-muted-foreground"
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => changeMode("preview")}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      mode === "preview"
                        ? "bg-card text-violet-600 shadow-sm"
                        : "text-muted-foreground"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>

                </div>

              </div>
              {/* Document area */}

              <div className="bg-muted/40 p-4 lg:p-8">

                <div className="mx-auto min-h-180 max-w-3xl rounded-lg border bg-card p-6 shadow-sm lg:p-12">

                  {mode === "preview" && (
                    <h1 className="mb-8 border-b pb-5 text-2xl font-bold">
                      {documentTitle}
                    </h1>
                  )}

                  <EditorContent editor={editor} />

                </div>

              </div>
{/* Status bar */}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3 text-xs text-muted-foreground">

                <div className="flex items-center gap-4">

                  <span>{wordCount} words</span>

                  <span>
                    {characterCount} characters
                  </span>

                </div>

                <span>
                  {!isApproved && hasChanges
                    ? "Unsaved changes"
                    : "No unsaved changes"}
                </span>

              </div>

            </section>

            {/* Right sidebar */}

            <aside className="space-y-5">

              <section className="rounded-2xl border bg-card p-5 shadow-sm">

                <div className="mb-5 flex items-center gap-2">

                  <FileText className="h-5 w-5 text-violet-600" />

                  <h2 className="font-semibold">
                    Document Details
                  </h2>

                </div>

                <div className="space-y-4 text-sm">

                  <div>
                    <p className="mb-1 text-xs text-muted-foreground">
                      Material Type
                    </p>

                    <p className="font-medium">
                      {type}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-muted-foreground">
                      Document Title
                    </p>

                    <p className="wrap-break-word font-medium">
                      {documentTitle || "Untitled"}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-muted-foreground">
                      Status
                    </p>

                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
  isApproved
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-600"
}`}>
  {status}
</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t pt-4">

                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-xs text-muted-foreground">
                        Words
                      </p>

                      <p className="mt-1 text-xl font-bold">
                        {wordCount}
                      </p>
                    </div>

                    <div className="rounded-xl bg-muted/50 p-3">
                      <p className="text-xs text-muted-foreground">
                        Characters
                      </p>

                      <p className="mt-1 text-xl font-bold">
                        {characterCount}
                      </p>
                    </div>

                  </div>

                </div>

              </section>

              {/* Teacher review */}

              <section className="rounded-2xl border bg-card p-5 shadow-sm">

                <div className="mb-4 flex items-center gap-2">

                  <CheckCircle2 className="h-5 w-5 text-violet-600" />

                  <h2 className="font-semibold">
                    Teacher Review
                  </h2>

                </div>

                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  Review the accuracy, relevance, and
                  completeness of this material before
                  approving it for classroom use.
                </p>

                <div className="space-y-3">

                  <button
                    type="button"
                    onClick={handleSave}
            disabled={isApproved}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    <Save className="h-4 w-4" />
                    Save as Draft
                  </button>

                  <button
                    type="button"
                    onClick={handleApprove}
                    disabled={!onApprove || isApproved || !reviewComplete}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve Material
                  </button>

                  {!isApproved && (
                    <div className="space-y-3 rounded-xl border bg-muted/30 p-3">
                      <p className="text-xs font-semibold">
                        Review Checklist
                      </p>

                      {reviewItems.map((item, index) => (
                        <label
                          key={item}
                          className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed"
                        >
                          <input
                            type="checkbox"
                            checked={reviewChecks[index]}
                            onChange={(event) => {
                              const checked = event.target.checked;
                              setReviewChecks((previous) =>
                                previous.map((value, i) =>
                                  i === index ? checked : value
                                )
                              );
                            }}
                            className="mt-0.5 accent-violet-600"
                          />
                          {item}
                        </label>
                      ))}
                    </div>
                  )}

                  {isApproved && (
                    <div className="space-y-3">
                      <p className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">
                        Material approved and ready for classroom use.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(
                            "Return this material to Draft?"
                          )) onReturnToDraft();
                        }}
                        className="w-full rounded-xl border px-4 py-3 text-sm font-medium hover:bg-muted"
                      >
                        Return to Draft
                      </button>
                    </div>
                  )}

                  {!onApprove && (
                    <p className="text-center text-xs text-muted-foreground">
                      Approval workflow will be connected later.
                    </p>
                  )}

                </div>

              </section>

              {/* Section Posting */}

              {isApproved && (
                <section className="rounded-2xl border bg-card p-5 shadow-sm">

                  <h2 className="mb-3 font-semibold">
                    Section Posting
                  </h2>

                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    Publish approved instructional materials
                    to your selected classes and sections.
                  </p>

                  {postingStatus && (
                    <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
                      {postingStatus} (Frontend simulation)
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowPosting(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-medium text-white hover:bg-violet-700"
                  >
                    Post to Class
                  </button>

                </section>
              )}

              {isApproved && showPosting && (
                <SectionPosting
                  title={documentTitle}
                  type={type}
                  onClose={() => setShowPosting(false)}
                  onPost={(data) => {
                    setPostingStatus(data.status);
                    setNotice(
                      data.status === "Published"
                        ? "Material publication simulated successfully."
                        : "Material scheduling simulated successfully."
                    );
                  }}
                />
              )}

                            {/* Document Export */}

              {isApproved && (
                <section className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <Download className="h-5 w-5 text-violet-600" />
                    <h2 className="font-semibold">
                      Document Export
                    </h2>
                  </div>

                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    Download approved instructional materials
                    as PDF or Microsoft Word documents.
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600">
                      PDF (.pdf)
                    </span>

                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600">
                      Word (.docx)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowExport(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-100"
                  >
                    <Download className="h-4 w-4" />
                    Export Material
                  </button>
                </section>
              )}

              {isApproved && showExport && (
                <DocumentExport
                  title={documentTitle}
                  content={documentContent}
                  type={type}
                  onClose={() => setShowExport(false)}
                />
              )}

              {/* Human oversight */}

              <section className="rounded-2xl border border-violet-200 bg-violet-50 p-5">

                <div className="mb-3 flex items-center gap-2 text-violet-700">

                  <Info className="h-4 w-4" />

                  <h2 className="text-sm font-semibold">
                    Human Oversight
                  </h2>

                </div>

                <p className="text-sm leading-relaxed text-violet-600">
                  Teachers retain final authority over
                  instructional content. Generated materials
                  must be reviewed before publication.
                </p>

              </section>

            </aside>

          </div>

        </div>

      </div>

    </div>
  );
}
