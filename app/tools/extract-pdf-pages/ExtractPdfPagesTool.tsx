"use client";

import { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileOutput,
  FileText,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

export default function ExtractPdfPagesTool() {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [rangeInput, setRangeInput] = useState<string>("");
  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const downloadUrlRef = useRef<string | null>(null);
  const activeRunIdRef = useRef<number>(0);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  useEffect(() => {
    downloadUrlRef.current = downloadUrl;
  }, [downloadUrl]);

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      if (
        downloadUrlRef.current &&
        downloadUrlRef.current.startsWith("blob:")
      ) {
        URL.revokeObjectURL(downloadUrlRef.current);
      }
    };
  }, []);

  function revokeDownloadUrl() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setDownloadUrl(null);
  }

  function resetTool() {
    activeRunIdRef.current += 1;
    revokeDownloadUrl();
    setFile(null);
    setTotalPages(0);
    setRangeInput("");
    setSelectedPages([]);
    setProcessing(false);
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

    const runId = ++activeRunIdRef.current;
    revokeDownloadUrl();
    setFile(selectedFile);
    setTotalPages(0);
    setRangeInput("");
    setSelectedPages([]);
    setError("");

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const count = pdf.getPageCount();

      if (runId !== activeRunIdRef.current) return;

      if (count < 1) {
        setError("This PDF does not contain any readable pages.");
        return;
      }

      setTotalPages(count);
    } catch (err) {
      console.error(err);
      if (runId !== activeRunIdRef.current) return;
      setError(
        "Failed to read PDF. It may be corrupted or password-protected—try unlocking it first."
      );
      setFile(null);
    }
  }

  function togglePageSelection(pageIndex: number) {
    if (processing) return;
    revokeDownloadUrl();
    setError("");
    setSelectedPages((prev) => {
      const next = prev.includes(pageIndex)
        ? prev.filter((p) => p !== pageIndex)
        : [...prev, pageIndex];

      const sortedNumbers = [...next].map((p) => p + 1).sort((a, b) => a - b);
      setRangeInput(sortedNumbers.join(", "));
      return next;
    });
  }

  function handleRangeInputChange(value: string) {
    if (processing) return;
    revokeDownloadUrl();
    setError("");
    setRangeInput(value);

    const parts = value.split(",");
    const newSelected = new Set<number>();

    parts.forEach((part) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      if (trimmed.includes("-")) {
        const [startStr, endStr] = trimmed.split("-");
        const start = parseInt(startStr.trim(), 10);
        const end = parseInt(endStr.trim(), 10);
        if (!isNaN(start) && !isNaN(end)) {
          const minPage = Math.min(start, end);
          const maxPage = Math.max(start, end);
          for (let i = minPage; i <= maxPage; i++) {
            if (i >= 1 && i <= totalPages) newSelected.add(i - 1);
          }
        }
      } else {
        const num = parseInt(trimmed, 10);
        if (!isNaN(num) && num >= 1 && num <= totalPages) {
          newSelected.add(num - 1);
        }
      }
    });

    setSelectedPages(Array.from(newSelected));
  }

  function selectAllPages() {
    if (processing || totalPages < 1) return;
    revokeDownloadUrl();
    setError("");
    const all = Array.from({ length: totalPages }, (_, i) => i);
    setSelectedPages(all);
    setRangeInput(totalPages === 1 ? "1" : `1-${totalPages}`);
  }

  function clearSelection() {
    if (processing) return;
    revokeDownloadUrl();
    setError("");
    setSelectedPages([]);
    setRangeInput("");
  }

  async function handleExtractPages() {
    if (!file || totalPages === 0 || processing) return;

    if (selectedPages.length === 0) {
      setError("Please select or enter at least one page to extract.");
      return;
    }

    const runId = ++activeRunIdRef.current;
    setProcessing(true);
    setError("");
    revokeDownloadUrl();

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcPdf = await PDFDocument.load(arrayBuffer);
      const newPdf = await PDFDocument.create();

      const sortedIndices = [...selectedPages].sort((a, b) => a - b);
      const copiedPages = await newPdf.copyPages(srcPdf, sortedIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      const blobBytes = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(blobBytes).set(pdfBytes);
      const blob = new Blob([blobBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      if (runId !== activeRunIdRef.current) {
        URL.revokeObjectURL(url);
        return;
      }

      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        setError(
          "An error occurred while extracting pages. Make sure the PDF is not password-protected."
        );
      }
    } finally {
      if (runId === activeRunIdRef.current) {
        setProcessing(false);
      }
    }
  }

  const outputFileName = file
    ? file.name.replace(/\.pdf$/i, "-extracted.pdf")
    : "extracted.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload PDF file to extract selected pages or ranges"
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
          <FileOutput size={22} />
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
          onChange={(e) => {
            if (e.target.files?.[0]) handleFile(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {/* Page Selection & Extraction Panel */}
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
                  <span className="font-bold text-teal-700">{totalPages}</span>{" "}
                  · Selected:{" "}
                  <span className="font-bold text-neutral-900">
                    {selectedPages.length}
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetTool}
              disabled={processing}
              className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40 shrink-0"
            >
              <X size={15} />
              <span>Change file</span>
            </button>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label
                htmlFor="extract-page-range-input"
                className="block text-sm font-semibold text-neutral-900"
              >
                Pages to Extract:
              </label>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={selectAllPages}
                  disabled={processing}
                  className="text-teal-700 hover:underline font-semibold cursor-pointer disabled:opacity-40"
                >
                  Select All
                </button>
                <span className="text-neutral-300">|</span>
                <button
                  type="button"
                  onClick={clearSelection}
                  disabled={processing}
                  className="text-neutral-600 hover:text-neutral-900 hover:underline cursor-pointer disabled:opacity-40"
                >
                  Clear Selection
                </button>
              </div>
            </div>

            <input
              id="extract-page-range-input"
              type="text"
              placeholder="e.g. 1, 3, 5-8"
              value={rangeInput}
              disabled={processing}
              onChange={(e) => handleRangeInputChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-teal-600 bg-white text-neutral-900"
            />
            <p className="text-xs text-neutral-600 mt-1.5">
              Enter page numbers and ranges separated by commas, or click page
              buttons below.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
              Click pages to select for extraction:
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 max-h-60 overflow-y-auto p-3 border border-neutral-200 rounded-xl bg-neutral-50">
              {Array.from({ length: totalPages }, (_, i) => {
                const isSelected = selectedPages.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={processing}
                    onClick={() => togglePageSelection(i)}
                    className={`p-3 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      isSelected
                        ? "bg-teal-50 text-teal-800 border-teal-600 shadow-2xs"
                        : "bg-white text-neutral-800 border-neutral-200 hover:border-teal-400"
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
            onClick={handleExtractPages}
            disabled={processing || selectedPages.length === 0}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Extracting Pages...</span>
              </>
            ) : (
              <>
                <FileOutput size={18} />
                <span>
                  Extract {selectedPages.length} Page
                  {selectedPages.length === 1 ? "" : "(s)"}
                </span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Extracted Download Card */}
      {downloadUrl && file && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                Extracted PDF ready · {selectedPages.length} page
                {selectedPages.length !== 1 ? "s" : ""} extracted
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
            <span>Download PDF</span>
          </a>
        </div>
      )}
    </div>
  );
}