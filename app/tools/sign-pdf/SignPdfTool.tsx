"use client";

import React, { useState, useRef, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import {
  PenTool,
  Upload,
  Download,
  Loader2,
  X,
  CheckCircle2,
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Type,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface SignatureOverlay {
  id: string;
  dataUrl: string;
  x: number;
  y: number;
  width: number;
  height: number;
  page: number;
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100 MB

/**
 * Normalizes any uploaded image (PNG, JPG, WebP) into a clean PNG DataURL
 * so pdf-lib's embedPng() works reliably for all formats.
 */
function imageFileToPngDataUrl(imgFile: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 400;
        canvas.height = img.naturalHeight || 150;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.readAsDataURL(imgFile);
  });
}

export default function SignPdfTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pageIndex, setPageIndex] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"draw" | "type" | "upload">("draw");

  const [drawColor, setDrawColor] = useState<string>("#000000");
  const [drawLineWidth, setDrawLineWidth] = useState<number>(3);

  const [typedText, setTypedText] = useState<string>("");
  const [typedColor, setTypedColor] = useState<string>("#000000");
  const [selectedFontStyle, setSelectedFontStyle] = useState<string>("font-brush");

  const [signatures, setSignatures] = useState<SignatureOverlay[]>([]);
  const [activeSigId, setActiveSigId] = useState<string | null>(null);

  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const pdfCanvasRef = useRef<HTMLCanvasElement>(null);
  const pdfContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderTaskRef = useRef<any>(null);

  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [isDraggingSig, setIsDraggingSig] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const colorPresets = [
    { name: "Black", hex: "#000000" },
    { name: "Dark Blue", hex: "#1e3a8a" },
    { name: "Teal", hex: "#0d9488" },
    { name: "Red", hex: "#dc2626" },
    { name: "Green", hex: "#16a34a" },
  ];

  function humanSize(bytes: number) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  // Clean up object URL when replaced or unmounted
  useEffect(() => {
    return () => {
      if (downloadUrl && downloadUrl.startsWith("blob:")) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  // Close signature modal on Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isModalOpen]);

  function resetAll() {
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setFile(null);
    setDownloadUrl(null);
    setError("");
    setPageIndex(1);
    setTotalPages(1);
    setSignatures([]);
    setActiveSigId(null);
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
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
    }
    setFile(selectedFile);
    setDownloadUrl(null);
    setError("");
    setPageIndex(1);
    setSignatures([]);
    setActiveSigId(null);
    setIsModalOpen(true);
  }

  useEffect(() => {
    if (!file) return;
    let isMounted = true;

    async function renderPage() {
      try {
        // @ts-ignore
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        if (!file) return;
        const arrayBuffer = await file.arrayBuffer();
        const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        if (isMounted) setTotalPages(pdfDoc.numPages);

        const page = await pdfDoc.getPage(pageIndex);

        const container = pdfContainerRef.current;
        const containerWidth = container?.clientWidth || window.innerWidth - 48;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = Math.min(1.2, containerWidth / baseViewport.width);
        const viewport = page.getViewport({ scale });

        const canvas = pdfCanvasRef.current;
        if (canvas) {
          const context = canvas.getContext("2d");
          canvas.width = viewport.width;
          canvas.height = viewport.height;

          if (renderTaskRef.current) renderTaskRef.current.cancel();

          if (context) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const renderTask = page.render({
              canvasContext: context,
              viewport,
              canvas,
            } as any);
            renderTaskRef.current = renderTask;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            await renderTask.promise.catch((err: any) => {
              if (err?.name !== "RenderingCancelledException") console.error(err);
            });
          }
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError(
            "Could not render PDF preview. If the file is password-protected, try Unlock PDF first."
          );
        }
      }
    }

    renderPage();
    return () => {
      isMounted = false;
      if (renderTaskRef.current) renderTaskRef.current.cancel();
    };
  }, [file, pageIndex]);

  // ── DRAW — Mouse ──
  function getCanvasPos(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = drawCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function startDraw(e: React.MouseEvent<HTMLCanvasElement>) {
    setIsDrawing(true);
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e: React.MouseEvent<HTMLCanvasElement>) {
    if (!isDrawing) return;
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getCanvasPos(e);
    ctx.lineWidth = drawLineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = drawColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function stopDraw() {
    setIsDrawing(false);
  }

  // ── DRAW — Touch ──
  function getTouchCanvasPos(e: React.TouchEvent<HTMLCanvasElement>) {
    const canvas = drawCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (touch.clientX - rect.left) * scaleX,
      y: (touch.clientY - rect.top) * scaleY,
    };
  }

  function startDrawTouch(e: React.TouchEvent<HTMLCanvasElement>) {
    e.preventDefault();
    setIsDrawing(true);
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getTouchCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function drawTouch(e: React.TouchEvent<HTMLCanvasElement>) {
    e.preventDefault();
    if (!isDrawing) return;
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pos = getTouchCanvasPos(e);
    ctx.lineWidth = drawLineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = drawColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function stopDrawTouch(e: React.TouchEvent<HTMLCanvasElement>) {
    e.preventDefault();
    setIsDrawing(false);
  }

  function clearDrawCanvas() {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function applyCreatedSignature() {
    let generatedDataUrl = "";

    if (activeTab === "draw") {
      const canvas = drawCanvasRef.current;
      if (canvas) generatedDataUrl = canvas.toDataURL("image/png");
    } else if (activeTab === "type") {
      if (!typedText.trim()) return;
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = 500;
      tempCanvas.height = 150;
      const ctx = tempCanvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, tempCanvas.width, tempCanvas.height);
        let fontName = "'Brush Script MT', cursive, sans-serif";
        if (selectedFontStyle === "font-script")
          fontName = "'Great Vibes', 'Dancing Script', cursive, sans-serif";
        else if (selectedFontStyle === "font-hand")
          fontName = "'Caveat', 'Pacifico', cursive, sans-serif";
        ctx.font = `italic 42px ${fontName}`;
        ctx.fillStyle = typedColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(typedText, 250, 75);
        generatedDataUrl = tempCanvas.toDataURL("image/png");
      }
    }

    if (generatedDataUrl) {
      const newSig: SignatureOverlay = {
        id: `sig-${Date.now()}`,
        dataUrl: generatedDataUrl,
        x: 35,
        y: 35,
        width: 30,
        height: 15,
        page: pageIndex,
      };
      setSignatures((prev) => [...prev, newSig]);
      setActiveSigId(newSig.id);
      setDownloadUrl(null);
      setIsModalOpen(false);
      clearDrawCanvas();
    }
  }

  async function handleImageUpload(selectedImg: File) {
    if (!selectedImg.type.startsWith("image/")) {
      setError("Please choose a valid PNG, JPG, or WebP signature image.");
      return;
    }
    try {
      const pngDataUrl = await imageFileToPngDataUrl(selectedImg);
      const newSig: SignatureOverlay = {
        id: `sig-${Date.now()}`,
        dataUrl: pngDataUrl,
        x: 35,
        y: 35,
        width: 30,
        height: 15,
        page: pageIndex,
      };
      setSignatures((prev) => [...prev, newSig]);
      setActiveSigId(newSig.id);
      setDownloadUrl(null);
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      setError("Could not process signature image. Please try another file.");
    }
  }

  // ── SIG DRAG — shared logic ──
  function startSigDrag(id: string, clientX: number, clientY: number) {
    setActiveSigId(id);
    if (!pdfContainerRef.current) return;
    const rect = pdfContainerRef.current.getBoundingClientRect();
    const sig = signatures.find((s) => s.id === id);
    if (!sig) return;
    setIsDraggingSig(true);
    setDragStart({
      x: clientX - rect.left - (sig.x * rect.width) / 100,
      y: clientY - rect.top - (sig.y * rect.height) / 100,
    });
  }

  function moveSigDrag(clientX: number, clientY: number) {
    if (!isDraggingSig || !activeSigId || !pdfContainerRef.current) return;
    const rect = pdfContainerRef.current.getBoundingClientRect();
    const sig = signatures.find((s) => s.id === activeSigId);
    if (!sig) return;
    let newX = ((clientX - rect.left - dragStart.x) / rect.width) * 100;
    let newY = ((clientY - rect.top - dragStart.y) / rect.height) * 100;
    newX = Math.max(0, Math.min(newX, 100 - sig.width));
    newY = Math.max(0, Math.min(newY, 100 - sig.height));
    setSignatures((prev) =>
      prev.map((s) => (s.id === activeSigId ? { ...s, x: newX, y: newY } : s))
    );
  }

  function handleMouseDownSig(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    startSigDrag(id, e.clientX, e.clientY);
  }

  function handleMouseMoveSig(e: React.MouseEvent) {
    moveSigDrag(e.clientX, e.clientY);
  }

  function handleMouseUpSig() {
    setIsDraggingSig(false);
  }

  function handleTouchDownSig(e: React.TouchEvent, id: string) {
    e.stopPropagation();
    e.preventDefault();
    const touch = e.touches[0];
    startSigDrag(id, touch.clientX, touch.clientY);
  }

  function handleTouchMoveSig(e: React.TouchEvent) {
    e.preventDefault();
    const touch = e.touches[0];
    moveSigDrag(touch.clientX, touch.clientY);
  }

  function handleTouchEndSig(e: React.TouchEvent) {
    e.preventDefault();
    setIsDraggingSig(false);
  }

  function removeSignature(id: string) {
    setSignatures((prev) => prev.filter((s) => s.id !== id));
    if (activeSigId === id) setActiveSigId(null);
    setDownloadUrl(null);
  }

  async function handleSignPdf() {
    if (!file || signatures.length === 0 || processing) {
      setError("Please add at least one signature or stamp to the document.");
      return;
    }
    setProcessing(true);
    setError("");
    if (downloadUrl && downloadUrl.startsWith("blob:")) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer, {
        ignoreEncryption: true,
      });
      const pages = pdfDoc.getPages();

      for (const sig of signatures) {
        const targetPage = pages[sig.page - 1];
        if (!targetPage) continue;
        const { width, height } = targetPage.getSize();
        const imageBytes = await fetch(sig.dataUrl).then((res) =>
          res.arrayBuffer()
        );
        const embeddedImg = await pdfDoc.embedPng(imageBytes);
        const pdfX = (sig.x / 100) * width;
        const pdfWidth = (sig.width / 100) * width;
        const pdfHeight = (sig.height / 100) * height;
        const pdfY = height - (sig.y / 100) * height - pdfHeight;
        targetPage.drawImage(embeddedImg, {
          x: pdfX,
          y: pdfY,
          width: pdfWidth,
          height: pdfHeight,
        });
      }

      const pdfBytes = await pdfDoc.save({ useObjectStreams: false });
      const pdfArrayBuffer = new Uint8Array(pdfBytes).buffer;
      const blob = new Blob([pdfArrayBuffer], { type: "application/pdf" });
      setDownloadUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      setError("An error occurred while embedding signatures into the PDF.");
    } finally {
      setProcessing(false);
    }
  }

  const activeSignature = signatures.find((s) => s.id === activeSigId);
  const signedFileName = file
    ? file.name.replace(/\.pdf$/i, "-signed.pdf")
    : "signed.pdf";

  return (
    <div className="space-y-6">
      {/* Accessible Dropzone */}
      {!file && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload PDF file to sign"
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
          className={`border-2 border-dashed rounded-2xl p-10 sm:p-14 text-center cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
            dragActive
              ? "border-teal-600 bg-teal-50/70 scale-[1.01]"
              : "border-neutral-300 hover:border-teal-500 bg-neutral-50/50 hover:bg-white"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
            <PenTool size={22} />
          </div>
          <p className="font-semibold text-neutral-900 text-base sm:text-lg mb-1">
            Drop your PDF file here or click to browse
          </p>
          <p className="text-sm text-neutral-600">
            Supports <strong>.PDF</strong> documents up to 100 MB
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
        </div>
      )}

      {error && !file && (
        <div
          role="alert"
          className="p-4 border border-red-200 bg-red-50 rounded-xl flex items-center gap-2.5 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Workspace Grid */}
      {file && (
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Sidebar */}
          <div className="order-1 lg:order-2 lg:col-span-1 border border-neutral-200 rounded-xl p-4 sm:p-6 space-y-5 bg-white shadow-sm w-full">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-neutral-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    {humanSize(file.size)} · {totalPages} page
                    {totalPages !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-medium text-neutral-600 hover:text-red-600 underline shrink-0 cursor-pointer"
              >
                Change file
              </button>
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full border-2 border-teal-600 text-teal-700 text-xs sm:text-sm font-semibold py-2.5 rounded-lg hover:bg-teal-50 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <PenTool size={15} />
                <span>Add Signature or Stamp</span>
              </button>
            </div>

            {activeSignature && (
              <div className="space-y-3 border-t border-neutral-100 pt-4">
                <label className="block text-xs font-semibold text-neutral-800">
                  Selected Signature Size (%)
                </label>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label
                      htmlFor="sig-width-input"
                      className="text-xs text-neutral-600 block"
                    >
                      Width (%)
                    </label>
                    <input
                      id="sig-width-input"
                      type="number"
                      min={8}
                      max={85}
                      value={Math.round(activeSignature.width)}
                      onChange={(e) =>
                        setSignatures((prev) =>
                          prev.map((s) =>
                            s.id === activeSigId
                              ? { ...s, width: Number(e.target.value) }
                              : s
                          )
                        )
                      }
                      className="w-full px-3 py-1.5 border border-neutral-300 rounded-md text-xs mt-1 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sig-height-input"
                      className="text-xs text-neutral-600 block"
                    >
                      Height (%)
                    </label>
                    <input
                      id="sig-height-input"
                      type="number"
                      min={4}
                      max={60}
                      value={Math.round(activeSignature.height)}
                      onChange={(e) =>
                        setSignatures((prev) =>
                          prev.map((s) =>
                            s.id === activeSigId
                              ? { ...s, height: Number(e.target.value) }
                              : s
                          )
                        )
                      }
                      className="w-full px-3 py-1.5 border border-neutral-300 rounded-md text-xs mt-1 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleSignPdf}
              disabled={processing || signatures.length === 0}
              className="w-full bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 transition disabled:opacity-50 cursor-pointer shadow-sm flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Signing Document...</span>
                </>
              ) : (
                <span>Apply & Burn Signatures</span>
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="p-3 border border-red-200 bg-red-50 rounded-lg flex items-start gap-2 text-xs text-red-700"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {downloadUrl && (
              <div className="border border-teal-200 rounded-xl p-4 bg-teal-50/60 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                  <CheckCircle2 size={15} className="text-teal-600 shrink-0" />
                  <span>PDF Signed Successfully!</span>
                </div>
                <a
                  href={downloadUrl}
                  download={signedFileName}
                  className="flex items-center justify-center gap-2 w-full bg-teal-600 text-white text-xs sm:text-sm font-semibold py-2.5 rounded-lg hover:bg-teal-700 transition shadow-sm"
                >
                  <Download size={15} />
                  <span>Download Signed PDF</span>
                </a>
              </div>
            )}
          </div>

          {/* PDF Canvas Preview */}
          <div className="order-2 lg:order-1 lg:col-span-2 bg-neutral-100/70 rounded-xl p-3 sm:p-6 flex flex-col items-center justify-center min-h-[400px] border border-neutral-200 relative select-none w-full overflow-hidden">
            <div
              ref={pdfContainerRef}
              onMouseMove={handleMouseMoveSig}
              onMouseUp={handleMouseUpSig}
              onMouseLeave={handleMouseUpSig}
              onTouchMove={(e) => {
                e.preventDefault();
                handleTouchMoveSig(e);
              }}
              onTouchEnd={handleTouchEndSig}
              style={{ touchAction: "none" }}
              className="relative border border-neutral-300 shadow-sm bg-white overflow-hidden w-full"
            >
              <canvas ref={pdfCanvasRef} className="block w-full h-auto" />

              {signatures
                .filter((s) => s.page === pageIndex)
                .map((sig) => {
                  const isActive = sig.id === activeSigId;
                  return (
                    <div
                      key={sig.id}
                      onMouseDown={(e) => handleMouseDownSig(e, sig.id)}
                      onTouchStart={(e) => handleTouchDownSig(e, sig.id)}
                      style={{
                        left: `${sig.x}%`,
                        top: `${sig.y}%`,
                        width: `${sig.width}%`,
                        height: `${sig.height}%`,
                        touchAction: "none",
                      }}
                      className={`absolute cursor-move flex items-center justify-center p-1 group ${
                        isActive
                          ? "border-2 border-teal-600 bg-teal-600/10 shadow-sm"
                          : "border border-dashed border-neutral-500 hover:border-teal-600"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sig.dataUrl}
                        alt="Placed signature"
                        className="w-full h-full object-contain pointer-events-none"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeSignature(sig.id);
                        }}
                        aria-label="Remove signature"
                        className="absolute -top-3 -right-3 bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow z-10 cursor-pointer hover:bg-red-700"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  );
                })}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-3 mt-4 bg-white px-4 py-2 rounded-lg border border-neutral-200 text-xs font-medium text-neutral-800 shadow-xs">
                <button
                  type="button"
                  disabled={pageIndex <= 1}
                  onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  <span>Prev</span>
                </button>
                <span>
                  Page {pageIndex} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={pageIndex >= totalPages}
                  onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
                  className="px-2.5 py-1 rounded bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Signature Creator Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signature-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-xl border border-neutral-200 w-full sm:max-w-xl p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2
                id="signature-modal-title"
                className="text-base sm:text-lg font-bold text-neutral-900"
              >
                Create Your Signature or Stamp
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
                className="text-neutral-500 hover:text-neutral-800 p-1 rounded-md cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              className="flex border-b border-neutral-200 text-xs sm:text-sm font-semibold overflow-x-auto"
            >
              {(
                [
                  { id: "draw", label: "Draw", Icon: PenTool },
                  { id: "type", label: "Type", Icon: Type },
                  { id: "upload", label: "Upload", Icon: ImageIcon },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`pb-2.5 px-4 border-b-2 transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    activeTab === id
                      ? "border-teal-600 text-teal-700 font-bold"
                      : "border-transparent text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Draw Tab */}
            {activeTab === "draw" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-neutral-700 mr-1">
                      Ink Color:
                    </span>
                    {colorPresets.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        aria-label={`Ink color ${c.name}`}
                        onClick={() => setDrawColor(c.hex)}
                        style={{ backgroundColor: c.hex }}
                        className={`w-6 h-6 rounded-full border border-neutral-300 transition cursor-pointer ${
                          drawColor === c.hex
                            ? "ring-2 ring-teal-600 ring-offset-1 scale-110"
                            : ""
                        }`}
                      />
                    ))}
                    <input
                      type="color"
                      aria-label="Custom signature ink color"
                      value={drawColor}
                      onChange={(e) => setDrawColor(e.target.value)}
                      className="w-7 h-7 rounded cursor-pointer border-none bg-transparent"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="stroke-width-range"
                      className="font-semibold text-neutral-700"
                    >
                      Thickness:
                    </label>
                    <input
                      id="stroke-width-range"
                      type="range"
                      min="1"
                      max="8"
                      value={drawLineWidth}
                      onChange={(e) => setDrawLineWidth(Number(e.target.value))}
                      className="w-20 accent-teal-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="border border-neutral-300 rounded-lg bg-neutral-50 flex items-center justify-center overflow-hidden">
                  <canvas
                    ref={drawCanvasRef}
                    width={500}
                    height={160}
                    onMouseDown={startDraw}
                    onMouseMove={draw}
                    onMouseUp={stopDraw}
                    onMouseLeave={stopDraw}
                    onTouchStart={startDrawTouch}
                    onTouchMove={drawTouch}
                    onTouchEnd={stopDrawTouch}
                    style={{ touchAction: "none" }}
                    className="cursor-crosshair bg-white rounded-lg shadow-inner w-full"
                  />
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-600">
                    Draw your signature inside the pad above
                  </span>
                  <button
                    type="button"
                    onClick={clearDrawCanvas}
                    className="text-red-600 hover:underline font-semibold cursor-pointer"
                  >
                    Clear Pad
                  </button>
                </div>
              </div>
            )}

            {/* Type Tab */}
            {activeTab === "type" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="typed-sig-input"
                      className="block text-xs font-semibold text-neutral-800 mb-1"
                    >
                      Full Name / Initials:
                    </label>
                    <input
                      id="typed-sig-input"
                      type="text"
                      placeholder="e.g. Ather Usman"
                      value={typedText}
                      onChange={(e) => setTypedText(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md text-sm text-neutral-900 focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-neutral-800 mb-1">
                      Text Color:
                    </span>
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      {colorPresets.map((c) => (
                        <button
                          key={c.hex}
                          type="button"
                          aria-label={`Typed signature color ${c.name}`}
                          onClick={() => setTypedColor(c.hex)}
                          style={{ backgroundColor: c.hex }}
                          className={`w-6 h-6 rounded-full border border-neutral-300 transition cursor-pointer ${
                            typedColor === c.hex
                              ? "ring-2 ring-teal-600 ring-offset-1 scale-110"
                              : ""
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-neutral-800 mb-1">
                    Typography Style:
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { key: "font-brush", label: "Classic Cursive" },
                      { key: "font-script", label: "Elegant Script" },
                      { key: "font-hand", label: "Handwriting" },
                    ].map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setSelectedFontStyle(f.key)}
                        className={`p-2 border rounded-md text-center italic cursor-pointer ${
                          selectedFontStyle === f.key
                            ? "border-teal-600 bg-teal-50/60 font-bold text-neutral-900"
                            : "border-neutral-200 text-neutral-700"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 border border-neutral-200 rounded-lg bg-neutral-50 text-center flex items-center justify-center min-h-[90px]">
                  <span
                    style={{ color: typedColor }}
                    className="text-3xl italic font-serif"
                  >
                    {typedText || "Signature Preview"}
                  </span>
                </div>
              </div>
            )}

            {/* Upload Tab */}
            {activeTab === "upload" && (
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload signature or company stamp image"
                onClick={() => signatureInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    signatureInputRef.current?.click();
                  }
                }}
                className="border-2 border-dashed border-neutral-300 rounded-xl p-8 text-center cursor-pointer hover:border-teal-500 transition bg-neutral-50/50"
              >
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-2">
                  <Upload size={18} />
                </div>
                <p className="text-sm font-semibold text-neutral-800 mb-1">
                  Upload Signature or Company Stamp
                </p>
                <p className="text-xs text-neutral-600">
                  Supports PNG (Transparent), JPG, or WebP
                </p>
                <input
                  ref={signatureInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] && handleImageUpload(e.target.files[0])
                  }
                />
              </div>
            )}

            {activeTab !== "upload" && (
              <div className="flex justify-end gap-3 border-t border-neutral-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 text-xs font-semibold rounded-lg text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={applyCreatedSignature}
                  className="px-4 py-2 bg-teal-600 text-white text-xs font-semibold rounded-lg hover:bg-teal-700 transition cursor-pointer"
                >
                  Add to Document
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}