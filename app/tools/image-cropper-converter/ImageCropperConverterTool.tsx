"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Crop,
  Upload,
  Download,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

type ImageFormat = "image/png" | "image/jpeg" | "image/webp" | "image/avif";

interface CropBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface DragState {
  x: number;
  y: number;
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
}

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB
const DEFAULT_CROP: CropBox = { x: 10, y: 10, width: 80, height: 80 };

function getExtension(format: ImageFormat): string {
  switch (format) {
    case "image/jpeg":
      return "jpg";
    case "image/webp":
      return "webp";
    case "image/avif":
      return "avif";
    default:
      return "png";
  }
}

export default function ImageCropperConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [targetFormat, setTargetFormat] = useState<ImageFormat>("image/png");
  const [quality, setQuality] = useState<number>(0.9);

  const [imgDimensions, setImgDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  const [cropBox, setCropBox] = useState<CropBox>(DEFAULT_CROP);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [convertedSize, setConvertedSize] = useState<number | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageSrcRef = useRef<string | null>(null);
  const downloadUrlRef = useRef<string | null>(null);
  const activeRunIdRef = useRef<number>(0);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [activeHandle, setActiveHandle] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState<DragState>({
    x: 0,
    y: 0,
    cropX: 0,
    cropY: 0,
    cropW: 0,
    cropH: 0,
  });

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  useEffect(() => {
    imageSrcRef.current = imageSrc;
  }, [imageSrc]);

  useEffect(() => {
    downloadUrlRef.current = downloadUrl;
  }, [downloadUrl]);

  useEffect(() => {
    return () => {
      activeRunIdRef.current += 1;
      if (imageSrcRef.current && imageSrcRef.current.startsWith("blob:")) {
        URL.revokeObjectURL(imageSrcRef.current);
      }
      if (
        downloadUrlRef.current &&
        downloadUrlRef.current.startsWith("blob:")
      ) {
        URL.revokeObjectURL(downloadUrlRef.current);
      }
    };
  }, []);

  function revokeDownload() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setDownloadUrl(null);
    setConvertedSize(null);
  }

  function resetTool() {
    activeRunIdRef.current += 1;
    revokeDownload();
    if (imageSrc && imageSrc.startsWith("blob:")) {
      URL.revokeObjectURL(imageSrc);
    }
    setFile(null);
    setImageSrc(null);
    setImgDimensions({ width: 0, height: 0 });
    setCropBox(DEFAULT_CROP);
    setProcessing(false);
    setError("");
    setIsDragging(false);
    setActiveHandle(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFile(selectedFile: File) {
    if (!selectedFile.type.startsWith("image/")) {
      setError(
        "Unsupported file format. Please select a valid image file (JPG, PNG, WebP, AVIF)."
      );
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File exceeds the 50 MB limit. Please upload a smaller image.");
      return;
    }

    const runId = ++activeRunIdRef.current;
    revokeDownload();
    if (imageSrc && imageSrc.startsWith("blob:")) {
      URL.revokeObjectURL(imageSrc);
    }

    const url = URL.createObjectURL(selectedFile);
    const img = new Image();
    img.onload = () => {
      if (runId !== activeRunIdRef.current) return;
      setImgDimensions({
        width: img.naturalWidth || 1,
        height: img.naturalHeight || 1,
      });
    };
    img.onerror = () => {
      if (runId !== activeRunIdRef.current) return;
      setError("Could not decode this image file. Please try another file.");
    };
    img.src = url;

    setFile(selectedFile);
    setImageSrc(url);
    setCropBox(DEFAULT_CROP);
    setError("");
  }

  function handleMouseDown(
    e: React.MouseEvent,
    handle: string | null = null
  ) {
    e.stopPropagation();
    if (!containerRef.current || processing) return;

    setIsDragging(true);
    setActiveHandle(handle);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      cropX: cropBox.x,
      cropY: cropBox.y,
      cropW: cropBox.width,
      cropH: cropBox.height,
    });
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const deltaX = ((e.clientX - dragStart.x) / rect.width) * 100;
    const deltaY = ((e.clientY - dragStart.y) / rect.height) * 100;

    let { cropX, cropY, cropW, cropH } = dragStart;

    if (!activeHandle) {
      const newX = Math.max(0, Math.min(cropX + deltaX, 100 - cropW));
      const newY = Math.max(0, Math.min(cropY + deltaY, 100 - cropH));
      revokeDownload();
      setCropBox((prev) => ({ ...prev, x: newX, y: newY }));
    } else {
      if (activeHandle.includes("n")) {
        const newY = Math.max(0, Math.min(cropY + deltaY, cropY + cropH - 10));
        const newH = cropH + (cropY - newY);
        cropY = newY;
        cropH = newH;
      }
      if (activeHandle.includes("s")) {
        cropH = Math.max(10, Math.min(cropH + deltaY, 100 - cropY));
      }
      if (activeHandle.includes("w")) {
        const newX = Math.max(0, Math.min(cropX + deltaX, cropX + cropW - 10));
        const newW = cropW + (cropX - newX);
        cropX = newX;
        cropW = newW;
      }
      if (activeHandle.includes("e")) {
        cropW = Math.max(10, Math.min(cropW + deltaX, 100 - cropX));
      }

      revokeDownload();
      setCropBox({ x: cropX, y: cropY, width: cropW, height: cropH });
    }
  }

  function handleMouseUp() {
    setIsDragging(false);
    setActiveHandle(null);
  }

  function updateManualWidth(rawVal: number) {
    const clampedW = Math.max(
      10,
      Math.min(100, Number.isFinite(rawVal) ? rawVal : 10)
    );
    revokeDownload();
    setCropBox((prev) => ({
      ...prev,
      width: clampedW,
      x: Math.min(prev.x, 100 - clampedW),
    }));
  }

  function updateManualHeight(rawVal: number) {
    const clampedH = Math.max(
      10,
      Math.min(100, Number.isFinite(rawVal) ? rawVal : 10)
    );
    revokeDownload();
    setCropBox((prev) => ({
      ...prev,
      height: clampedH,
      y: Math.min(prev.y, 100 - clampedH),
    }));
  }

  async function handleCropAndConvert() {
    if (!file || !imageSrc || processing) return;

    const runId = ++activeRunIdRef.current;
    setProcessing(true);
    setError("");
    revokeDownload();

    try {
      const img = new Image();
      img.src = imageSrc;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image load error"));
      });

      if (runId !== activeRunIdRef.current) return;

      const natW = img.naturalWidth || 1;
      const natH = img.naturalHeight || 1;

      const sourceX = Math.max(0, (cropBox.x / 100) * natW);
      const sourceY = Math.max(0, (cropBox.y / 100) * natH);
      const sourceW = Math.max(1, (cropBox.width / 100) * natW);
      const sourceH = Math.max(1, (cropBox.height / 100) * natH);

      const canvas = document.createElement("canvas");
      canvas.width = Math.round(sourceW);
      canvas.height = Math.round(sourceH);

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas context unavailable");
      }

      if (targetFormat === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(
        img,
        sourceX,
        sourceY,
        sourceW,
        sourceH,
        0,
        0,
        canvas.width,
        canvas.height
      );

      canvas.toBlob(
        (blob) => {
          if (runId !== activeRunIdRef.current) return;
          if (blob) {
            const url = URL.createObjectURL(blob);
            setDownloadUrl(url);
            setConvertedSize(blob.size);
          } else {
            setError(
              `Failed to export as ${getExtension(targetFormat).toUpperCase()}. Your browser may not support encoding this format.`
            );
          }
          setProcessing(false);
        },
        targetFormat,
        quality
      );
    } catch (err) {
      console.error(err);
      if (runId === activeRunIdRef.current) {
        setError("An error occurred during cropping and conversion.");
        setProcessing(false);
      }
    }
  }

  const ext = getExtension(targetFormat);
  const outputFileName = file
    ? `${file.name.replace(/\.[^/.]+$/, "")}-cropped.${ext}`
    : `cropped-image.${ext}`;

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      {!file && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload an image to crop and convert format"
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
          className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all max-w-3xl mx-auto focus:outline-none focus:ring-2 focus:ring-teal-500 ${
            dragActive
              ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
              : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
            <Upload size={22} />
          </div>
          <p className="font-semibold text-neutral-900 text-base mb-1">
            Drop your image file here or click to browse
          </p>
          <p className="text-sm text-neutral-600">
            Supports <strong>JPG</strong>, <strong>PNG</strong>,{" "}
            <strong>WebP</strong>, and <strong>AVIF</strong> (up to 50 MB)
          </p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) handleFile(e.target.files[0]);
          e.target.value = "";
        }}
      />

      {/* Error Alert When No File Selected */}
      {!file && error && (
        <div
          role="alert"
          className="max-w-3xl mx-auto p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Cropper & Converter Workspace */}
      {file && imageSrc && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Interactive Image Cropper Workspace */}
          <div className="lg:col-span-2 bg-neutral-50 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[450px] border border-neutral-200 select-none shadow-2xs">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className="relative border border-neutral-300 shadow-sm bg-white overflow-hidden max-w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={`Crop preview for ${file.name}`}
                draggable={false}
                className="block max-w-full max-h-[500px] object-contain"
              />

              {/* Interactive Crop Box with Handles */}
              <div
                onMouseDown={(e) => handleMouseDown(e, null)}
                style={{
                  left: `${cropBox.x}%`,
                  top: `${cropBox.y}%`,
                  width: `${cropBox.width}%`,
                  height: `${cropBox.height}%`,
                }}
                className="absolute border-2 border-teal-600 bg-teal-600/15 cursor-move"
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Top-left crop handle"
                  aria-valuemin={10}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(cropBox.width)}
                  onMouseDown={(e) => handleMouseDown(e, "nw")}
                  className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 bg-teal-600 border border-white rounded-full cursor-nwse-resize"
                />
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Top-right crop handle"
                  aria-valuemin={10}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(cropBox.width)}
                  onMouseDown={(e) => handleMouseDown(e, "ne")}
                  className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-teal-600 border border-white rounded-full cursor-nesw-resize"
                />
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Bottom-left crop handle"
                  aria-valuemin={10}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(cropBox.height)}
                  onMouseDown={(e) => handleMouseDown(e, "sw")}
                  className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 bg-teal-600 border border-white rounded-full cursor-nesw-resize"
                />
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Bottom-right crop handle"
                  aria-valuemin={10}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(cropBox.height)}
                  onMouseDown={(e) => handleMouseDown(e, "se")}
                  className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 bg-teal-600 border border-white rounded-full cursor-nwse-resize"
                />
              </div>
            </div>
          </div>

          {/* Sidebar Controls */}
          <div className="border border-neutral-200 rounded-xl p-6 space-y-6 bg-white shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-neutral-900 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Original: {imgDimensions.width} × {imgDimensions.height} px (
                  {humanSize(file.size)})
                </p>
              </div>
              <button
                type="button"
                onClick={resetTool}
                disabled={processing}
                className="flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-red-600 transition cursor-pointer shrink-0 disabled:opacity-40"
              >
                <RotateCcw size={13} />
                <span>Change</span>
              </button>
            </div>

            {/* Target Format */}
            <div className="space-y-2 border-t border-neutral-100 pt-4">
              <label
                htmlFor="crop-target-format"
                className="block text-xs font-semibold text-neutral-800"
              >
                Output Format:
              </label>
              <select
                id="crop-target-format"
                value={targetFormat}
                disabled={processing}
                onChange={(e) => {
                  revokeDownload();
                  setTargetFormat(e.target.value as ImageFormat);
                }}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs sm:text-sm bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
              >
                <option value="image/png">PNG (Lossless / Transparent)</option>
                <option value="image/jpeg">JPG / JPEG (Standard Image)</option>
                <option value="image/webp">
                  WebP (Modern Optimized Web Format)
                </option>
                <option value="image/avif">
                  AVIF (Ultra Compression Modern)
                </option>
              </select>
            </div>

            {/* Quality Slider (for JPG, WebP, AVIF) */}
            {targetFormat !== "image/png" && (
              <div className="space-y-2 border-t border-neutral-100 pt-4">
                <div className="flex justify-between items-center text-xs">
                  <label
                    htmlFor="crop-quality-slider"
                    className="font-semibold text-neutral-800"
                  >
                    Quality / Compression:
                  </label>
                  <span className="font-bold text-teal-700">
                    {Math.round(quality * 100)}%
                  </span>
                </div>
                <input
                  id="crop-quality-slider"
                  type="range"
                  min={0.3}
                  max={1.0}
                  step={0.05}
                  value={quality}
                  disabled={processing}
                  onChange={(e) => {
                    revokeDownload();
                    setQuality(Number(e.target.value));
                  }}
                  className="w-full accent-teal-600 cursor-pointer"
                />
              </div>
            )}

            {/* Crop Box Manual Inputs */}
            <div className="space-y-2 border-t border-neutral-100 pt-4">
              <span className="block text-xs font-semibold text-neutral-800">
                Crop Area (%)
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label
                    htmlFor="crop-width-pct"
                    className="text-[11px] text-neutral-600 block"
                  >
                    Width (%)
                  </label>
                  <input
                    id="crop-width-pct"
                    type="number"
                    min={10}
                    max={100}
                    value={Math.round(cropBox.width)}
                    disabled={processing}
                    onChange={(e) => updateManualWidth(Number(e.target.value))}
                    className="w-full px-3 py-1.5 border border-neutral-300 rounded-lg text-xs mt-1 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="crop-height-pct"
                    className="text-[11px] text-neutral-600 block"
                  >
                    Height (%)
                  </label>
                  <input
                    id="crop-height-pct"
                    type="number"
                    min={10}
                    max={100}
                    value={Math.round(cropBox.height)}
                    disabled={processing}
                    onChange={(e) => updateManualHeight(Number(e.target.value))}
                    className="w-full px-3 py-1.5 border border-neutral-300 rounded-lg text-xs mt-1 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCropAndConvert}
              disabled={processing}
              className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              {processing ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Processing Image...</span>
                </>
              ) : (
                <>
                  <Crop size={18} />
                  <span>Crop & Convert Image</span>
                </>
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="p-3 border border-red-200 bg-red-50 rounded-lg flex items-center gap-2 text-xs text-red-700"
              >
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {downloadUrl && (
              <div className="border border-teal-200 rounded-xl p-4 bg-teal-50/70 space-y-3">
                <div className="flex items-center justify-between text-xs text-teal-900 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={16} className="text-teal-700 shrink-0" />
                    <span>Image Converted!</span>
                  </span>
                  {convertedSize !== null && (
                    <span>{humanSize(convertedSize)}</span>
                  )}
                </div>
                <a
                  href={downloadUrl}
                  download={outputFileName}
                  className="flex items-center justify-center gap-2 w-full bg-teal-600 text-white text-xs font-semibold py-2.5 rounded-lg hover:bg-teal-700 transition shadow-xs"
                >
                  <Download size={15} />
                  <span>Download Image ({ext.toUpperCase()})</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}