"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  FileUp,
  Download,
  Loader2,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

type ConversionStatus =
  | "idle"
  | "uploading"
  | "converting"
  | "done"
  | "error"
  | "limit";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB
const POLL_INTERVAL_MS = 2000;
const MAX_POLL_ATTEMPTS = 90; // ~3 minutes

export default function PdfToWordTool() {
  const [status, setStatus] = useState<ConversionStatus>("idle");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeRunIdRef = useRef<number>(0);

  const stopPolling = useCallback(() => {
    if (pollTimerRef.current !== null) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      stopPolling();
    };
  }, [stopPolling]);

  function resetTool() {
    activeRunIdRef.current += 1;
    stopPolling();
    setStatus("idle");
    setDownloadUrl(null);
    setFileName("");
    setErrorMessage("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFile(file: File) {
    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      stopPolling();
      setFileName(file.name);
      setDownloadUrl(null);
      setErrorMessage("Unsupported file format. Please select a valid PDF (.pdf) file.");
      setStatus("error");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      stopPolling();
      setFileName(file.name);
      setDownloadUrl(null);
      setErrorMessage("File exceeds the 50 MB limit. Please choose a smaller PDF.");
      setStatus("error");
      return;
    }

    const runId = ++activeRunIdRef.current;
    stopPolling();
    setFileName(file.name);
    setDownloadUrl(null);
    setErrorMessage("");
    setStatus("uploading");

    try {
      // 1. Create conversion job on our server
      const jobRes = await fetch("/api/pdf-to-word/create-job", {
        method: "POST",
      });
      if (!jobRes.ok) {
        throw new Error(`Create job failed (${jobRes.status})`);
      }
      const jobData = await jobRes.json();
      if (runId !== activeRunIdRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const uploadTask = jobData?.data?.tasks?.find(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (t: any) => t.name === "upload-file"
      );
      const jobId: string | undefined = jobData?.data?.id;

      if (!uploadTask?.result?.form?.url || !jobId) {
        throw new Error("Invalid conversion job response.");
      }

      // 2. Upload file directly to CloudConvert form endpoint
      const form = new FormData();
      Object.entries(uploadTask.result.form.parameters || {}).forEach(
        ([key, value]) => {
          form.append(key, value as string);
        }
      );
      form.append("file", file);

      const uploadRes = await fetch(uploadTask.result.form.url, {
        method: "POST",
        body: form,
      });
      if (!uploadRes.ok) {
        throw new Error(`Upload failed (${uploadRes.status})`);
      }
      if (runId !== activeRunIdRef.current) return;

      // 3. Poll job status until finished or errored
      setStatus("converting");
      let attempts = 0;

      pollTimerRef.current = setInterval(async () => {
        if (runId !== activeRunIdRef.current) {
          stopPolling();
          return;
        }

        attempts += 1;
        if (attempts > MAX_POLL_ATTEMPTS) {
          stopPolling();
          setErrorMessage(
            "Conversion is taking longer than expected. Please try again."
          );
          setStatus("error");
          return;
        }

        try {
          const statusRes = await fetch(
            `/api/pdf-to-word/status?jobId=${encodeURIComponent(jobId)}`
          );
          if (!statusRes.ok) {
            throw new Error(`Status check failed (${statusRes.status})`);
          }
          const statusData = await statusRes.json();
          if (runId !== activeRunIdRef.current) return;

          const job = statusData?.data;
          if (!job) return;

          if (job.status === "finished") {
            stopPolling();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const exportTask = job.tasks?.find(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (t: any) => t.name === "export-file"
            );
            const url: string | undefined = exportTask?.result?.files?.[0]?.url;
            if (url) {
              setDownloadUrl(url);
              setStatus("done");
            } else {
              setErrorMessage("Converted file link was not returned.");
              setStatus("error");
            }
          } else if (job.status === "error") {
            stopPolling();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const failedTask = job.tasks?.find(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (t: any) => t.status === "error"
            );
            const msg: string = failedTask?.message || "";
            if (msg.toLowerCase().includes("credit")) {
              setStatus("limit");
            } else {
              setErrorMessage(
                msg || "Could not convert this PDF into a Word document."
              );
              setStatus("error");
            }
          }
        } catch (pollErr) {
          console.error(pollErr);
          if (runId === activeRunIdRef.current) {
            stopPolling();
            setErrorMessage(
              "Network error while checking conversion status. Please try again."
            );
            setStatus("error");
          }
        }
      }, POLL_INTERVAL_MS);
    } catch (err) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        stopPolling();
        setErrorMessage(
          "Unable to start PDF to Word conversion. Please check your file and try again."
        );
        setStatus("error");
      }
    }
  }

  const isBusy = status === "uploading" || status === "converting";
  const outputFileName = fileName
    ? fileName.replace(/\.pdf$/i, ".docx")
    : "document.docx";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={isBusy ? -1 : 0}
        aria-label="Upload PDF file to convert to Word DOCX"
        aria-disabled={isBusy}
        onClick={() => !isBusy && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (!isBusy && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isBusy) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (!isBusy && e.dataTransfer.files?.[0]) {
            handleFile(e.dataTransfer.files[0]);
          }
        }}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
          isBusy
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
          Drop your PDF here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Converts <strong>.PDF</strong> files into editable{" "}
          <strong>.DOCX</strong> (up to 50 MB)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {/* Uploading & Converting Progress Card */}
      {isBusy && (
        <div
          role="status"
          aria-live="polite"
          className="p-5 border border-teal-200 bg-teal-50/50 rounded-xl flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Loader2 size={20} className="text-teal-600 animate-spin shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-900 truncate">
                {fileName}
              </p>
              <p className="text-xs text-teal-800 mt-0.5">
                {status === "uploading"
                  ? "Uploading PDF file..."
                  : "Converting PDF into editable Word (.docx)..."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetTool}
            aria-label="Cancel conversion"
            className="text-neutral-500 hover:text-red-600 p-1.5 rounded-md transition cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Daily Quota Limit Message */}
      {status === "limit" && (
        <div
          role="alert"
          className="p-4 border border-amber-200 bg-amber-50 rounded-xl flex items-center justify-between gap-3 text-sm text-amber-900"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle size={18} className="text-amber-600 shrink-0" />
            <span>
              Daily free conversion limit reached. Please try again tomorrow.
            </span>
          </div>
          <button
            type="button"
            onClick={resetTool}
            className="text-xs font-semibold underline hover:text-amber-950 cursor-pointer shrink-0"
          >
            Reset
          </button>
        </div>
      )}

      {/* Error Message */}
      {status === "error" && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center justify-between gap-3 text-sm text-red-700"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle size={18} className="shrink-0" />
            <span>
              {errorMessage ||
                "An error occurred while converting your PDF to Word."}
            </span>
          </div>
          <button
            type="button"
            onClick={resetTool}
            className="text-xs font-semibold underline hover:text-red-900 cursor-pointer shrink-0"
          >
            Try again
          </button>
        </div>
      )}

      {/* Completed Download Card */}
      {status === "done" && downloadUrl && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 flex items-center gap-1">
                <FileText size={13} />
                <span>Editable Word document ready</span>
              </span>
              <span className="text-sm font-bold text-neutral-900 truncate block">
                {outputFileName}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={resetTool}
              className="border border-neutral-300 bg-white text-neutral-700 text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-lg hover:border-neutral-400 transition cursor-pointer"
            >
              Convert Another
            </button>
            <a
              href={downloadUrl}
              download={outputFileName}
              className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition shadow-sm"
            >
              <Download size={16} />
              <span>Download DOCX</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}