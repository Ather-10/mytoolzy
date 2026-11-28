"use client";

import { useState, useRef, useEffect } from "react";
import {
  Unlock,
  Download,
  Loader2,
  Eye,
  EyeOff,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

export default function UnlockPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [progressText, setProgressText] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  // Revoke previous object URL when replaced or unmounted
  useEffect(() => {
    return () => {
      if (downloadUrl && downloadUrl.startsWith("blob:")) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  function clearFile() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setFile(null);
    setPassword("");
    setDownloadUrl(null);
    setError("");
    setProgressText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFile(selectedFile: File) {
    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Unsupported file format. Please select a valid PDF (.pdf) file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File exceeds the 50 MB limit. Please select a smaller PDF document.");
      return;
    }

    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }

    setFile(selectedFile);
    setDownloadUrl(null);
    setError("");
    setProgressText("");
  }

  async function handleUnlockPdf() {
    if (!file || processing) return;

    setProcessing(true);
    setError("");
    setProgressText("Loading PDF engine...");

    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    try {
      const { jsPDF } = await import("jspdf");
      // @ts-ignore
      const pdfjsLib = await import("pdfjs-dist");

      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

      const arrayBuffer = await file.arrayBuffer();

      const loadingTask = pdfjsLib.getDocument({
        data: arrayBuffer,
        password: password || undefined,
      });

      const pdfDoc = await loadingTask.promise;
      const totalPages = pdfDoc.numPages;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let doc: any = null;

      for (let i = 1; i <= totalPages; i++) {
        setProgressText(`Decrypting page ${i} of ${totalPages}...`);
        const page = await pdfDoc.getPage(i);

        const unscaledViewport = page.getViewport({ scale: 1.0 });
        const renderViewport = page.getViewport({ scale: 2.0 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = renderViewport.width;
        canvas.height = renderViewport.height;

        if (context) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const renderParams: any = {
            canvasContext: context,
            viewport: renderViewport,
            canvas: canvas,
          };

          await page.render(renderParams).promise;
          const imgData = canvas.toDataURL("image/jpeg", 0.95);

          const orientation =
            unscaledViewport.width > unscaledViewport.height ? "landscape" : "portrait";

          const pdfWidth = unscaledViewport.width;
          const pdfHeight = unscaledViewport.height;

          if (i === 1) {
            doc = new jsPDF({
              orientation,
              unit: "pt",
              format: [pdfWidth, pdfHeight],
            });
            doc.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
          } else {
            doc.addPage([pdfWidth, pdfHeight], orientation);
            doc.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
          }
        }
      }

      if (doc) {
        const blob = doc.output("blob");
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
      }
    } catch (err: unknown) {
      console.error(err);
      const errObj = err as { name?: string; message?: string };
      if (
        errObj?.name === "PasswordException" ||
        errObj?.message?.toLowerCase().includes("password")
      ) {
        setError(
          password
            ? "Incorrect password. Please check your PDF password and try again."
            : "This PDF is locked with an open password. Please enter the password above."
        );
      } else {
        setError("Failed to unlock this PDF file. The document may be corrupted.");
      }
    } finally {
      setProcessing(false);
      setProgressText("");
    }
  }

  const outputFileName = file
    ? file.name.replace(/\.pdf$/i, "-unlocked.pdf")
    : "unlocked.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload protected PDF file to unlock"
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
          <Unlock size={22} />
        </div>
        <p className="font-semibold text-neutral-900 text-base mb-1">
          Drop your protected PDF here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Supports encrypted <strong>.PDF</strong> files up to 50 MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {/* Password & Unlock Box */}
      {file && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-5 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-neutral-900 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Size: {humanSize(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearFile}
              disabled={processing}
              aria-label="Remove selected PDF"
              className="text-neutral-500 hover:text-red-600 p-1.5 rounded-md transition disabled:opacity-40 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div>
            <label
              htmlFor="pdf-password-input"
              className="block text-sm font-medium text-neutral-800 mb-2"
            >
              PDF Password{" "}
              <span className="text-neutral-500 font-normal">
                (leave blank if removing print/copy restrictions only)
              </span>
            </label>
            <div className="relative">
              <input
                id="pdf-password-input"
                type={showPassword ? "text" : "password"}
                placeholder="Enter document password"
                value={password}
                disabled={processing}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleUnlockPdf();
                  }
                }}
                className="w-full px-4 py-2.5 pr-11 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 bg-white text-neutral-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 p-1 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleUnlockPdf}
            disabled={processing}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>{progressText || "Unlocking PDF..."}</span>
              </>
            ) : (
              <>
                <Unlock size={18} />
                <span>Remove Password & Unlock PDF</span>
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

      {/* Unlocked Download Card */}
      {downloadUrl && file && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                Password removed successfully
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
            Download Unlocked PDF
          </a>
        </div>
      )}
    </div>
  );
}