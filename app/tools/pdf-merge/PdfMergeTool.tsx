"use client";

import { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileUp,
  Files,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

type PdfFile = {
  id: string;
  file: File;
};

const MAX_SINGLE_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

export default function PdfMergeTool() {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [merging, setMerging] = useState<boolean>(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  useEffect(() => {
    return () => {
      if (downloadUrl && downloadUrl.startsWith("blob:")) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  function revokeCurrentUrl() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setDownloadUrl(null);
  }

  function resetAll() {
    revokeCurrentUrl();
    setFiles([]);
    setMerging(false);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFiles(fileList: FileList) {
    const incoming = Array.from(fileList);
    const validPdfs: PdfFile[] = [];
    let skippedNonPdf = 0;
    let skippedOversize = 0;

    for (const f of incoming) {
      const isPdf =
        f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        skippedNonPdf += 1;
        continue;
      }
      if (f.size > MAX_SINGLE_FILE_SIZE) {
        skippedOversize += 1;
        continue;
      }
      validPdfs.push({
        id: "f-" + Math.random().toString(36).slice(2) + "-" + Date.now(),
        file: f,
      });
    }

    if (validPdfs.length > 0) {
      revokeCurrentUrl();
      setFiles((prev) => [...prev, ...validPdfs]);
    }

    if (skippedOversize > 0) {
      setError(
        `${skippedOversize} file(s) exceeded the 100 MB limit and were skipped.`
      );
    } else if (skippedNonPdf > 0 && validPdfs.length === 0) {
      setError("Unsupported file format. Please select valid PDF (.pdf) files.");
    } else if (skippedNonPdf > 0) {
      setError(
        `${skippedNonPdf} non-PDF file(s) were ignored. Only .pdf files can be merged.`
      );
    } else {
      setError("");
    }
  }

  function removeFile(id: string) {
    revokeCurrentUrl();
    setError("");
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  function moveFile(index: number, direction: -1 | 1) {
    revokeCurrentUrl();
    setError("");
    setFiles((prev) => {
      const arr = [...prev];
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= arr.length) return arr;
      [arr[index], arr[newIndex]] = [arr[newIndex], arr[index]];
      return arr;
    });
  }

  async function mergePdfs() {
    if (merging) return;
    if (files.length < 2) {
      setError("Please add at least 2 PDF files to merge.");
      return;
    }

    setMerging(true);
    setError("");
    revokeCurrentUrl();

    try {
      const mergedPdf = await PDFDocument.create();

      for (const item of files) {
        const bytes = await item.file.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedBytes = await mergedPdf.save();
      const pdfBytes = new ArrayBuffer(mergedBytes.byteLength);
      new Uint8Array(pdfBytes).set(mergedBytes);
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      setError(
        "Something went wrong while merging. Ensure all files are valid, unencrypted PDFs."
      );
    } finally {
      setMerging(false);
    }
  }

  const totalBytes = files.reduce((sum, item) => sum + item.file.size, 0);

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={merging ? -1 : 0}
        aria-label="Upload multiple PDF files to merge into one PDF"
        aria-disabled={merging}
        onClick={() => !merging && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (!merging && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!merging) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (!merging && e.dataTransfer.files?.length) {
            handleFiles(e.dataTransfer.files);
          }
        }}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
          merging
            ? "cursor-not-allowed opacity-60 bg-neutral-50 border-neutral-200"
            : "cursor-pointer"
        } ${
          dragActive
            ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
            : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
        }`}
      >
        <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
          <FileUp size={22} />
        </div>
        <p className="font-semibold text-neutral-900 text-base mb-1">
          Drop PDF files here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Select <strong>2 or more .PDF</strong> files (up to 100 MB each)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* Selected PDF Queue */}
      {files.length > 0 && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-4 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
            <div className="text-xs sm:text-sm font-semibold text-neutral-800">
              PDF Queue:{" "}
              <span className="text-teal-700 font-bold">{files.length}</span>{" "}
              file{files.length !== 1 ? "s" : ""} · Total:{" "}
              <span className="text-neutral-900">{humanSize(totalBytes)}</span>
            </div>
            <button
              type="button"
              onClick={resetAll}
              disabled={merging}
              className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
            >
              <X size={15} />
              <span>Clear all</span>
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {files.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border border-neutral-200 rounded-lg p-3 bg-neutral-50/50"
              >
                <span className="text-xs font-bold text-neutral-600 bg-white border border-neutral-200 rounded-md w-6 h-6 flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 truncate">
                    {item.file.name}
                  </p>
                  <p className="text-xs text-neutral-600">
                    {humanSize(item.file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => moveFile(index, -1)}
                  disabled={index === 0 || merging}
                  className="text-neutral-600 hover:text-teal-600 disabled:opacity-30 p-1.5 rounded-md transition cursor-pointer"
                  aria-label={`Move ${item.file.name} up`}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => moveFile(index, 1)}
                  disabled={index === files.length - 1 || merging}
                  className="text-neutral-600 hover:text-teal-600 disabled:opacity-30 p-1.5 rounded-md transition cursor-pointer"
                  aria-label={`Move ${item.file.name} down`}
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => removeFile(item.id)}
                  disabled={merging}
                  className="text-neutral-600 hover:text-red-600 p-1.5 rounded-md transition cursor-pointer disabled:opacity-40"
                  aria-label={`Remove ${item.file.name}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>

          {files.length < 2 && (
            <p className="text-xs text-neutral-600">
              Add at least 1 more PDF file to enable merging.
            </p>
          )}

          {files.length >= 2 && !downloadUrl && (
            <button
              type="button"
              onClick={mergePdfs}
              disabled={merging}
              className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              {merging ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Merging {files.length} PDFs...</span>
                </>
              ) : (
                <>
                  <Files size={18} />
                  <span>Merge {files.length} PDFs</span>
                </>
              )}
            </button>
          )}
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

      {/* Merged Download Card */}
      {downloadUrl && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                {files.length} PDFs combined into one document
              </span>
              <span className="text-sm font-bold text-neutral-900 truncate block">
                merged.pdf
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={resetAll}
              className="border border-neutral-300 bg-white text-neutral-700 text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-lg hover:border-neutral-400 transition cursor-pointer"
            >
              Merge More
            </button>
            <a
              href={downloadUrl}
              download="merged.pdf"
              className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition shadow-sm"
            >
              <Download size={16} />
              <span>Download Merged PDF</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}