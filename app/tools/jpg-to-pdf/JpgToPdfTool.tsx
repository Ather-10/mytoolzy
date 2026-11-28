"use client";

import { useState, useRef, useEffect } from "react";
import { jsPDF } from "jspdf";
import {
  ImagePlus,
  ArrowLeft,
  ArrowRight,
  Trash2,
  FileDown,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

interface ImageFile {
  id: string;
  file: File;
  previewUrl: string;
}

type PageSizeOption = "a4" | "fit";
type OrientationOption = "portrait" | "landscape";

const MAX_IMAGE_SIZE = 50 * 1024 * 1024; // 50 MB per image
const SUPPORTED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

function isSupportedImage(file: File): boolean {
  if (SUPPORTED_TYPES.has(file.type.toLowerCase())) return true;
  return /\.(jpe?g|png|webp)$/i.test(file.name);
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = document.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to decode image."));
    img.src = src;
  });
}

function buildPdfImagePayload(
  img: HTMLImageElement,
  fileType: string
): { dataUrl: string; format: "JPEG" | "PNG" } {
  const normalizedType = fileType.toLowerCase();

  if (normalizedType === "image/png") {
    return { dataUrl: img.src, format: "PNG" };
  }

  if (normalizedType === "image/jpeg" || normalizedType === "image/jpg") {
    return { dataUrl: img.src, format: "JPEG" };
  }

  // Convert WebP or other raster formats via canvas to JPEG for consistent jsPDF support
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas context unavailable.");
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return {
    dataUrl: canvas.toDataURL("image/jpeg", 0.92),
    format: "JPEG",
  };
}

export default function JpgToPdfTool() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [pageSize, setPageSize] = useState<PageSizeOption>("a4");
  const [orientation, setOrientation] = useState<OrientationOption>("portrait");
  const [margin, setMargin] = useState<number>(10);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<ImageFile[]>([]);
  const downloadUrlRef = useRef<string | null>(null);
  const activeRunIdRef = useRef<number>(0);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    downloadUrlRef.current = downloadUrl;
  }, [downloadUrl]);

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      imagesRef.current.forEach((item) => {
        if (item.previewUrl.startsWith("blob:")) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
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

  function clearAllImages() {
    activeRunIdRef.current += 1;
    revokeDownloadUrl();
    images.forEach((item) => {
      if (item.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });
    setImages([]);
    setProcessing(false);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFiles(selectedFiles: FileList | File[]) {
    const incoming = Array.from(selectedFiles);
    const validImages: ImageFile[] = [];
    let skippedUnsupported = 0;
    let skippedOversize = 0;

    const stamp = Date.now();
    incoming.forEach((f, idx) => {
      if (!isSupportedImage(f)) {
        skippedUnsupported += 1;
        return;
      }
      if (f.size > MAX_IMAGE_SIZE) {
        skippedOversize += 1;
        return;
      }
      validImages.push({
        id: `${stamp}-${idx}-${Math.random().toString(36).slice(2, 8)}`,
        file: f,
        previewUrl: URL.createObjectURL(f),
      });
    });

    if (validImages.length > 0) {
      activeRunIdRef.current += 1;
      revokeDownloadUrl();
      setImages((prev) => [...prev, ...validImages]);
    }

    if (skippedOversize > 0) {
      setError(
        `${skippedOversize} image(s) exceeded the 50 MB limit and were skipped.`
      );
    } else if (skippedUnsupported > 0 && validImages.length === 0) {
      setError(
        "Unsupported file format. Please select JPG, PNG, or WebP images."
      );
    } else if (skippedUnsupported > 0) {
      setError(
        `${skippedUnsupported} unsupported file(s) were skipped. Only JPG, PNG, and WebP are converted.`
      );
    } else {
      setError("");
    }
  }

  function removeImage(id: string) {
    activeRunIdRef.current += 1;
    revokeDownloadUrl();
    setError("");
    setImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target && target.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((img) => img.id !== id);
    });
  }

  function moveImage(fromIndex: number, toIndex: number) {
    if (toIndex < 0 || toIndex >= images.length) return;
    activeRunIdRef.current += 1;
    revokeDownloadUrl();
    setError("");
    setImages((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated;
    });
  }

  async function handleConvertToPdf() {
    if (images.length === 0 || processing) return;

    const runId = ++activeRunIdRef.current;
    setProcessing(true);
    setError("");
    revokeDownloadUrl();

    try {
      let doc: jsPDF | null = null;

      for (let i = 0; i < images.length; i++) {
        if (runId !== activeRunIdRef.current) return;
        const imgItem = images[i];
        const img = await loadHtmlImage(imgItem.previewUrl);
        if (runId !== activeRunIdRef.current) return;

        const imgWidth = img.naturalWidth || 800;
        const imgHeight = img.naturalHeight || 600;

        const effectiveMargin = Math.max(0, margin);
        let pdfWidth = 595.28; // Standard A4 width in pt
        let pdfHeight = 841.89; // Standard A4 height in pt
        let pageOrientation: OrientationOption = orientation;

        if (pageSize === "fit") {
          pdfWidth = Math.max(72, imgWidth + effectiveMargin * 2);
          pdfHeight = Math.max(72, imgHeight + effectiveMargin * 2);
          pageOrientation = imgWidth > imgHeight ? "landscape" : "portrait";
        } else if (orientation === "landscape") {
          pdfWidth = 841.89;
          pdfHeight = 595.28;
        }

        const pageFormat: "a4" | [number, number] =
          pageSize === "fit" ? [pdfWidth, pdfHeight] : "a4";

        if (i === 0) {
          doc = new jsPDF({
            orientation: pageOrientation,
            unit: "pt",
            format: pageFormat,
          });
        } else if (doc) {
          doc.addPage(pageFormat, pageOrientation);
        }

        if (doc) {
          const availWidth = Math.max(24, pdfWidth - effectiveMargin * 2);
          const availHeight = Math.max(24, pdfHeight - effectiveMargin * 2);

          const ratio = Math.min(
            availWidth / imgWidth,
            availHeight / imgHeight
          );
          const finalWidth = imgWidth * ratio;
          const finalHeight = imgHeight * ratio;

          const x = (pdfWidth - finalWidth) / 2;
          const y = (pdfHeight - finalHeight) / 2;

          const { dataUrl, format } = buildPdfImagePayload(
            img,
            imgItem.file.type
          );
          doc.addImage(dataUrl, format, x, y, finalWidth, finalHeight);
        }
      }

      if (doc && runId === activeRunIdRef.current) {
        const blob = doc.output("blob");
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
      }
    } catch (err) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        setError(
          "An error occurred while converting images to PDF. Ensure all images are valid and uncorrupted."
        );
      }
    } finally {
      if (runId === activeRunIdRef.current) {
        setProcessing(false);
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      <div
        role="button"
        tabIndex={processing ? -1 : 0}
        aria-label="Upload JPG, PNG, or WebP images to convert into a PDF"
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
          if (!processing && e.dataTransfer.files?.length) {
            handleFiles(e.dataTransfer.files);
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
          <ImagePlus size={22} />
        </div>
        <p className="font-semibold text-neutral-900 text-base mb-1">
          Drop your images here or click to browse
        </p>
        <p className="text-sm text-neutral-600">
          Supports <strong>JPG</strong>, <strong>PNG</strong>, and{" "}
          <strong>WebP</strong> (up to 50 MB each)
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {/* Layout Settings & Page Grid */}
      {images.length > 0 && (
        <div className="border border-neutral-200 rounded-xl p-6 space-y-6 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
            <p className="font-semibold text-sm text-neutral-900">
              Selected Images:{" "}
              <span className="text-teal-700 font-bold">{images.length}</span>
            </p>
            <button
              type="button"
              onClick={clearAllImages}
              disabled={processing}
              className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer disabled:opacity-40"
            >
              <X size={15} />
              <span>Clear All</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-neutral-50 p-4 rounded-xl border border-neutral-200">
            <div>
              <label
                htmlFor="jpg-pdf-page-size"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Page Size:
              </label>
              <select
                id="jpg-pdf-page-size"
                value={pageSize}
                disabled={processing}
                onChange={(e) => {
                  revokeDownloadUrl();
                  setPageSize(e.target.value as PageSizeOption);
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value="a4">Standard A4</option>
                <option value="fit">Fit to Image Size</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="jpg-pdf-orientation"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Orientation:
              </label>
              <select
                id="jpg-pdf-orientation"
                value={orientation}
                disabled={pageSize === "fit" || processing}
                onChange={(e) => {
                  revokeDownloadUrl();
                  setOrientation(e.target.value as OrientationOption);
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600 disabled:opacity-50"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="jpg-pdf-margin"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Margin (pt):
              </label>
              <select
                id="jpg-pdf-margin"
                value={margin}
                disabled={processing}
                onChange={(e) => {
                  revokeDownloadUrl();
                  setMargin(Number(e.target.value));
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value={0}>No Margin (0pt)</option>
                <option value={10}>Small Margin (10pt)</option>
                <option value={20}>Large Margin (20pt)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-72 overflow-y-auto p-3 border border-neutral-200 rounded-xl bg-neutral-50">
            {images.map((img, idx) => (
              <div
                key={img.id}
                className="bg-white border border-neutral-200 rounded-lg p-2 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.previewUrl}
                    alt={`Page ${idx + 1} preview: ${img.file.name}`}
                    className="h-24 w-full object-cover rounded-md mb-1.5"
                  />
                  <p className="text-[11px] font-semibold text-neutral-700 truncate mb-1.5">
                    #{idx + 1} · {img.file.name}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-100 pt-1.5">
                  <button
                    type="button"
                    onClick={() => moveImage(idx, idx - 1)}
                    disabled={idx === 0 || processing}
                    className="p-1 text-neutral-700 hover:text-teal-700 disabled:opacity-30 cursor-pointer rounded"
                    aria-label={`Move ${img.file.name} left`}
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    disabled={processing}
                    className="p-1 text-neutral-600 hover:text-red-600 disabled:opacity-30 cursor-pointer rounded"
                    aria-label={`Remove ${img.file.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(idx, idx + 1)}
                    disabled={idx === images.length - 1 || processing}
                    className="p-1 text-neutral-700 hover:text-teal-700 disabled:opacity-30 cursor-pointer rounded"
                    aria-label={`Move ${img.file.name} right`}
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleConvertToPdf}
            disabled={processing}
            className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            {processing ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Converting Images to PDF...</span>
              </>
            ) : (
              <>
                <FileDown size={18} />
                <span>
                  Convert {images.length} Image{images.length !== 1 ? "s" : ""}{" "}
                  to PDF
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

      {/* Converted Download Card */}
      {downloadUrl && (
        <div className="p-5 border border-teal-200 bg-teal-50/70 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-teal-700 block">
                PDF ready · {images.length} image
                {images.length !== 1 ? "s" : ""} converted
              </span>
              <span className="text-sm font-bold text-neutral-900 truncate block">
                images-converted.pdf
              </span>
            </div>
          </div>
          <a
            href={downloadUrl}
            download="images-converted.pdf"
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