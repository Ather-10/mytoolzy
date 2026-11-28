"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import {
  Upload,
  Download,
  FileText,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Scissors,
  X,
} from "lucide-react";

type Group = { label: string; pages: number[] };
type Result = { id: string; name: string; url: string; size: number; blob: Blob };
type Mode = "ranges" | "every" | "interval";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

function humanSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function parseRanges(input: string, max: number): Group[] {
  const parts = input
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) {
    throw new Error("Enter at least one page or range, for example 1-3, 5.");
  }
  return parts.map((part, idx) => {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) {
      throw new Error(
        `"${part}" is not valid. Use single pages like 5 or ranges like 2-4.`
      );
    }
    const start = parseInt(match[1], 10);
    const end = match[2] ? parseInt(match[2], 10) : start;
    if (start < 1 || end > max) {
      throw new Error(
        `"${part}" is outside this document, which has ${max} pages.`
      );
    }
    if (start > end) {
      throw new Error(`"${part}" is backwards. Write it as ${end}-${start}.`);
    }
    const pages: number[] = [];
    for (let i = start - 1; i <= end - 1; i++) pages.push(i);
    const baseLabel = start === end ? `page-${start}` : `pages-${start}-${end}`;
    return {
      label: parts.length > 1 ? `part-${idx + 1}-${baseLabel}` : baseLabel,
      pages,
    };
  });
}

function buildIntervalGroups(totalPages: number, step: number): Group[] {
  if (!Number.isInteger(step) || step < 1 || step > totalPages) {
    throw new Error(
      `Enter a valid page interval between 1 and ${totalPages}.`
    );
  }
  const groups: Group[] = [];
  for (let start = 0; start < totalPages; start += step) {
    const end = Math.min(start + step - 1, totalPages - 1);
    const pages: number[] = [];
    for (let p = start; p <= end; p++) pages.push(p);
    const label =
      start === end
        ? `page-${start + 1}`
        : `pages-${start + 1}-${end + 1}`;
    groups.push({ label, pages });
  }
  return groups;
}

function triggerDownload(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function SplitPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [mode, setMode] = useState<Mode>("ranges");
  const [rangeText, setRangeText] = useState("");
  const [intervalSize, setIntervalSize] = useState(2);
  const [mergeRanges, setMergeRanges] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [zipping, setZipping] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<Result[]>([]);
  resultsRef.current = results;

  const clearResults = useCallback(() => {
    resultsRef.current.forEach((r) => {
      if (r.url.startsWith("blob:")) URL.revokeObjectURL(r.url);
    });
    setResults([]);
  }, []);

  // Revoke any remaining blob URLs when component unmounts
  useEffect(() => {
    return () => {
      resultsRef.current.forEach((r) => {
        if (r.url.startsWith("blob:")) URL.revokeObjectURL(r.url);
      });
    };
  }, []);

  function reset() {
    clearResults();
    setFile(null);
    setBytes(null);
    setPageCount(0);
    setRangeText("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFile(selected: File) {
    const isPdf =
      selected.type === "application/pdf" ||
      selected.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setError("Unsupported file format. Please choose a valid PDF (.pdf) file.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setError("File exceeds the 100 MB limit. Please upload a smaller PDF.");
      return;
    }
    clearResults();
    setError("");
    try {
      const buffer = await selected.arrayBuffer();
      const doc = await PDFDocument.load(buffer);
      setFile(selected);
      setBytes(buffer);
      setPageCount(doc.getPageCount());
    } catch (err) {
      console.error(err);
      setError(
        "Could not read this PDF. It may be password-protected or damaged—try Unlock PDF first."
      );
    }
  }

  async function split() {
    if (!bytes || !file || processing) return;
    setError("");
    clearResults();

    let groups: Group[];
    try {
      if (mode === "every") {
        groups = Array.from({ length: pageCount }, (_, i) => ({
          label: `page-${i + 1}`,
          pages: [i],
        }));
      } else if (mode === "interval") {
        groups = buildIntervalGroups(pageCount, intervalSize);
      } else {
        groups = parseRanges(rangeText, pageCount);
        if (mergeRanges) {
          groups = [{ label: "extracted", pages: groups.flatMap((g) => g.pages) }];
        }
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Invalid page selection.";
      setError(message);
      return;
    }

    setProcessing(true);
    try {
      const source = await PDFDocument.load(bytes);
      const baseName = file.name.replace(/\.pdf$/i, "");
      const output: Result[] = [];

      for (let idx = 0; idx < groups.length; idx++) {
        const group = groups[idx];
        const doc = await PDFDocument.create();
        const copied = await doc.copyPages(source, group.pages);
        copied.forEach((p) => doc.addPage(p));
        const outBytes = await doc.save();
        const blob = new Blob([new Uint8Array(outBytes)], {
          type: "application/pdf",
        });
        output.push({
          id: `${idx}-${group.label}`,
          name: `${baseName}-${group.label}.pdf`,
          url: URL.createObjectURL(blob),
          size: blob.size,
          blob,
        });
      }
      setResults(output);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while splitting this PDF.");
    } finally {
      setProcessing(false);
    }
  }

  async function downloadZip() {
    if (results.length === 0 || zipping) return;
    setZipping(true);
    try {
      const zip = new JSZip();
      results.forEach((r) => zip.file(r.name, r.blob));
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const baseName = file ? file.name.replace(/\.pdf$/i, "") : "split";
      triggerDownload(url, `${baseName}-split.zip`);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } finally {
      setZipping(false);
    }
  }

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />

      {!file ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload PDF file to split or extract pages"
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
          }}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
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
        </div>
      ) : (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-6 bg-white shadow-sm">
          {/* Selected File Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-neutral-900 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  {pageCount} page{pageCount !== 1 ? "s" : ""} ·{" "}
                  {humanSize(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={processing}
              aria-label="Remove PDF and choose another file"
              className="flex items-center gap-1 text-sm font-medium text-neutral-600 hover:text-red-600 transition shrink-0 cursor-pointer disabled:opacity-40"
            >
              <X size={16} />
              <span>Change file</span>
            </button>
          </div>

          {/* Split Mode Cards */}
          <div
            role="radiogroup"
            aria-label="Select PDF split mode"
            className="grid sm:grid-cols-3 gap-3"
          >
            {[
              {
                id: "ranges" as Mode,
                title: "Custom ranges",
                desc: "Extract specific pages like 1-3, 5, 8-10",
              },
              {
                id: "every" as Mode,
                title: "Every page",
                desc: `Create ${pageCount} single-page PDFs`,
              },
              {
                id: "interval" as Mode,
                title: "Fixed interval",
                desc: "Split into equal chunks (e.g. every 2 pages)",
              },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={mode === opt.id}
                onClick={() => {
                  setMode(opt.id);
                  setError("");
                }}
                className={`text-left border rounded-xl p-4 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                  mode === opt.id
                    ? "border-teal-600 bg-teal-50/50 shadow-xs"
                    : "border-neutral-200 hover:border-teal-400 bg-white"
                }`}
              >
                <p className="font-semibold text-sm text-neutral-900 mb-1">
                  {opt.title}
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>

          {/* Mode-Specific Controls */}
          {mode === "ranges" && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="split-range-input"
                  className="block text-sm font-medium text-neutral-800 mb-1.5"
                >
                  Pages or ranges to extract
                </label>
                <input
                  id="split-range-input"
                  type="text"
                  value={rangeText}
                  onChange={(e) => setRangeText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      split();
                    }
                  }}
                  placeholder="e.g. 1-3, 5, 8-10"
                  className="w-full border border-neutral-300 rounded-lg p-3 text-sm text-neutral-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
                />
                <p className="text-xs text-neutral-600 mt-1.5">
                  This document has <strong>{pageCount}</strong> page
                  {pageCount !== 1 ? "s" : ""}. Separate single pages or ranges
                  with commas.
                </p>
              </div>

              <label className="flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={mergeRanges}
                  onChange={(e) => setMergeRanges(e.target.checked)}
                  className="accent-teal-600 w-4 h-4 rounded"
                />
                <span>Combine all selected pages into a single PDF</span>
              </label>
            </div>
          )}

          {mode === "interval" && (
            <div>
              <label
                htmlFor="split-interval-input"
                className="block text-sm font-medium text-neutral-800 mb-1.5"
              >
                Pages per split file
              </label>
              <input
                id="split-interval-input"
                type="number"
                min={1}
                max={Math.max(1, pageCount)}
                value={intervalSize}
                onChange={(e) => setIntervalSize(Number(e.target.value))}
                className="w-full sm:w-48 border border-neutral-300 rounded-lg p-2.5 text-sm text-neutral-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
              />
              <p className="text-xs text-neutral-600 mt-1.5">
                Produces approximately{" "}
                <strong>
                  {intervalSize >= 1 ? Math.ceil(pageCount / intervalSize) : 0}
                </strong>{" "}
                PDF file(s) from {pageCount} total pages.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={split}
            disabled={processing}
            className="w-full sm:w-auto bg-teal-600 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Splitting PDF...</span>
              </>
            ) : (
              <>
                <Scissors size={18} />
                <span>Split PDF</span>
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

      {/* Split Output Results */}
      {results.length > 0 && (
        <div className="border border-teal-200 bg-teal-50/40 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-900">
              <CheckCircle2 size={18} className="text-teal-600 shrink-0" />
              <span>
                {results.length} PDF file{results.length > 1 ? "s" : ""} ready
                for download
              </span>
            </div>
            {results.length > 1 && (
              <button
                type="button"
                onClick={downloadZip}
                disabled={zipping}
                className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer shadow-sm"
              >
                <Download size={16} />
                <span>{zipping ? "Building ZIP..." : "Download all (ZIP)"}</span>
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
            {results.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between gap-3 border border-neutral-200 rounded-lg p-3 bg-white"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText size={16} className="text-teal-600 shrink-0" />
                  <span className="text-sm font-medium text-neutral-900 truncate">
                    {r.name}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-neutral-600">
                    {humanSize(r.size)}
                  </span>
                  <a
                    href={r.url}
                    download={r.name}
                    className="text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline"
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}