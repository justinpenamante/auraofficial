import { useState } from "react";

import {
  Download,
  FileText,
  X,
  CheckCircle2,
  Circle,
  Loader2,
  Info,
  AlertCircle,
} from "lucide-react";

import {
  exportToDOCX,
  exportToPDF,
} from "@/lib/document-export";

type ExportFormat = "docx" | "pdf";

interface DocumentExportProps {
  title: string;
  content: string;
  type: string;
  onClose: () => void;
}

export default function DocumentExport({
  title,
  content,
  type,
  onClose,
}: DocumentExportProps) {
  const [format, setFormat] =
    useState<ExportFormat>("pdf");

  const [isExporting, setIsExporting] =
    useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] =
    useState(false);

  async function handleExport() {
    setError("");
    setSuccess(false);
    setIsExporting(true);

    try {
      const material = {
        title,
        content,
        type,
      };

      if (format === "docx") {
        await exportToDOCX(material);
      } else {
        await exportToPDF(material);
      }

      setSuccess(true);
    } catch (error) {
      console.error("Export failed:", error);

      setError(
        "Unable to export the document. Please try again."
      );
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border bg-white shadow-2xl"
      >

        {/* Header */}

        <div className="flex items-center justify-between border-b p-5">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Download className="h-6 w-6" />
            </div>

            <div>
              <h2
                id="export-title"
                className="text-lg font-semibold text-slate-900"
              >
                Export Material
              </h2>

              <p className="text-sm text-slate-500">
                Choose your preferred document format.
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            aria-label="Close export dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>

        </div>

        {/* Content */}

        <div className="space-y-6 overflow-y-auto p-6">

          {/* Material Information */}

          <div className="flex items-center gap-3 rounded-xl border bg-slate-50 p-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <FileText className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="truncate font-medium text-slate-900">
                {title}
              </p>

              <p className="text-sm text-slate-500">
                {type}
              </p>
            </div>

          </div>

          {/* Format Selection */}

          <div className="space-y-3">

            <h3 className="text-sm font-semibold text-slate-900">
              Document Format
            </h3>

            {/* DOCX */}

            <button
              type="button"
              disabled={isExporting}
              aria-pressed={format === "docx"}
              onClick={() => {
                setFormat("docx");
                setSuccess(false);
                setError("");
              }}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                format === "docx"
                  ? "border-violet-500 bg-violet-50"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <FileText className="h-6 w-6" />
              </div>

              <div className="flex-1">

                <p className="font-semibold text-slate-900">
                  Microsoft Word
                </p>

                <p className="mt-1 text-xs font-medium text-blue-600">
                  .DOCX
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Editable document for further
                  customization.
                </p>

              </div>

              {format === "docx" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-violet-600" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300" />
              )}

            </button>

            {/* PDF */}

            <button
              type="button"
              disabled={isExporting}
              aria-pressed={format === "pdf"}
              onClick={() => {
                setFormat("pdf");
                setSuccess(false);
                setError("");
              }}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                format === "pdf"
                  ? "border-violet-500 bg-violet-50"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <FileText className="h-6 w-6" />
              </div>

              <div className="flex-1">

                <p className="font-semibold text-slate-900">
                  PDF Document
                </p>

                <p className="mt-1 text-xs font-medium text-red-600">
                  .PDF
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Ready for printing and distribution.
                </p>

              </div>

              {format === "pdf" ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-violet-600" />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300" />
              )}

            </button>

          </div>

          {/* Export Information */}

          <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">

            <div className="flex items-center gap-2 font-medium text-violet-700">
              <Info className="h-4 w-4" />
              Export Information
            </div>

            <p className="mt-2 text-sm leading-relaxed text-violet-600">
              Your document will include its title,
              material type, and instructional content.
              Some rich text formatting may not be
              preserved in the exported file.
            </p>

          </div>

          {/* Error Message */}

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              {error}
            </div>
          )}

          {/* Success Message */}

          {success && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              Document generated. Check your browser
              downloads.
            </div>
          )}

        </div>

        {/* Footer */}

        <div className="flex flex-wrap justify-end gap-3 border-t p-5">

          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            className="rounded-xl border px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            {success ? "Close" : "Cancel"}
          </button>

          <button
            type="button"
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download {format.toUpperCase()}
              </>
            )}

          </button>

        </div>

      </div>

    </div>
  );
}