"use client";

import { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileDown,
  Upload,
  Download,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

function humanSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

export default function CompressPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const downloadUrlRef = useRef<string | null>(null);
  const activeRunIdRef = useRef<number>(0);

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
    setOriginalSize(0);
    setCompressedSize(0);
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
    setOriginalSize(selectedFile.size);
    setCompressedSize(0);
    setError("");
    setProcessing(true);

    try {
      const bytes = await selectedFile.arrayBuffer();
      const pdf = await PDFDocument.load(bytes, { updateMetadata: false });

      pdf.setTitle("");
      pdf.setAuthor("");
      pdf.setSubject("");
      pdf.setKeywords([]);
      pdf.setProducer("");
      pdf.setCreator("");

      const compressedBytes = await pdf.save({
        useObjectStreams: true,
      });

      const blobBytes = new ArrayBuffer(compressedBytes.byteLength);
      new Uint8Array(blobBytes).set(compressedBytes);
      const blob = new Blob([blobBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      if (runId !== activeRunIdRef.current) {
        URL.revokeObjectURL(url);
        return;
      }

      setDownloadUrl(url);
      setCompressedSize(blob.size);
    } catch (err) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        setError(
          "Something went wrong. Make sure this is a valid, unencrypted PDF file."
        );
      }
    } finally {
      if (runId === activeRunIdRef.current) {
        setProcessing(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    }
  }

  const pct =
    originalSize > 0 && compressedSize > 0
      ? ((originalSize - compressedSize) / originalSize) * 100
      : null;

  const outputFileName = file
    ? file.name.replace(/\.pdf$/i, "-compressed.pdf")
    : "compressed.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload a PDF file to compress"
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
            ? "cursor-wait opacity-70 bg-neutral-50 border-neutral-200"
            : "cursor-pointer"
        } ${
          dragActive
            ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
            : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
        }`}
      >
        <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
          {processing ? (
            <Loader2 size={22} className="animate-spin" />
          ) : (
            <Upload size={22} />
          )}
        </div>
        <p className="font-semibold text-neutral-900 text-base mb-1">
          {processing
            ? "Compressing your PDF..."
            : "Drop your PDF here or click to browse"}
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

      {/* Processing Indicator */}
      {processing && (
        <div className="flex items-center gap-2 text-sm text-neutral-700 font-medium">
          <Loader2 size={16} className="animate-spin text-teal-600" />
          <span>Compressing PDF locally in your browser...</span>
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

      {/* Compressed Result Card */}
      {downloadUrl && file && (
        <div className="border border-teal-200 bg-teal-50/40 rounded-xl p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <FileDown size={18} className="text-teal-700 shrink-0" />
              <span className="text-sm font-semibold text-neutral-900 truncate">
                {file.name}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={resetTool}
                className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer"
              >
                <X size={14} />
                <span>Clear</span>
              </button>
              <a
                href={downloadUrl}
                download={outputFileName}
                className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition shadow-xs"
              >
                <Download size={16} />
                <span>Download</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-700">
            <span className="line-through opacity-60">
              {humanSize(originalSize)}
            </span>
            <span>→</span>
            <span className="font-bold text-neutral-900">
              {humanSize(compressedSize)}
            </span>
            {pct !== null && (
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  pct >= 0
                    ? "bg-teal-100 text-teal-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {pct >= 0 ? "−" : "+"}
                {Math.abs(pct).toFixed(0)}%
              </span>
            )}
          </div>

          {pct !== null && pct < 5 && (
            <p className="text-xs text-neutral-600">
              This PDF is already well optimized, so size reduction is minimal.
            </p>
          )}
        </div>
      )}
    </div>
  );
}