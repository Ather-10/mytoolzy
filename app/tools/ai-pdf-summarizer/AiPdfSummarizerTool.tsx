"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, FileText, Copy, Check, Sparkles } from "lucide-react";
import PdfDropzone from "../../components/PdfDropzone";
import AiNotice from "../../components/AiNotice";
import { usePdfText } from "../../lib/usePdfText";
import { capPages } from "../../lib/pdfText";
import { callAi } from "../../lib/aiClient";
import { AI_LIMITS, type SummaryStyle } from "../../lib/aiConfig";

const STYLES: { id: SummaryStyle; label: string }[] = [
  { id: "bullets", label: "Bullet points and key takeaways" },
  { id: "executive", label: "Executive summary" },
  { id: "detailed", label: "Detailed breakdown by section" },
];

export default function AiPdfSummarizerTool() {
  const doc = usePdfText();
  const [style, setStyle] = useState<SummaryStyle>("bullets");
  const [summary, setSummary] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const runIdRef = useRef(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const capped = useMemo(
    () => capPages(doc.pages, AI_LIMITS.summarizeMaxChars),
    [doc.pages]
  );

  async function handleFile(file: File) {
    runIdRef.current += 1;
    setSummary("");
    setError("");
    setNotice("");
    await doc.load(file);
  }

  function removeFile() {
    runIdRef.current += 1;
    doc.clear();
    setSummary("");
    setError("");
    setNotice("");
  }

  async function summarize() {
    if (!doc.pages.length || processing) return;
    const runId = ++runIdRef.current;
    setProcessing(true);
    setError("");
    setSummary("");
    setNotice(capped.note ?? "");
    try {
      const generated = await callAi({
        task: "summarize",
        text: capped.text,
        style,
      });
      if (runId !== runIdRef.current) return;
      setSummary(generated);
    } catch (err: unknown) {
      if (runId !== runIdRef.current) return;
      setError(
        err instanceof Error ? err.message : "Could not generate summary."
      );
    } finally {
      if (runId === runIdRef.current) {
        setProcessing(false);
      }
    }
  }

  async function copySummary() {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="space-y-6">
      <AiNotice />

      {!doc.file ? (
        <>
          <PdfDropzone onFile={handleFile} loading={doc.loading} />
          {doc.error && (
            <p role="alert" className="text-sm text-red-600 font-medium">
              {doc.error}
            </p>
          )}
        </>
      ) : (
        <div className="border border-neutral-200 rounded-xl p-5 sm:p-6 bg-white shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-neutral-900 truncate">
                {doc.file.name}
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">
                {doc.pages.length} page{doc.pages.length !== 1 ? "s" : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="text-xs sm:text-sm text-neutral-600 hover:text-neutral-900 underline shrink-0 cursor-pointer"
            >
              Change file
            </button>
          </div>

          {capped.note && (
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
              This PDF is longer than the limit. {capped.note}
            </p>
          )}

          <label
            htmlFor="ai-summarizer-style-select"
            className="block text-sm font-semibold text-neutral-900 mb-2"
          >
            Summary style
          </label>
          <select
            id="ai-summarizer-style-select"
            value={style}
            onChange={(e) => setStyle(e.target.value as SummaryStyle)}
            disabled={processing}
            className="w-full border border-neutral-300 rounded-lg p-3 text-sm mb-5 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
          >
            {STYLES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={summarize}
            disabled={processing}
            className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 disabled:opacity-60 cursor-pointer transition shadow-sm"
          >
            {processing ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Sparkles size={18} />
            )}
            {processing ? "Summarizing..." : "Generate summary"}
          </button>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600 font-medium">
              {error}
            </p>
          )}

          {summary && (
            <div className="mt-6 border border-neutral-200 rounded-xl bg-neutral-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-white">
                <h2 className="text-sm font-semibold text-neutral-900">
                  Summary
                </h2>
                <button
                  type="button"
                  onClick={copySummary}
                  className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline cursor-pointer"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {notice && (
                <p className="px-4 pt-3 text-xs text-amber-800">{notice}</p>
              )}
              <div className="p-4 text-sm text-neutral-800 whitespace-pre-wrap leading-relaxed">
                {summary}
              </div>
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-neutral-600 max-w-2xl leading-relaxed">
        The text is read from your PDF inside your browser. Only that text is
        then sent to Google's Gemini AI to write the summary. The PDF file
        itself is not uploaded. Scanned PDFs without selectable text cannot be
        read.
      </p>
    </div>
  );
}