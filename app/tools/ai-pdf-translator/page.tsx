import { Metadata } from "next";
import Link from "next/link";
import AiPdfTranslatorTool from "./AiPdfTranslatorTool";

export const metadata: Metadata = {
  title:
    "AI PDF Translator Online Free | Translate PDF Text to Urdu, Hindi, Arabic & English",
  description:
    "Translate text from a PDF into Urdu, Hindi, Arabic, English, and more online for free. Text is read in your browser—works best on PDFs up to ~10 pages.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/ai-pdf-translator",
  },
  openGraph: {
    title: "AI PDF Translator Online Free - Translate PDF Text in Your Browser",
    description:
      "Read PDF text locally in your browser and translate into Urdu, Hindi, Arabic, English, and more with RTL support for Urdu and Arabic.",
    url: "https://www.mytoolzy.online/tools/ai-pdf-translator",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/ai-pdf-translator.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online AI PDF Translator Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI PDF Translator Online Free | MyToolzy",
    description:
      "Translate selectable PDF text into Urdu, Hindi, Arabic, English, and more with chunked progress and copy support.",
    images: ["https://www.mytoolzy.online/og/ai-pdf-translator.jpg"],
  },
};

export default function AiPdfTranslatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online AI PDF Translator - MyToolzy",
    url: "https://www.mytoolzy.online/tools/ai-pdf-translator",
    description:
      "Extract selectable text from PDF documents in your browser and translate into supported languages including Urdu, Hindi, Arabic, and English.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.mytoolzy.online",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: "https://www.mytoolzy.online/tools",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "AI PDF Translator",
        item: "https://www.mytoolzy.online/tools/ai-pdf-translator",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I translate a PDF online for free with AI PDF Translator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy AI PDF Translator, pick your target language (such as Urdu, Hindi, Arabic, or English), click Translate, watch part-by-part progress, and copy the translated text.",
        },
      },
      {
        "@type": "Question",
        name: "Is the PDF file itself uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Text is read from your PDF inside your browser, and only that extracted text is sent to Google's Gemini AI for translation—the PDF file itself is not uploaded.",
        },
      },
      {
        "@type": "Question",
        name: "Which PDF lengths work best with AI PDF Translator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It works best on documents of up to about 10 pages. Very long PDFs may be capped or split into parts, and if a notice appears, part of the document may be capped or processed in chunks.",
        },
      },
      {
        "@type": "Question",
        name: "Does AI PDF Translator work on scanned PDFs without selectable text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Scanned PDFs without selectable text cannot be read directly by the text extractor. You would need OCR first to obtain selectable text.",
        },
      },
      {
        "@type": "Question",
        name: "How are right-to-left languages like Urdu and Arabic displayed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Translations into Urdu and Arabic automatically render with right-to-left (RTL) text direction so scripts read naturally.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if an error occurs halfway through a multi-part translation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Any parts already completed stay visible in the translation output box, while an error message notes which part stopped and lets you review what was finished.",
        },
      },
      {
        "@type": "Question",
        name: "Can I rely on AI translation without reviewing important text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. AI translation can contain mistakes, nuances, or formatting shifts, so always review anything important, legal, technical, or official.",
        },
      },
      {
        "@type": "Question",
        name: "How can I summarize a PDF instead of translating the full text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open AI PDF Summarizer to generate a concise summary of selectable PDF text rather than translating line by line.",
        },
      },
      {
        "@type": "Question",
        name: "Can I export plain text from a PDF or unlock a password-protected PDF first?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use PDF to Text to extract raw text from a PDF, or Unlock PDF first if a document is password-locked before reading its text.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="bg-white text-neutral-900 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-10">
          {/* Visible Breadcrumb */}
          <nav
            className="text-sm text-neutral-600 mb-4 flex items-center gap-2"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-teal-600 transition">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-teal-600 transition">
              Tools
            </Link>
            <span>/</span>
            <span className="text-neutral-900 font-medium">
              AI PDF Translator
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            AI PDF Translator Online Free — Translate PDF Text Into Multiple
            Languages
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Translate the text of a PDF into{" "}
            <strong>Urdu, Hindi, Arabic, English</strong> and more. Works best
            on documents of up to about <strong>10 pages</strong>—text is read
            in your browser while the PDF file itself is not uploaded.
          </p>

          {/* Interactive Client Tool */}
          <AiPdfTranslatorTool />

          {/* Client-Side & AI Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>Browser Text Extraction + Gemini AI:</strong> Text is read
              from your PDF in your browser and sent to Google's Gemini AI
              to translate—the PDF file itself is not uploaded.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is AI PDF Translator and How Does It Work?
              </h2>
              <p>
                Reading articles, guides, research notes, or correspondence in an
                unfamiliar language often slows down study and research—especially
                when content is locked inside a multi-page PDF rather than a web
                page with built-in browser translation.
              </p>
              <p className="mt-3">
                <strong>AI PDF Translator</strong> reads selectable text from your
                PDF inside your browser, splits longer text into manageable
                parts when needed, and translates it via Google's Gemini AI
                into your chosen target language. The PDF file itself is not
                uploaded, and languages like <strong>Urdu</strong> and{" "}
                <strong>Arabic</strong> automatically render with{" "}
                <code>RTL</code> text direction for comfortable reading.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Multi-Language + Automatic RTL Support
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Translate into Urdu, Hindi, Arabic, English, and more, with
                  right-to-left (<code>RTL</code>) layout applied automatically
                  for Urdu and Arabic outputs.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Chunked Progress & One-Click Copy
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Track progress part by part as sections translate, keep
                  completed parts visible if an interruption occurs, and copy the
                  full translation in one click.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Translate a PDF in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your PDF:</strong> Drop or choose a selectable-text
                  PDF in the upload box above (works best on documents up to
                  about 10 pages).
                </li>
                <li>
                  <strong>Choose Target Language:</strong> Pick your desired
                  language—such as <em>Urdu</em>, <em>Hindi</em>,{" "}
                  <em>Arabic</em>, or <em>English</em>—from the selector.
                </li>
                <li>
                  <strong>Run Translation:</strong> Click{" "}
                  <strong>Translate</strong> and watch progress part by part as
                  chunks finish.
                </li>
                <li>
                  <strong>Review & Copy Output:</strong> Read the result in
                  the output box and click <strong>Copy</strong> to paste it into
                  your notes or document. If you want a short overview instead of
                  full translation, try{" "}
                  <Link
                    href="/tools/ai-pdf-summarizer"
                    className="text-teal-600 underline font-medium"
                  >
                    AI PDF Summarizer
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Important Limitations & Companion PDF Tools
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Scanned PDFs Without Selectable Text
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Scanned PDFs without selectable text cannot be read directly
                    by the text extractor. You would need OCR first—see{" "}
                    <Link
                      href="/tools/ocr-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      OCR PDF
                    </Link>{" "}
                    or extract text with{" "}
                    <Link
                      href="/tools/pdf-to-text"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Text
                    </Link>{" "}
                    where text layers exist.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Document Length & Chunking Behavior
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Translation works best on documents of up to about 10 pages.
                    Longer documents may be capped or split into multiple parts,
                    and a notice will appear whenever text is capped.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Always Verify Important Translations & Locked Files
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    AI translation can contain mistakes, so double-check
                    anything important before relying on it. If a PDF is
                    password-protected, unlock it first via{" "}
                    <Link
                      href="/tools/unlock-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Unlock PDF
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Best Practices for Accurate & Smooth PDF Translation
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Start With Clean Selectable Text:</strong> Copy-pasteable
                  PDFs extract cleanly and translate much more reliably than
                  image-only scans.
                </li>
                <li>
                  <strong>Break Very Large Files Into Smaller Sections:</strong>{" "}
                  Keeping inputs focused around ~10 pages or fewer helps avoid
                  length caps or long multi-part runs.
                </li>
                <li>
                  <strong>Human-Check Critical Terms:</strong> Always verify
                  names, numbers, technical terms, and legal or academic details
                  after translating.
                </li>
              </ul>
            </section>

            {/* Visible FAQs Matching FAQPage Schema */}
            <section className="pt-6 border-t border-neutral-200">
              <h2 className="text-xl font-bold text-neutral-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I translate a PDF online for free with AI PDF
                    Translator?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy AI PDF Translator, pick
                    your target language (such as Urdu, Hindi, Arabic, or
                    English), click Translate, watch part-by-part progress, and
                    copy the translated text.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is the PDF file itself uploaded to a server?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Text is read from your PDF inside your browser, and only
                    that extracted text is sent to Google's Gemini AI for
                    translation—the PDF file itself is not uploaded.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which PDF lengths work best with AI PDF Translator?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    It works best on documents of up to about 10 pages. Very
                    long PDFs may be capped or split into parts, and if a notice
                    appears, part of the document may be capped or processed in
                    chunks.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does AI PDF Translator work on scanned PDFs without selectable
                    text?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Scanned PDFs without selectable text cannot be read
                    directly by the text extractor. You would need OCR first to
                    obtain selectable text.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How are right-to-left languages like Urdu and Arabic
                    displayed?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Translations into Urdu and Arabic automatically render with
                    right-to-left (RTL) text direction so scripts read
                    naturally.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What happens if an error occurs halfway through a multi-part
                    translation?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Any parts already completed stay visible in the translation
                    output box, while an error message notes which part stopped
                    and lets you review what was finished.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I rely on AI translation without reviewing important text?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. AI translation can contain mistakes, nuances, or
                    formatting shifts, so always review anything important,
                    legal, technical, or official.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I summarize a PDF instead of translating the full
                    text?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Open AI PDF Summarizer to generate a concise summary of
                    selectable PDF text rather than translating line by line.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I export plain text from a PDF or unlock a
                    password-protected PDF first?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use PDF to Text to extract raw text from a PDF, or
                    Unlock PDF first if a document is password-locked before
                    reading its text.
                  </p>
                </div>
              </div>
            </section>

            {/* Trust Footer Links */}
            <div className="pt-6 border-t border-neutral-200 flex flex-wrap gap-4 text-sm text-neutral-600">
              <Link href="/about" className="hover:text-teal-600 transition">
                About MyToolzy
              </Link>
              <span>·</span>
              <Link href="/privacy" className="hover:text-teal-600 transition">
                Privacy Policy
              </Link>
              <span>·</span>
              <Link href="/contact" className="hover:text-teal-600 transition">
                Contact Support
              </Link>
            </div>

            {/* Related Tools Grid */}
            <section className="pt-8 border-t border-neutral-200">
              <h2 className="text-lg font-bold mb-4 text-neutral-900">
                Explore Related PDF & AI Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <Link
                  href="/tools/ai-pdf-summarizer"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF Summarizer
                </Link>
                <Link
                  href="/tools/pdf-to-text"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Text
                </Link>
                <Link
                  href="/tools/ocr-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  OCR PDF
                </Link>
                <Link
                  href="/tools/unlock-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Unlock PDF
                </Link>
                <Link
                  href="/tools/extract-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Extract PDF Pages
                </Link>
                <Link
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
                </Link>
                <Link
                  href="/tools/pdf-merge"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF Merge
                </Link>
                <Link
                  href="/tools/organize-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Organize PDF
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}