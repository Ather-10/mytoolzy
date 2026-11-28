"use client";

import { useState, useRef, useEffect } from "react";
import {
  Maximize2,
  Upload,
  Download,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

const PRESETS = [
  { label: "Instagram Post", w: 1080, h: 1080 },
  { label: "Instagram Story", w: 1080, h: 1920 },
  { label: "Facebook Cover", w: 820, h: 312 },
  { label: "YouTube Thumbnail", w: 1280, h: 720 },
  { label: "Profile Picture", w: 400, h: 400 },
  { label: "Twitter/X Post", w: 1600, h: 900 },
];

type Unit = "px" | "in" | "cm" | "mm";
type OutputMime = "image/jpeg" | "image/png" | "image/webp";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB
const MAX_DIMENSION = 10000; // 10,000 px safety guard

function pxToUnit(px: number, unit: Unit, dpi: number): number {
  if (unit === "px") return px;
  if (unit === "in") return px / dpi;
  if (unit === "cm") return (px / dpi) * 2.54;
  if (unit === "mm") return (px / dpi) * 25.4;
  return px;
}

function unitToPx(value: number, unit: Unit, dpi: number): number {
  if (!Number.isFinite(value) || value <= 0) return 1;
  let rawPx = value;
  if (unit === "in") rawPx = value * dpi;
  else if (unit === "cm") rawPx = (value / 2.54) * dpi;
  else if (unit === "mm") rawPx = (value / 25.4) * dpi;
  return Math.min(MAX_DIMENSION, Math.max(1, Math.round(rawPx)));
}

function isSupportedImage(file: File): boolean {
  const mime = file.type.toLowerCase();
  if (
    mime === "image/jpeg" ||
    mime === "image/jpg" ||
    mime === "image/png" ||
    mime === "image/webp"
  ) {
    return true;
  }
  return /\.(jpe?g|png|webp)$/i.test(file.name);
}

export default function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [originalDims, setOriginalDims] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });
  const [widthPx, setWidthPx] = useState<number>(0);
  const [heightPx, setHeightPx] = useState<number>(0);
  const [unit, setUnit] = useState<Unit>("px");
  const [dpi, setDpi] = useState<number>(96);
  const [lockRatio, setLockRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<OutputMime>("image/jpeg");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultUrlRef = useRef<string | null>(null);
  const activeRunIdRef = useRef<number>(0);

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  useEffect(() => {
    resultUrlRef.current = resultUrl;
  }, [resultUrl]);

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      if (resultUrlRef.current && resultUrlRef.current.startsWith("blob:")) {
        URL.revokeObjectURL(resultUrlRef.current);
      }
    };
  }, []);

  function revokeResultUrl() {
    if (resultUrl && resultUrl.startsWith("blob:")) {
      URL.revokeObjectURL(resultUrl);
    }
    setResultUrl(null);
    setResultSize(0);
  }

  function resetTool() {
    activeRunIdRef.current += 1;
    revokeResultUrl();
    setFile(null);
    setImgEl(null);
    setOriginalDims({ w: 0, h: 0 });
    setWidthPx(0);
    setHeightPx(0);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFile(selectedFile: File) {
    if (!isSupportedImage(selectedFile)) {
      setError("Unsupported file format. Please select a JPG, PNG, or WebP image.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File exceeds the 50 MB limit. Please upload a smaller image.");
      return;
    }

    const runId = ++activeRunIdRef.current;
    setError("");
    revokeResultUrl();

    const objectUrl = URL.createObjectURL(selectedFile);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      if (runId !== activeRunIdRef.current) return;
      const natW = img.naturalWidth || 1;
      const natH = img.naturalHeight || 1;
      setFile(selectedFile);
      setImgEl(img);
      setOriginalDims({ w: natW, h: natH });
      setWidthPx(natW);
      setHeightPx(natH);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      if (runId !== activeRunIdRef.current) return;
      setError("Could not decode this image file. Please try another JPG, PNG, or WebP.");
    };
    img.src = objectUrl;
  }

  function handleWidthInput(displayValue: number) {
    const newWidthPx = unitToPx(displayValue, unit, dpi);
    setWidthPx(newWidthPx);
    if (lockRatio && originalDims.w > 0) {
      const ratioH = Math.round((newWidthPx / originalDims.w) * originalDims.h);
      setHeightPx(Math.min(MAX_DIMENSION, Math.max(1, ratioH)));
    }
  }

  function handleHeightInput(displayValue: number) {
    const newHeightPx = unitToPx(displayValue, unit, dpi);
    setHeightPx(newHeightPx);
    if (lockRatio && originalDims.h > 0) {
      const ratioW = Math.round((newHeightPx / originalDims.h) * originalDims.w);
      setWidthPx(Math.min(MAX_DIMENSION, Math.max(1, ratioW)));
    }
  }

  function applyPreset(w: number, h: number) {
    setWidthPx(Math.min(MAX_DIMENSION, Math.max(1, w)));
    setHeightPx(Math.min(MAX_DIMENSION, Math.max(1, h)));
  }

  function applyPercent(percent: number) {
    if (originalDims.w <= 0 || originalDims.h <= 0) return;
    setWidthPx(
      Math.min(
        MAX_DIMENSION,
        Math.max(1, Math.round(originalDims.w * (percent / 100)))
      )
    );
    setHeightPx(
      Math.min(
        MAX_DIMENSION,
        Math.max(1, Math.round(originalDims.h * (percent / 100)))
      )
    );
  }

  useEffect(() => {
    if (!imgEl || widthPx < 1 || heightPx < 1) return;

    const runId = ++activeRunIdRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = widthPx;
    canvas.height = heightPx;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (format === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, widthPx, heightPx);
    }
    ctx.drawImage(imgEl, 0, 0, widthPx, heightPx);

    canvas.toBlob(
      (blob) => {
        if (!blob || runId !== activeRunIdRef.current) return;
        const nextUrl = URL.createObjectURL(blob);
        setResultUrl((prev) => {
          if (prev && prev.startsWith("blob:")) {
            URL.revokeObjectURL(prev);
          }
          return nextUrl;
        });
        setResultSize(blob.size);
      },
      format,
      0.9
    );
  }, [imgEl, widthPx, heightPx, format]);

  function download() {
    if (!resultUrl || !file) return;
    const ext =
      format === "image/jpeg"
        ? "jpg"
        : format === "image/webp"
        ? "webp"
        : "png";
    const baseName = file.name.replace(/\.[^/.]+$/, "");
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = `${baseName}-resized.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const displayWidth =
    unit === "px"
      ? widthPx
      : Number(pxToUnit(widthPx, unit, dpi).toFixed(2));
  const displayHeight =
    unit === "px"
      ? heightPx
      : Number(pxToUnit(heightPx, unit, dpi).toFixed(2));

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      {!file && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload JPG, PNG, or WebP image to resize"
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
          className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
            dragActive
              ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
              : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
            <Upload size={22} />
          </div>
          <p className="font-semibold text-neutral-900 text-base mb-1">
            Drop an image here or click to browse
          </p>
          <p className="text-sm text-neutral-600">
            Supports <strong>JPG</strong>, <strong>PNG</strong>, or{" "}
            <strong>WebP</strong> (up to 50 MB)
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) handleFile(e.target.files[0]);
          e.target.value = "";
        }}
      />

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

      {/* Resizer Controls & Preview */}
      {file && (
        <div className="border border-neutral-200 rounded-xl p-6 bg-white shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
            <div className="min-w-0">
              <p className="font-semibold text-sm text-neutral-900 truncate">
                {file.name}
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">
                Original: {originalDims.w}×{originalDims.h}px ·{" "}
                {humanSize(file.size)}
              </p>
            </div>
            <button
              type="button"
              onClick={resetTool}
              className="flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-teal-700 transition cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Choose a different image</span>
            </button>
          </div>

          {/* Presets */}
          <div>
            <p className="text-xs font-semibold text-neutral-800 uppercase tracking-wider mb-2">
              Quick presets
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.w, p.h)}
                  className="text-xs font-medium border border-neutral-200 rounded-lg px-3 py-1.5 bg-neutral-50 hover:border-teal-500 hover:text-teal-700 transition cursor-pointer"
                >
                  {p.label} ({p.w}×{p.h})
                </button>
              ))}
            </div>
          </div>

          {/* Percent shortcuts */}
          <div>
            <p className="text-xs font-semibold text-neutral-800 uppercase tracking-wider mb-2">
              Scale by percentage
            </p>
            <div className="flex flex-wrap gap-2">
              {[25, 50, 75, 100].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => applyPercent(p)}
                  className="text-xs font-medium border border-neutral-200 rounded-lg px-3 py-1.5 bg-neutral-50 hover:border-teal-500 hover:text-teal-700 transition cursor-pointer"
                >
                  {p}%
                </button>
              ))}
            </div>
          </div>

          {/* Unit + DPI */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="resizer-unit-select"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Unit
              </label>
              <select
                id="resizer-unit-select"
                value={unit}
                onChange={(e) => setUnit(e.target.value as Unit)}
                className="w-full border border-neutral-300 rounded-lg p-2.5 text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value="px">Pixels (px)</option>
                <option value="in">Inches (in)</option>
                <option value="cm">Centimeters (cm)</option>
                <option value="mm">Millimeters (mm)</option>
              </select>
            </div>
            {unit !== "px" && (
              <div>
                <label
                  htmlFor="resizer-dpi-select"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Resolution (DPI)
                </label>
                <select
                  id="resizer-dpi-select"
                  value={dpi}
                  onChange={(e) => setDpi(Number(e.target.value))}
                  className="w-full border border-neutral-300 rounded-lg p-2.5 text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
                >
                  <option value={72}>72 (Web)</option>
                  <option value={96}>96 (Screen)</option>
                  <option value={150}>150 (Draft print)</option>
                  <option value={300}>300 (Print quality)</option>
                </select>
              </div>
            )}
          </div>

          {/* Manual width/height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="resizer-width-input"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Width ({unit})
              </label>
              <input
                id="resizer-width-input"
                type="number"
                min={unit === "px" ? 1 : 0.01}
                step={unit === "px" ? 1 : 0.1}
                value={displayWidth}
                onChange={(e) => handleWidthInput(Number(e.target.value))}
                className="w-full border border-neutral-300 rounded-lg p-2.5 text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              />
            </div>
            <div>
              <label
                htmlFor="resizer-height-input"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Height ({unit})
              </label>
              <input
                id="resizer-height-input"
                type="number"
                min={unit === "px" ? 1 : 0.01}
                step={unit === "px" ? 1 : 0.1}
                value={displayHeight}
                onChange={(e) => handleHeightInput(Number(e.target.value))}
                className="w-full border border-neutral-300 rounded-lg p-2.5 text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              />
            </div>
          </div>

          {unit !== "px" && (
            <p className="text-xs text-neutral-600">
              = {widthPx} × {heightPx} pixels at {dpi} DPI
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label
              htmlFor="resizer-lock-ratio"
              className="flex items-center gap-2 text-sm text-neutral-800 cursor-pointer"
            >
              <input
                id="resizer-lock-ratio"
                type="checkbox"
                checked={lockRatio}
                onChange={(e) => setLockRatio(e.target.checked)}
                className="accent-teal-600 w-4 h-4 rounded cursor-pointer"
              />
              <span>Lock aspect ratio</span>
            </label>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="resizer-format-select"
                className="text-xs font-semibold text-neutral-800"
              >
                Output format:
              </label>
              <select
                id="resizer-format-select"
                value={format}
                onChange={(e) => setFormat(e.target.value as OutputMime)}
                className="border border-neutral-300 rounded-lg px-3 py-1.5 text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          {/* Preview + download */}
          {resultUrl && (
            <div className="border border-teal-200 bg-teal-50/30 rounded-xl p-4 space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resultUrl}
                alt={`Resized preview (${widthPx}x${heightPx}px)`}
                className="max-w-full max-h-64 mx-auto rounded-lg border border-neutral-200 bg-white"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-700 pt-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <Maximize2 size={15} className="text-teal-700" />
                  <span>
                    {widthPx}×{heightPx}px · {humanSize(resultSize)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={download}
                  className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition cursor-pointer shadow-xs"
                >
                  <Download size={16} />
                  <span>Download</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}