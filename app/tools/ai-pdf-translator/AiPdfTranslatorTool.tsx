"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, FileText, Copy, Check, Languages } from "lucide-react";
import PdfDropzone from "../../components/PdfDropzone";
import AiNotice from "../../components/AiNotice";
import { usePdfText } from "../../lib/usePdfText";
import { capPages, splitIntoParts } from "../../lib/pdfText";
import { callAi } from "../../lib/aiClient";
import { AI_LIMITS, LANGUAGES, type Language } from "../../lib/aiConfig";

const RTL_LANGUAGES: Language[] = ["Urdu", "Arabic"];

export default function AiPdfTranslatorTool() {
  const doc = usePdfText();
  const [language, setLanguage] = useState<Language>("Urdu");
  const [resultLanguage, setResultLanguage] = useState<Language>("Urdu");
  const [output, setOutput] = useState("");
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [copied, setCopied] = useState(false);

  const cancelRef = useRef(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const capped = useMemo(
    () => capPages(doc.pages, AI_LIMITS.partsMaxChars),
    [doc.pages]
  );

  async function handleFile(file: File) {
    cancelRef.current = true;
    setOutput("");
    setError("");
    setNotice("");
    await doc.load(file);
  }

  function removeFile() {
    cancelRef.current = true;
    doc.clear();
    setOutput("");
    setError("");
    setNotice("");
  }

  async function translate() {
    if (!doc.pages.length || processing) return;

    const parts = splitIntoParts(capped.text, AI_LIMITS.partChars);
    cancelRef.current = false;
    setProcessing(true);
    setError("");
    setOutput("");
    setNotice(capped.note ?? "");
    setResultLanguage(language);
    setProgress({ done: 0, total: parts.length });

    const results: string[] = [];
    try {
      for (let i = 0; i < parts.length; i++) {
        if (cancelRef.current) return;
        setProgress({ done: i, total: parts.length });
        const translated = await callAi({
          task: "translate",
          text: parts[i],
          language,
          part: i + 1,
          totalParts: parts.length,
        });
        if (cancelRef.current) return;
        results.push(translated);
        setOutput(results.join("\n\n"));
      }
    } catch (err: unknown) {
      if (cancelRef.current) return;
      const message =
        err instanceof Error ? err.message : "Translation failed.";
      setError(
        results.length > 0
          ? `${message} The translation stopped at part ${results.length + 1} of ${parts.length}. The text above is what was finished.`
          : message
      );
    } finally {
      if (!cancelRef.current) {
        setProcessing(false);
      }
    }
  }

  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error(err);
    }
  }

  const isRtl = RTL_LANGUAGES.includes(resultLanguage);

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
            htmlFor="ai-translator-language-select"
            className="block text-sm font-semibold text-neutral-900 mb-2"
          >
            Translate into
          </label>
          <select
            id="ai-translator-language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            disabled={processing}
            className="w-full border border-neutral-300 rounded-lg p-3 text-sm mb-5 bg-white text-neutral-900 focus:outline-none focus:border-teal-600"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={translate}
            disabled={processing}
            className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-teal-700 disabled:opacity-60 cursor-pointer transition shadow-sm"
          >
            {processing ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Languages size={18} />
            )}
            {processing
              ? `Translating part ${progress.done + 1} of ${progress.total}...`
              : `Translate to ${language}`}
          </button>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600 font-medium">
              {error}
            </p>
          )}

          {output && (
            <div className="mt-6 border border-neutral-200 rounded-xl bg-neutral-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-white">
                <h2 className="text-sm font-semibold text-neutral-900">
                  Translation ({resultLanguage})
                </h2>
                <button
                  type="button"
                  onClick={copyOutput}
                  className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline cursor-pointer"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {notice && (
                <p className="px-4 pt-3 text-xs text-amber-800">{notice}</p>
              )}
              <div
                dir={isRtl ? "rtl" : "ltr"}
                className={`p-4 whitespace-pre-wrap leading-relaxed text-neutral-800 ${
                  isRtl ? "text-base" : "text-sm"
                }`}
              >
                {output}
              </div>
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-neutral-600 max-w-2xl leading-relaxed">
        The text is read from your PDF inside your browser. Only that text is
        then sent to Google's Gemini AI to translate it. The PDF file
        itself is not uploaded. AI translation can contain mistakes, so check
        anything important. Scanned PDFs without selectable text cannot be read.
      </p>
    </div>
  );
}