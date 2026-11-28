"use client";

import React, { useState, useRef, useEffect } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { PDFDocument } from "pdf-lib";
import {
  Upload,
  Download,
  FileText,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Info,
} from "lucide-react";

type Crop = { x: number; y: number; w: number; h: number };
type DragMode =
  | "move"
  | "new"
  | "n"
  | "s"
  | "e"
  | "w"
  | "ne"
  | "nw"
  | "se"
  | "sw";
type Scope = "all" | "current";
type Result = { url: string; name: string; size: number };

const DEFAULT_CROP: Crop = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };
const MIN_SIZE = 0.03;
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

const HANDLES: { mode: DragMode; left: string; top: string; cursor: string }[] =
  [
    { mode: "nw", left: "0%", top: "0%", cursor: "nwse-resize" },
    { mode: "n", left: "50%", top: "0%", cursor: "ns-resize" },
    { mode: "ne", left: "100%", top: "0%", cursor: "nesw-resize" },
    { mode: "e", left: "100%", top: "50%", cursor: "ew-resize" },
    { mode: "se", left: "100%", top: "100%", cursor: "nwse-resize" },
    { mode: "s", left: "50%", top: "100%", cursor: "ns-resize" },
    { mode: "sw", left: "0%", top: "100%", cursor: "nesw-resize" },
    { mode: "w", left: "0%", top: "50%", cursor: "ew-resize" },
  ];

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
const pct = (v: number) => `${v * 100}%`;

function humanSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

let pdfjsPromise: Promise<typeof import("pdfjs-dist")> | null = null;
function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import("pdfjs-dist")
      .then((mod) => {
        mod.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        return mod;
      })
      .catch((err) => {
        pdfjsPromise = null;
        throw err;
      });
  }
  return pdfjsPromise;
}

export default function CropPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState<{ w: number; h: number } | null>(
    null
  );
  const [rendering, setRendering] = useState(false);
  const [crop, setCrop] = useState<Crop>(DEFAULT_CROP);
  const [scope, setScope] = useState<Scope>("all");
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const bytesRef = useRef<ArrayBuffer | null>(null);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    mode: DragMode;
    startX: number;
    startY: number;
    startCrop: Crop;
    rect: DOMRect;
  } | null>(null);

  useEffect(() => {
    return () => {
      void pdfDocRef.current?.loadingTask.destroy();
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (!pdfDoc) return;
    let cancelled = false;
    let task: { cancel: () => void } | null = null;

    (async () => {
      try {
        setRendering(true);
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        setPageSize({ w: base.width, h: base.height });

        const scale = Math.min(2, 1800 / Math.max(base.width, base.height));
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const renderTask = page.render({ canvas, viewport });
        task = renderTask;
        await renderTask.promise;
        if (!cancelled) setRendering(false);
      } catch (err: unknown) {
        const errorObj = err as { name?: string };
        if (errorObj?.name === "RenderingCancelledException") return;
        console.error(err);
        if (!cancelled) {
          setRendering(false);
          setError("Could not display this page.");
        }
      }
    })();

    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [pdfDoc, pageNum]);

  function clearResult() {
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setResult(null);
  }

  function reset() {
    void pdfDocRef.current?.loadingTask.destroy();
    pdfDocRef.current = null;
    bytesRef.current = null;
    clearResult();
    setPdfDoc(null);
    setFile(null);
    setNumPages(0);
    setPageNum(1);
    setPageSize(null);
    setCrop(DEFAULT_CROP);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFile(selected: File) {
    const isPdf =
      selected.type === "application/pdf" ||
      selected.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setError("Please choose a valid PDF (.pdf) file.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setError("File exceeds the 100 MB limit. Please upload a smaller PDF.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const buffer = await selected.arrayBuffer();
      const pdfjs = await loadPdfjs();
      const doc = await pdfjs.getDocument({
        data: new Uint8Array(buffer.slice(0)),
      }).promise;

      void pdfDocRef.current?.loadingTask.destroy();
      pdfDocRef.current = doc;
      bytesRef.current = buffer;
      clearResult();
      setFile(selected);
      setPdfDoc(doc);
      setNumPages(doc.numPages);
      setPageNum(1);
      setPageSize(null);
      setCrop(DEFAULT_CROP);
    } catch (err: unknown) {
      console.error(err);
      const errorObj = err as { name?: string };
      setError(
        errorObj?.name === "PasswordException"
          ? "This PDF is password-protected. Remove the password first, then try again."
          : "Could not read this PDF. The file may be damaged."
      );
    } finally {
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function goToPage(n: number) {
    const next = clamp(n, 1, numPages);
    if (next === pageNum) return;
    clearResult();
    setError("");
    setPageNum(next);
  }

  function beginDrag(
    e: React.PointerEvent<HTMLElement>,
    mode: DragMode
  ) {
    const stage = stageRef.current;
    if (!stage || processing) return;
    e.preventDefault();
    e.stopPropagation();
    clearResult();
    setError("");
    dragRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: crop,
      rect: stage.getBoundingClientRect(),
    };
    stage.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d) return;
    const { rect, startCrop: s, mode } = d;
    if (rect.width <= 0 || rect.height <= 0) return;

    const dx = (e.clientX - d.startX) / rect.width;
    const dy = (e.clientY - d.startY) / rect.height;

    if (mode === "new") {
      const ax = clamp((d.startX - rect.left) / rect.width, 0, 1);
      const ay = clamp((d.startY - rect.top) / rect.height, 0, 1);
      const cx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const cy = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      const rawW = Math.abs(cx - ax);
      const rawH = Math.abs(cy - ay);
      const w = Math.max(MIN_SIZE, rawW);
      const h = Math.max(MIN_SIZE, rawH);
      const x =
        cx >= ax
          ? clamp(ax, 0, 1 - w)
          : clamp(ax - w, 0, 1 - w);
      const y =
        cy >= ay
          ? clamp(ay, 0, 1 - h)
          : clamp(ay - h, 0, 1 - h);
      setCrop({ x, y, w, h });
      return;
    }

    if (mode === "move") {
      setCrop({
        ...s,
        x: clamp(s.x + dx, 0, 1 - s.w),
        y: clamp(s.y + dy, 0, 1 - s.h),
      });
      return;
    }

    let left = s.x;
    let top = s.y;
    let right = s.x + s.w;
    let bottom = s.y + s.h;
    if (mode.includes("w")) left = clamp(s.x + dx, 0, right - MIN_SIZE);
    if (mode.includes("e"))
      right = clamp(s.x + s.w + dx, left + MIN_SIZE, 1);
    if (mode.includes("n")) top = clamp(s.y + dy, 0, bottom - MIN_SIZE);
    if (mode.includes("s"))
      bottom = clamp(s.y + s.h + dy, top + MIN_SIZE, 1);
    setCrop({ x: left, y: top, w: right - left, h: bottom - top });
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }
  }

  async function applyCrop() {
    const doc = pdfDocRef.current;
    const bytes = bytesRef.current;
    if (!doc || !bytes || !file || processing || rendering) return;

    setProcessing(true);
    setError("");
    clearResult();
    try {
      const out = await PDFDocument.load(bytes);
      const pages = out.getPages();
      const targets =
        scope === "all" ? pages.map((_, i) => i) : [pageNum - 1];

      for (const i of targets) {
        const jsPage = await doc.getPage(i + 1);
        const vp = jsPage.getViewport({ scale: 1 });
        const [x1, y1] = vp.convertToPdfPoint(
          crop.x * vp.width,
          crop.y * vp.height
        );
        const [x2, y2] = vp.convertToPdfPoint(
          (crop.x + crop.w) * vp.width,
          (crop.y + crop.h) * vp.height
        );
        const left = Math.min(x1, x2);
        const bottom = Math.min(y1, y2);
        const width = Math.max(1, Math.abs(x2 - x1));
        const height = Math.max(1, Math.abs(y2 - y1));

        const page = pages[i];
        page.setMediaBox(left, bottom, width, height);
        page.setCropBox(left, bottom, width, height);
        page.setBleedBox(left, bottom, width, height);
        page.setTrimBox(left, bottom, width, height);
        page.setArtBox(left, bottom, width, height);
      }

      const saved = await out.save();
      const blob = new Blob([new Uint8Array(saved)], {
        type: "application/pdf",
      });
      const url = URL.createObjectURL(blob);
      resultUrlRef.current = url;
      setResult({
        url,
        name: file.name.replace(/\.pdf$/i, "") + "-cropped.pdf",
        size: blob.size,
      });
    } catch (err: unknown) {
      console.error(err);
      const msg = String((err as { message?: string })?.message ?? "");
      setError(
        /encrypt/i.test(msg)
          ? "This PDF has editing restrictions, so it cannot be cropped."
          : "Something went wrong while cropping this PDF."
      );
    } finally {
      setProcessing(false);
    }
  }

  const selectionMm = pageSize
    ? {
        w: Math.round(((pageSize.w * crop.w) / 72) * 25.4),
        h: Math.round(((pageSize.h * crop.h) / 72) * 25.4),
      }
    : null;

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) handleFile(e.target.files[0]);
          e.target.value = "";
        }}
      />

      {!file ? (
        <>
          <div
            role="button"
            tabIndex={loading ? -1 : 0}
            aria-label="Upload a PDF file to crop margins or page areas"
            aria-disabled={loading}
            onClick={() => !loading && fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (!loading && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (!loading) setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (!loading && e.dataTransfer.files?.[0])
                handleFile(e.dataTransfer.files[0]);
            }}
            className={`max-w-3xl border-2 border-dashed rounded-2xl p-12 text-center transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              loading
                ? "cursor-wait opacity-70 bg-neutral-50 border-neutral-200"
                : "cursor-pointer"
            } ${
              dragActive
                ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
                : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
              {loading ? (
                <Loader2 size={22} className="animate-spin" />
              ) : (
                <Upload size={22} />
              )}
            </div>
            <p className="font-semibold text-neutral-900 text-base mb-1">
              {loading
                ? "Opening your PDF..."
                : "Drop your PDF here or click to browse"}
            </p>
            <p className="text-sm text-neutral-600">
              Supports <strong>.PDF</strong> files up to 100 MB
            </p>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-600 font-medium">
              {error}
            </p>
          )}
        </>
      ) : (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 items-start">
          {/* Preview Stage */}
          <div className="bg-neutral-100 rounded-2xl p-4 sm:p-8 flex flex-col items-center gap-5 border border-neutral-200">
            <div
              ref={stageRef}
              onPointerDown={(e) => beginDrag(e, "new")}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="relative bg-white shadow-md select-none touch-none cursor-crosshair"
              style={{
                aspectRatio: pageSize
                  ? `${pageSize.w} / ${pageSize.h}`
                  : "3 / 4",
                width: pageSize
                  ? `min(100%, calc(75vh * ${pageSize.w / pageSize.h}), 760px)`
                  : "100%",
              }}
            >
              <canvas
                key={pageNum}
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              {rendering && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-white/50">
                  <Loader2 size={28} className="animate-spin text-teal-600" />
                </div>
              )}

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute"
                  style={{
                    left: pct(crop.x),
                    top: pct(crop.y),
                    width: pct(crop.w),
                    height: pct(crop.h),
                    boxShadow: "0 0 0 9999px rgba(0,0,0,0.5)",
                  }}
                />
              </div>

              <div
                onPointerDown={(e) => beginDrag(e, "move")}
                className="absolute ring-2 ring-teal-500 cursor-move"
                style={{
                  left: pct(crop.x),
                  top: pct(crop.y),
                  width: pct(crop.w),
                  height: pct(crop.h),
                }}
              >
                {HANDLES.map((h) => (
                  <div
                    key={h.mode}
                    onPointerDown={(e) => beginDrag(e, h.mode)}
                    className="absolute w-6 h-6 flex items-center justify-center"
                    style={{
                      left: h.left,
                      top: h.top,
                      transform: "translate(-50%, -50%)",
                      cursor: h.cursor,
                    }}
                  >
                    <span className="block w-3 h-3 bg-white border-2 border-teal-500 rounded-sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Page Navigation */}
            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => goToPage(pageNum - 1)}
                disabled={pageNum <= 1 || processing}
                aria-label="Previous page"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-neutral-300 hover:border-teal-500 disabled:opacity-40 disabled:hover:border-neutral-300 cursor-pointer transition"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-neutral-700 min-w-24 text-center">
                Page{" "}
                <span className="font-semibold text-neutral-900">
                  {pageNum}
                </span>{" "}
                of {numPages}
              </span>
              <button
                type="button"
                onClick={() => goToPage(pageNum + 1)}
                disabled={pageNum >= numPages || processing}
                aria-label="Next page"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-neutral-300 hover:border-teal-500 disabled:opacity-40 disabled:hover:border-neutral-300 cursor-pointer transition"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Options Panel */}
          <aside className="border border-neutral-200 rounded-xl p-5 bg-white shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-neutral-900 truncate">
                  {file.name}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  disabled={processing}
                  className="text-xs text-neutral-600 hover:text-red-600 underline cursor-pointer disabled:opacity-40"
                >
                  Change file
                </button>
              </div>
            </div>

            <div className="flex gap-2 rounded-lg bg-teal-50 text-teal-950 text-sm p-3 mb-5 border border-teal-100">
              <Info size={16} className="shrink-0 mt-0.5 text-teal-700" />
              <p className="text-xs leading-relaxed">
                Click and drag on the page to select the area you want to keep.
                Drag the handles to resize it.
              </p>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-neutral-900">
                Pages
              </span>
              <button
                type="button"
                onClick={() => {
                  clearResult();
                  setError("");
                  setCrop(DEFAULT_CROP);
                }}
                disabled={processing}
                className="text-xs font-medium text-red-600 hover:underline cursor-pointer disabled:opacity-40"
              >
                Reset selection
              </button>
            </div>

            <div className="flex flex-col gap-2 mb-4">
              {[
                { id: "all" as Scope, label: "All pages" },
                { id: "current" as Scope, label: `Current page (${pageNum})` },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 text-sm cursor-pointer border rounded-lg px-4 py-3 transition-colors ${
                    scope === opt.id
                      ? "border-teal-600 bg-teal-50/50 text-neutral-900 font-medium"
                      : "border-neutral-200 hover:border-teal-400 text-neutral-800"
                  }`}
                >
                  <input
                    type="radio"
                    name="scope"
                    checked={scope === opt.id}
                    disabled={processing}
                    onChange={() => {
                      clearResult();
                      setError("");
                      setScope(opt.id);
                    }}
                    className="accent-teal-600 w-4 h-4 cursor-pointer"
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            {selectionMm && (
              <p className="text-xs text-neutral-600 mb-5">
                Selected area on this page: {selectionMm.w} × {selectionMm.h}{" "}
                mm
              </p>
            )}

            <button
              type="button"
              onClick={applyCrop}
              disabled={processing || rendering}
              className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 disabled:opacity-60 cursor-pointer transition shadow-sm"
            >
              {processing && <Loader2 size={18} className="animate-spin" />}
              {processing ? "Cropping..." : "Crop PDF"}
            </button>

            {error && (
              <p role="alert" className="mt-4 text-xs text-red-600 font-medium">
                {error}
              </p>
            )}

            {result && (
              <div className="mt-5 border border-teal-200 bg-teal-50/80 rounded-xl p-4">
                <p className="text-sm font-semibold text-teal-950 mb-1">
                  Your PDF is ready
                </p>
                <p className="text-xs text-teal-800 mb-3 truncate">
                  {result.name} · {humanSize(result.size)}
                </p>
                <a
                  href={result.url}
                  download={result.name}
                  className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-teal-700 transition shadow-xs"
                >
                  <Download size={16} />
                  Download PDF
                </a>
              </div>
            )}
          </aside>
        </div>
      )}

      <p className="text-xs text-neutral-600 max-w-2xl leading-relaxed">
        Your PDF is cropped locally in your browser and never uploaded. Cropping
        hides the area outside your selection but does not permanently delete it
        from the file, so do not rely on it to remove confidential
        information.
      </p>
    </div>
  );
}