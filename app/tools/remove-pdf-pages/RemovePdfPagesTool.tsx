"use client";

import { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  Trash2,
  Upload,
  Download,
  Loader2,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

/**
 * Parses comma-separated numbers and ranges (e.g. "1, 3, 5-8") into 0-based page indices.
 */
function parsePageIndices(input: string, totalPages: number): number[] {
  const parts = input
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  const indices = new Set<number>();

  for (const part of parts) {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) continue;
    const start = parseInt(match[1], 10);
    const end = match[2] ? parseInt(match[2], 10) : start;
    const lo = Math.min(start, end);
    const hi = Math.max(start, end);
    for (let pageNum = lo; pageNum <= hi; pageNum++) {
      if (pageNum >= 1 && pageNum <= totalPages) {
        indices.add(pageNum - 1);
      }
    }
  }

  return Array.from(indices).sort((a, b) => a - b);
}

export default function RemovePdfPagesTool() {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [pagesToRemove, setPagesToRemove] = useState<string>("");
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  // Revoke object URL on replacement or unmount
  useEffect(() => {
    return () => {
      if (downloadUrl && downloadUrl.startsWith("blob:")) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  function resetAll() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setFile(null);
    setTotalPages(0);
    setPagesToRemove("");
    setSelectedPages([]);
    setDownloadUrl(null);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFile(selectedFile: File) {
    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Unsupported file format. Please select a valid PDF (.pdf) file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File exceeds the 100 MB limit. Please upload a smaller PDF.");
      return;
    }

    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }

    setError("");
    setDownloadUrl(null);
    setSelectedPages([]);
    setPagesToRemove("");

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      setFile(selectedFile);
      setTotalPages(pdf.getPageCount());
    } catch (err) {
      console.error(err);
      setFile(null);
      setTotalPages(0);
      setError(
        "Failed to read this PDF. It may be password-protected or damaged—try Unlock PDF first."
      );
    }
  }

  function handleTextChange(value: string) {
    setPagesToRemove(value);
    setDownloadUrl(null);
    if (totalPages > 0) {
      setSelectedPages(parsePageIndices(value, totalPages));
    }
  }

  function togglePageSelection(pageIndex: number) {
    setDownloadUrl(null);
    setSelectedPages((prev) => {
      const next = prev.includes(pageIndex)
        ? prev.filter((p) => p !== pageIndex)
        : [...prev, pageIndex].sort((a, b) => a - b);

      setPagesToRemove(next.map((p) => p + 1).join(", "));
      return next;
    });
  }

  function clearSelection() {
    setSelectedPages([]);
    setPagesToRemove("");
    setDownloadUrl(null);
    setError("");
  }

  async function handleRemovePages() {
    if (!file || totalPages === 0 || processing) return;

    const parsedFromText = parsePageIndices(pagesToRemove, totalPages);
    const removeSet = new Set([...selectedPages, ...parsedFromText]);

    if (removeSet.size === 0) {
      setError("Please select or enter at least one valid page number to remove.");
      return;
    }

    if (removeSet.size >= totalPages) {
      setError("You cannot delete all pages from the PDF. Leave at least 1 page.");
      return;
    }

    setProcessing(true);
    setError("");
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcPdf = await PDFDocument.load(arrayBuffer);
      const newPdf = await PDFDocument.create();

      const keepIndices: number[] = [];
      for (let i = 0; i < totalPages; i++) {
        if (!removeSet.has(i)) {
          keepIndices.push(i);
        }
      }

      const copiedPages = await newPdf.copyPages(srcPdf, keepIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], {
        type: "application/pdf",
      });
      setDownloadUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      setError("An error occurred while removing pages from the PDF.");
    } finally {
      setProcessing(false);
    }
  }

  const outputFileName = file
    ? file.name.replace(/\.pdf$/i, "-modified.pdf")
    : "modified.pdf";
  const remainingCount = Math.max(0, totalPages - selectedPages.length);

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload PDF file to remove pages"
        aria-disabled={processing}
        onClick={() => !processing && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (!processing && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!processing) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (!processing && e.dataTransfer.files?.[0]) {
            handleFile(e.dataTransfer.files[0]);
          }
        }}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
          processing
            ? "cursor-not-allowed opacity-60 bg-neutral-50 border-neutral-200"
            : "cursor-pointer"
        } ${
          dragActive
            ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
            : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
        }`}
      >
        <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
          <Upload size={22} />
        </div>
        <p className="font-semibold text-neutral-900 text-base mb-1">
          Drop your PDF here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Supports <strong>.PDF</strong> files up to 100 MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {/* Page Selection Panel */}
      {file && totalPages > 0 && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-6 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-neutral-900 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Size: {humanSize(file.size)} · Total Pages:{" "}
                  <span className="font-semibold text-teal-700">
                    {totalPages}
                  </span>{" "}
                  · Remaining:{" "}
                  <span className="font-semibold text-neutral-900">
                    {remainingCount}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetAll}
              disabled={processing}
              className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
            >
              <X size={15} />
              <span>Change file</span>
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="pages-to-remove-input"
                className="block text-sm font-medium text-neutral-800"
              >
                Pages or ranges to remove:
              </label>
              {selectedPages.length > 0 && (
                <button
                  type="button"
                  onClick={clearSelection}
                  className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                >
                  Clear selection ({selectedPages.length})
                </button>
              )}
            </div>
            <input
              id="pages-to-remove-input"
              type="text"
              placeholder="e.g. 1, 3, 5-8"
              value={pagesToRemove}
              onChange={(e) => handleTextChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleRemovePages();
                }
              }}
              className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg text-sm text-neutral-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
            />
            <p className="text-xs text-neutral-600 mt-1.5">
              Type page numbers or ranges (like <code>1, 4-6</code>) or click
              page tiles below to mark them for deletion.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
              Click pages to delete ({selectedPages.length} selected):
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto p-2.5 border border-neutral-200 rounded-lg bg-neutral-50">
              {Array.from({ length: totalPages }, (_, i) => {
                const isSelected = selectedPages.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => togglePageSelection(i)}
                    className={`p-2.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      isSelected
                        ? "bg-red-50 text-red-700 border-red-300 line-through"
                        : "bg-white text-neutral-800 border-neutral-200 hover:border-teal-500"
                    }`}
                  >
                    Page {i + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemovePages}
            disabled={processing}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Removing Pages...</span>
              </>
            ) : (
              <>
                <Trash2 size={18} />
                <span>
                  Remove Selected Pages{" "}
                  {selectedPages.length > 0 ? `(${selectedPages.length})` : ""}
                </span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Download Card */}
      {downloadUrl && file && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                Pages deleted ({remainingCount} page
                {remainingCount !== 1 ? "s" : ""} kept)
              </span>
              <span className="text-sm font-bold text-neutral-900 truncate block">
                {outputFileName}
              </span>
            </div>
          </div>
          <a
            href={downloadUrl}
            download={outputFileName}
            className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition shrink-0 shadow-sm"
          >
            <Download size={16} />
            <span>Download Modified PDF</span>
          </a>
        </div>
      )}
    </div>
  );
}