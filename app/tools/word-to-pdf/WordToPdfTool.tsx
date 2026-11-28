"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Download, Loader2, FileText, CheckCircle2, AlertCircle } from "lucide-react";

type Status =
  | "idle"
  | "uploading"
  | "converting"
  | "done"
  | "error"
  | "limit"
  | "invalid"
  | "too_large";

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25 MB

export default function WordToPdfTool() {
  const [status, setStatus] = useState<Status>("idle");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function stopPolling() {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }

  useEffect(() => stopPolling, []);

  function reset() {
    stopPolling();
    setStatus("idle");
    setDownloadUrl(null);
    setFileName("");
    setFileSize(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFile(file: File) {
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".doc") && !lower.endsWith(".docx")) {
      setStatus("invalid");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setStatus("too_large");
      return;
    }

    stopPolling();
    setFileName(file.name);
    setFileSize(file.size);
    setDownloadUrl(null);
    setStatus("uploading");

    try {
      // 1. Create the job on our server (API key stays secret)
      const jobRes = await fetch("/api/word-to-pdf/create-job", { method: "POST" });
      if (jobRes.status === 402) {
        setStatus("limit");
        return;
      }
      const jobData = await jobRes.json();
      const job = jobData?.data;
      const uploadTask = job?.tasks?.find((t: { name: string }) => t.name === "upload-file");
      if (!job || !uploadTask?.result?.form) throw new Error("Could not create job");

      // 2. Upload the file straight to CloudConvert
      const form = new FormData();
      Object.entries(uploadTask.result.form.parameters).forEach(([key, value]) => {
        form.append(key, value as string);
      });
      form.append("file", file);

      const uploadRes = await fetch(uploadTask.result.form.url, {
        method: "POST",
        body: form,
      });
      if (!uploadRes.ok) throw new Error("Upload failed");

      // 3. Poll until the conversion finishes (stop after ~2 minutes)
      setStatus("converting");
      let attempts = 0;
      pollRef.current = setInterval(async () => {
        attempts += 1;
        if (attempts > 60) {
          stopPolling();
          setStatus("error");
          return;
        }
        try {
          const res = await fetch(`/api/pdf-to-word/status?jobId=${job.id}`);
          const data = await res.json();
          const current = data?.data;

          if (current?.status === "finished") {
            stopPolling();
            const exportTask = current.tasks.find(
              (t: { name: string }) => t.name === "export-file"
            );
            const url = exportTask?.result?.files?.[0]?.url;
            if (url) {
              setDownloadUrl(url);
              setStatus("done");
            } else {
              setStatus("error");
            }
          } else if (current?.status === "error") {
            stopPolling();
            const failed = current.tasks.find(
              (t: { status: string; message?: string }) => t.status === "error"
            );
            setStatus(failed?.message?.toLowerCase().includes("credit") ? "limit" : "error");
          }
        } catch (err) {
          console.error(err);
          stopPolling();
          setStatus("error");
        }
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  const busy = status === "uploading" || status === "converting";
  const outputPdfName = fileName ? `${fileName.replace(/\.(docx?|DOCX?)$/, "")}.pdf` : "document.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={busy ? -1 : 0}
        aria-label="Upload Word document (.doc or .docx) to convert to PDF"
        aria-disabled={busy}
        onClick={() => !busy && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (!busy && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!busy) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (!busy && e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
        }}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
          busy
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
          Drop your Word document here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Supports <strong>.DOC</strong> and <strong>.DOCX</strong> files up to 25 MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {/* Loading / Progress State */}
      {busy && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 border border-neutral-200 rounded-xl bg-neutral-50 flex items-center gap-3 text-sm text-neutral-700"
        >
          <Loader2 size={20} className="animate-spin text-teal-600 shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold text-neutral-900 truncate">
              {status === "uploading" ? "Uploading" : "Converting to PDF"}: {fileName}
            </p>
            <p className="text-xs text-neutral-600">
              {fileSize > 0 ? `${humanSize(fileSize)} · ` : ""}Preserving fonts, layout, and tables...
            </p>
          </div>
        </div>
      )}

      {/* Error & Validation States */}
      {status === "invalid" && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>Unsupported file format. Please select a valid Word document (.doc or .docx).</span>
        </div>
      )}

      {status === "too_large" && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>File exceeds the 25 MB limit. Please upload a smaller DOC or DOCX document.</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>Conversion failed due to a network or processing issue. Please try again.</span>
        </div>
      )}

      {status === "limit" && (
        <div
          role="alert"
          className="p-4 border border-amber-200 bg-amber-50 rounded-xl flex items-center gap-2.5 text-sm text-amber-800"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>Daily free cloud conversion limit reached. Please try again tomorrow.</span>
        </div>
      )}

      {/* Completed Result Card */}
      {status === "done" && downloadUrl && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                <CheckCircle2 size={14} />
                <span>Ready to download</span>
              </div>
              <p className="text-sm font-bold text-neutral-900 truncate">{outputPdfName}</p>
            </div>
          </div>

          <a
            href={downloadUrl}
            download={outputPdfName}
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition shrink-0 shadow-sm"
          >
            <Download size={16} />
            Download PDF
          </a>
        </div>
      )}

      {(status === "done" ||
        status === "error" ||
        status === "limit" ||
        status === "invalid" ||
        status === "too_large") && (
        <div>
          <button
            type="button"
            onClick={reset}
            className="text-sm font-medium text-neutral-600 hover:text-teal-600 underline cursor-pointer"
          >
            Convert another Word document
          </button>
        </div>
      )}
    </div>
  );
}