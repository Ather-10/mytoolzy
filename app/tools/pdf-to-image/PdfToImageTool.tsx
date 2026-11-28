"use client";

import { useState, useRef, useEffect } from "react";
import {
  FileImage,
  Upload,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

interface RenderedImage {
  pageIndex: number;
  dataUrl: string;
}

type OutputFormat = "image/jpeg" | "image/png";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

export default function PdfToImageTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imageFormat, setImageFormat] = useState<OutputFormat>("image/jpeg");
  const [scale, setScale] = useState<number>(2.0);
  const [renderedImages, setRenderedImages] = useState<RenderedImage[]>([]);
  const [processing, setProcessing] = useState<boolean>(false);
  const [downloadingAll, setDownloadingAll] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeRunIdRef = useRef<number>(0);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
    };
  }, []);

  function resetTool() {
    activeRunIdRef.current += 1;
    setFile(null);
    setRenderedImages([]);
    setProcessing(false);
    setDownloadingAll(false);
    setProgress(0);
    setError("");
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
      setError("File exceeds the 50 MB limit. Please upload a smaller PDF.");
      return;
    }

    activeRunIdRef.current += 1;
    setFile(selectedFile);
    setRenderedImages([]);
    setProgress(0);
    setError("");
  }

  async function handleConvertToImages() {
    if (!file || processing) return;

    const runId = ++activeRunIdRef.current;
    setProcessing(true);
    setProgress(0);
    setError("");
    setRenderedImages([]);

    try {
      // @ts-ignore
      const pdfjsLib = await import("pdfjs-dist");

      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      if (runId !== activeRunIdRef.current) return;

      const totalPages = pdfDoc.numPages;
      const extractedList: RenderedImage[] = [];

      for (let i = 1; i <= totalPages; i++) {
        if (runId !== activeRunIdRef.current) return;
        const page = await pdfDoc.getPage(i);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        if (context) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const renderParams: any = {
            canvasContext: context,
            viewport,
            canvas,
          };

          await page.render(renderParams).promise;
          if (runId !== activeRunIdRef.current) return;

          const dataUrl =
            imageFormat === "image/jpeg"
              ? canvas.toDataURL("image/jpeg", 0.95)
              : canvas.toDataURL("image/png");

          extractedList.push({
            pageIndex: i,
            dataUrl,
          });
        }

        setProgress(Math.round((i / totalPages) * 100));
      }

      if (runId === activeRunIdRef.current) {
        setRenderedImages(extractedList);
      }
    } catch (err: unknown) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        const errObj = err as { name?: string };
        if (errObj?.name === "PasswordException") {
          setError(
            "This PDF is password-protected. Unlock it first with Unlock PDF before converting pages to images."
          );
        } else {
          setError("An error occurred while converting the PDF pages to images.");
        }
      }
    } finally {
      if (runId === activeRunIdRef.current) {
        setProcessing(false);
      }
    }
  }

  function downloadSingleImage(dataUrl: string, pageNum: number) {
    if (!file) return;
    const ext = imageFormat === "image/jpeg" ? "jpg" : "png";
    const baseName = file.name.replace(/\.pdf$/i, "");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${baseName}-page-${pageNum}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function downloadAllImages() {
    if (renderedImages.length === 0 || downloadingAll) return;
    setDownloadingAll(true);
    try {
      for (let i = 0; i < renderedImages.length; i++) {
        const item = renderedImages[i];
        downloadSingleImage(item.dataUrl, item.pageIndex);
        if (i < renderedImages.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 180));
        }
      }
    } finally {
      setDownloadingAll(false);
    }
  }

  const extLabel = imageFormat === "image/jpeg" ? "JPG" : "PNG";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload PDF file to convert pages into JPG or PNG images"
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
          Converts <strong>.PDF</strong> pages into <strong>JPG</strong> or{" "}
          <strong>PNG</strong> (up to 50 MB)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {/* Format & Scale Options Card */}
      {file && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-5 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <FileImage size={20} />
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
              onClick={resetTool}
              disabled={processing}
              className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
            >
              <X size={15} />
              <span>Change file</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-200">
            <div>
              <label
                htmlFor="pdf-to-img-format"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Image Format:
              </label>
              <select
                id="pdf-to-img-format"
                value={imageFormat}
                disabled={processing}
                onChange={(e) => {
                  setImageFormat(e.target.value as OutputFormat);
                  setRenderedImages([]);
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value="image/jpeg">JPG (Compact Size)</option>
                <option value="image/png">PNG (Lossless High Quality)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="pdf-to-img-scale"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Resolution / Scale:
              </label>
              <select
                id="pdf-to-img-scale"
                value={scale}
                disabled={processing}
                onChange={(e) => {
                  setScale(Number(e.target.value));
                  setRenderedImages([]);
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value={1.5}>Normal (1.5x HD)</option>
                <option value={2.0}>High Quality (2.0x Ultra HD)</option>
                <option value={3.0}>Extreme Sharp (3.0x Maximum Quality)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleConvertToImages}
            disabled={processing}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Converting Pages... ({progress}%)</span>
              </>
            ) : (
              <>
                <FileImage size={18} />
                <span>Convert PDF to {extLabel} Images</span>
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

      {/* Rendered Pages Grid */}
      {renderedImages.length > 0 && (
        <div className="border border-teal-200 bg-teal-50/30 rounded-xl p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
              <CheckCircle2 size={18} className="text-teal-600 shrink-0" />
              <span>
                Converted Pages:{" "}
                <span className="text-teal-700 font-bold">
                  {renderedImages.length}
                </span>{" "}
                ({extLabel} @ {scale}x)
              </span>
            </div>

            {renderedImages.length > 1 && (
              <button
                type="button"
                onClick={downloadAllImages}
                disabled={downloadingAll}
                className="flex items-center gap-2 bg-teal-600 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer shadow-sm"
              >
                <Download size={15} />
                <span>
                  {downloadingAll
                    ? "Downloading..."
                    : `Download All (${renderedImages.length})`}
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {renderedImages.map((img) => (
              <div
                key={img.pageIndex}
                className="border border-neutral-200 rounded-xl p-3 bg-white flex flex-col justify-between shadow-2xs"
              >
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.dataUrl}
                    alt={`Page ${img.pageIndex} exported as ${extLabel}`}
                    className="w-full h-auto rounded-lg border border-neutral-200 mb-2.5"
                  />
                  <p className="text-xs font-semibold text-center text-neutral-700 mb-2.5">
                    Page {img.pageIndex} ({extLabel})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => downloadSingleImage(img.dataUrl, img.pageIndex)}
                  className="w-full bg-teal-600 text-white text-xs font-semibold py-2 rounded-lg hover:bg-teal-700 transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download Page {img.pageIndex}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}