import { Metadata } from "next";
import Link from "next/link";
import AiPdfSummarizerTool from "./AiPdfSummarizerTool";

export const metadata: Metadata = {
  title: "AI PDF Summarizer Online Free | Summarize PDF Key Points Fast",
  description:
    "Summarize PDF text in seconds with bullet points, an executive summary, or a detailed breakdown by section. Text is read in your browser with zero PDF uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/ai-pdf-summarizer",
  },
  openGraph: {
    title: "AI PDF Summarizer Online Free - Summarize PDF Key Points",
    description:
      "Read PDF text locally in your browser and generate bullet points, an executive summary, or a detailed section breakdown.",
    url: "https://www.mytoolzy.online/tools/ai-pdf-summarizer",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/ai-pdf-summarizer.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online AI PDF Summarizer Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI PDF Summarizer Online Free | MyToolzy",
    description:
      "Get bullet points, executive summaries, or detailed section breakdowns from selectable PDF text.",
    images: ["https://www.mytoolzy.online/og/ai-pdf-summarizer.jpg"],
  },
};

export default function AiPdfSummarizerPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online AI PDF Summarizer - MyToolzy",
    url: "https://www.mytoolzy.online/tools/ai-pdf-summarizer",
    description:
      "Extract selectable text from PDF documents in your browser and summarize with bullet points, an executive summary, or a detailed breakdown by section.",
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
        name: "AI PDF Summarizer",
        item: "https://www.mytoolzy.online/tools/ai-pdf-summarizer",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I summarize a PDF online for free with AI PDF Summarizer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy AI PDF Summarizer, select your preferred summary style, click Generate summary, and copy the result with one click.",
        },
      },
      {
        "@type": "Question",
        name: "What summary styles are available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can choose Bullet points and key takeaways, Executive summary, or Detailed breakdown by section.",
        },
      },
      {
        "@type": "Question",
        name: "Is the PDF file itself uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Text is read from your PDF inside your browser, and only that extracted text is sent to Google's Gemini AI to write the summary—the PDF file itself is not uploaded.",
        },
      },
      {
        "@type": "Question",
        name: "Does AI PDF Summarizer work on scanned PDFs without selectable text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Scanned PDFs without selectable text cannot be read directly by the text extractor. You would need OCR first to extract text.",
        },
      },
      {
        "@type": "Question",
        name: "How do I know if a long PDF exceeds the summarization limit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The limit notice is computed as soon as your PDF loads so you know in advance before pressing Generate summary, and is also shown with the summary if applicable.",
        },
      },
      {
        "@type": "Question",
        name: "Can I translate the summarized or full PDF text into another language?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use AI PDF Translator to translate PDF text into Urdu, Hindi, Arabic, English, and other supported languages.",
        },
      },
      {
        "@type": "Question",
        name: "Can I format PDF text as Markdown or extract raw text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use AI PDF to Markdown to format headings and lists into Markdown, or PDF to Text to pull plain text from the document.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is password-protected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unlock password-protected PDFs first with our Unlock PDF tool before reading their text.",
        },
      },
      {
        "@type": "Question",
        name: "Is AI PDF Summarizer free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. MyToolzy AI PDF Summarizer is free to use online.",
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
              AI PDF Summarizer
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            AI PDF Summarizer Online Free — Get Key Points in Seconds
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Get the key points of a PDF in seconds. Choose{" "}
            <strong>bullet points</strong>, an{" "}
            <strong>executive summary</strong> or a{" "}
            <strong>detailed breakdown</strong>—text is read inside your browser
            while the PDF file itself is not uploaded.
          </p>

          {/* Interactive Client Tool */}
          <AiPdfSummarizerTool />

          {/* Client-Side & AI Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>Browser Text Extraction + Gemini AI:</strong> Text is read
              from your PDF inside your browser and sent to Google's Gemini
              AI to write the summary—the PDF file itself is not uploaded.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is AI PDF Summarizer and How Does It Save Reading Time?
              </h2>
              <p>
                Reports, academic papers, policy briefs, and multi-page study
                guides often pack dense details across dozens of pages when you
                only need the core takeaways or an overview before diving deeper.
                Reading every page line by line on a tight schedule slows down
                decision-making and review.
              </p>
              <p className="mt-3">
                <strong>AI PDF Summarizer</strong> reads selectable text from your
                PDF inside your browser and uses Google's Gemini AI to
                generate a summary in the format you select. The PDF file
                itself is not uploaded, and any length cap notice is calculated
                upfront as soon as your document loads.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Three Tailored Summary Styles
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Switch between <em>Bullet points and key takeaways</em>,{" "}
                  <em>Executive summary</em>, or{" "}
                  <em>Detailed breakdown by section</em> depending on how much
                  context you need.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Advance Length Check & Instant Copy
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  See upfront if a PDF exceeds the summarization limit, then
                  review your summary and copy it cleanly in one click.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Summarize a PDF in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Drop or Choose Your PDF:</strong> Select a
                  selectable-text PDF in the upload box above.
                </li>
                <li>
                  <strong>Pick a Summary Style:</strong> Choose{" "}
                  <em>Bullet points and key takeaways</em>,{" "}
                  <em>Executive summary</em>, or{" "}
                  <em>Detailed breakdown by section</em>.
                </li>
                <li>
                  <strong>Generate Summary:</strong> Click{" "}
                  <strong>Generate summary</strong> while text is extracted in
                  your browser and summarized by Gemini AI.
                </li>
                <li>
                  <strong>Copy & Follow Up:</strong> Click{" "}
                  <strong>Copy</strong> to paste takeaways into your notes, or
                  continue with{" "}
                  <Link
                    href="/tools/ai-pdf-translator"
                    className="text-teal-600 underline font-medium"
                  >
                    AI PDF Translator
                  </Link>{" "}
                  if you need translation into another language.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Scanned PDFs, Length Limits & Companion Tools
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Scanned PDFs Without Selectable Text
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Scanned PDFs without selectable text cannot be read directly
                    by the text extractor. You would need OCR first via{" "}
                    <Link
                      href="/tools/ocr-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      OCR PDF
                    </Link>{" "}
                    or inspect plain text with{" "}
                    <Link
                      href="/tools/pdf-to-text"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Text
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Formatting Into Markdown or Unlocking Protected Files
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Want structured headings and lists instead of a summary? Try{" "}
                    <Link
                      href="/tools/ai-pdf-to-markdown"
                      className="text-teal-600 underline font-medium"
                    >
                      AI PDF to Markdown
                    </Link>
                    . If your PDF is password-locked, unlock it first using{" "}
                    <Link
                      href="/tools/unlock-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Unlock PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Reviewing Key Points Carefully
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Summaries help you spot main ideas quickly, so always verify
                    critical numbers, quotes, and decisions against the source
                    document.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Tips for Getting the Most Useful PDF Summary
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Match the Style to Your Task:</strong> Use bullet
                  points for rapid scan notes, an executive summary for
                  high-level overviews, or a detailed breakdown for section-by-section
                  study.
                </li>
                <li>
                  <strong>Check Any Length Notice Upfront:</strong> Because the
                  limit note is worked out before the button is pressed, you
                  know immediately if a long PDF is capped.
                </li>
                <li>
                  <strong>Keep Raw PDFs Local:</strong> Only extracted text is
                  sent to generate the summary—the PDF file itself is not
                  uploaded.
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
                    How do I summarize a PDF online for free with AI PDF
                    Summarizer?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy AI PDF Summarizer, select
                    your preferred summary style, click Generate summary, and
                    copy the result with one click.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What summary styles are available?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can choose Bullet points and key takeaways, Executive
                    summary, or Detailed breakdown by section.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is the PDF file itself uploaded to a server?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Text is read from your PDF inside your browser, and only
                    that extracted text is sent to Google's Gemini AI to
                    write the summary—the PDF file itself is not uploaded.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does AI PDF Summarizer work on scanned PDFs without
                    selectable text?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Scanned PDFs without selectable text cannot be read
                    directly by the text extractor. You would need OCR first to
                    extract text.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I know if a long PDF exceeds the summarization limit?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    The limit notice is computed as soon as your PDF loads so
                    you know in advance before pressing Generate summary, and is
                    also shown with the summary if applicable.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I translate the summarized or full PDF text into another
                    language?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use AI PDF Translator to translate PDF text into Urdu,
                    Hindi, Arabic, English, and other supported languages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I format PDF text as Markdown or extract raw text?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use AI PDF to Markdown to format headings and lists into
                    Markdown, or PDF to Text to pull plain text from the
                    document.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is password-protected?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Unlock password-protected PDFs first with our Unlock PDF tool
                    before reading their text.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is AI PDF Summarizer free to use?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. MyToolzy AI PDF Summarizer is free to use online.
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
                  href="/tools/ai-pdf-translator"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF Translator
                </Link>
                <Link
                  href="/tools/ai-pdf-to-markdown"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF to Markdown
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
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}