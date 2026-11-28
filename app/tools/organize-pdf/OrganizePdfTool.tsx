"use client";

import React, { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  Shuffle,
  ArrowLeft,
  ArrowRight,
  Trash2,
  FileText,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

interface PageItem {
  id: string;
  originalIndex: number;
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

export default function OrganizePdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageItem[]>([]);
  const [initialPages, setInitialPages] = useState<PageItem[]>([]);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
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

  function resetTool() {
    revokeCurrentUrl();
    setFile(null);
    setPages([]);
    setInitialPages([]);
    setProcessing(false);
    setError("");
    setDraggedIndex(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function resetOrder() {
    revokeCurrentUrl();
    setError("");
    setPages(initialPages.map((p) => ({ ...p })));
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

    revokeCurrentUrl();
    setFile(selectedFile);
    setPages([]);
    setInitialPages([]);
    setError("");

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);
      const count = pdf.getPageCount();

      if (count < 1) {
        setError("This PDF does not contain any readable pages.");
        return;
      }

      const stamp = Date.now();
      const loadedPages: PageItem[] = Array.from({ length: count }, (_, i) => ({
        id: `page-${i}-${stamp}`,
        originalIndex: i,
      }));

      setPages(loadedPages);
      setInitialPages(loadedPages.map((p) => ({ ...p })));
    } catch (err) {
      console.error(err);
      setError(
        "Failed to read PDF. It may be corrupted or password-protected—try unlocking it first."
      );
      setFile(null);
    }
  }

  function movePage(fromIndex: number, toIndex: number) {
    if (toIndex < 0 || toIndex >= pages.length) return;
    revokeCurrentUrl();
    setError("");
    setPages((prev) => {
      const updated = [...prev];
      const [movedItem] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, movedItem);
      return updated;
    });
  }

  function deletePage(index: number) {
    if (pages.length <= 1) {
      setError("Cannot remove all pages from PDF. At least 1 page must remain.");
      return;
    }
    revokeCurrentUrl();
    setError("");
    setPages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleDragStart(index: number) {
    setDraggedIndex(index);
  }

  function handleDragOver(e: React.DragEvent, index: number) {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    movePage(draggedIndex, index);
    setDraggedIndex(index);
  }

  function handleDragEnd() {
    setDraggedIndex(null);
  }

  async function handleSavePdf() {
    if (!file || pages.length === 0 || processing) return;

    setProcessing(true);
    setError("");
    revokeCurrentUrl();

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcPdf = await PDFDocument.load(arrayBuffer);
      const newPdf = await PDFDocument.create();

      const newIndices = pages.map((p) => p.originalIndex);
      const copiedPages = await newPdf.copyPages(srcPdf, newIndices);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      const blobBytes = new ArrayBuffer(pdfBytes.byteLength);
      new Uint8Array(blobBytes).set(pdfBytes);
      const blob = new Blob([blobBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      setError("An error occurred while reorganizing and saving the PDF pages.");
    } finally {
      setProcessing(false);
    }
  }

  const outputFileName = file
    ? file.name.replace(/\.pdf$/i, "-organized.pdf")
    : "organized.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload PDF file to reorder or remove pages"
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
          <Shuffle size={22} />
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

      {/* Page Reordering Board */}
      {file && pages.length > 0 && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-5 bg-white shadow-sm">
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
                  Size: {humanSize(file.size)} · Active Pages:{" "}
                  <span className="font-bold text-teal-700">
                    {pages.length}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={resetOrder}
                disabled={processing}
                className="text-xs font-medium text-neutral-600 hover:text-teal-700 transition cursor-pointer disabled:opacity-40"
              >
                Reset order
              </button>
              <button
                type="button"
                onClick={resetTool}
                disabled={processing}
                className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
              >
                <X size={15} />
                <span>Change file</span>
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-3">
              Drag cards to reorder or use arrows:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-80 overflow-y-auto p-3 border border-neutral-200 rounded-xl bg-neutral-50">
              {pages.map((page, idx) => (
                <div
                  key={page.id}
                  draggable={!processing}
                  onDragStart={() => handleDragStart(idx)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDragEnd={handleDragEnd}
                  className={`p-3 rounded-lg border bg-white shadow-2xs flex flex-col justify-between cursor-grab active:cursor-grabbing transition ${
                    draggedIndex === idx
                      ? "opacity-40 border-teal-600"
                      : "border-neutral-200 hover:border-teal-400"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2 gap-1">
                    <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                    <span className="text-[11px] text-neutral-600 truncate">
                      Orig #{page.originalIndex + 1}
                    </span>
                  </div>

                  <div className="py-4 text-center text-xs text-neutral-800 font-semibold">
                    Page {page.originalIndex + 1}
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-2">
                    <button
                      type="button"
                      onClick={() => movePage(idx, idx - 1)}
                      disabled={idx === 0 || processing}
                      className="p-1 text-neutral-700 hover:text-teal-700 disabled:opacity-30 cursor-pointer rounded"
                      aria-label={`Move page ${page.originalIndex + 1} left`}
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePage(idx)}
                      disabled={processing}
                      className="p-1 text-neutral-600 hover:text-red-600 disabled:opacity-30 cursor-pointer rounded"
                      aria-label={`Delete page ${page.originalIndex + 1}`}
                    >
                      <Trash2 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => movePage(idx, idx + 1)}
                      disabled={idx === pages.length - 1 || processing}
                      className="p-1 text-neutral-700 hover:text-teal-700 disabled:opacity-30 cursor-pointer rounded"
                      aria-label={`Move page ${page.originalIndex + 1} right`}
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSavePdf}
            disabled={processing}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Saving Reordered PDF...</span>
              </>
            ) : (
              <>
                <Shuffle size={18} />
                <span>Save Organized PDF</span>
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

      {/* Organized Download Card */}
      {downloadUrl && file && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                Organized PDF ready · {pages.length} page
                {pages.length !== 1 ? "s" : ""} in new order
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