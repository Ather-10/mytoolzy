import { Metadata } from "next";
import Link from "next/link";
import AiPdfToMarkdownTool from "./AiPdfToMarkdownTool";

export const metadata: Metadata = {
  title: "AI PDF to Markdown Online Free | Convert PDF Text to .MD",
  description:
    "Turn PDF text into clean Markdown with headings and lists online for free. Text is read in your browser—works best on PDFs up to ~10 pages.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/ai-pdf-to-markdown",
  },
  openGraph: {
    title: "AI PDF to Markdown Online Free - Convert PDF Text to Markdown",
    description:
      "Read PDF text locally in your browser and format it into clean Markdown with headings and lists, with one-click copy and .md download.",
    url: "https://www.mytoolzy.online/tools/ai-pdf-to-markdown",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/ai-pdf-to-markdown.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online AI PDF to Markdown Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI PDF to Markdown Online Free | MyToolzy",
    description:
      "Convert selectable PDF text into Markdown with copy and .md file download.",
    images: ["https://www.mytoolzy.online/og/ai-pdf-to-markdown.jpg"],
  },
};

export default function AiPdfToMarkdownPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online AI PDF to Markdown - MyToolzy",
    url: "https://www.mytoolzy.online/tools/ai-pdf-to-markdown",
    description:
      "Extract selectable text from PDF documents in your browser and format into Markdown with headings and lists, copy, and .md download.",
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
        name: "AI PDF to Markdown",
        item: "https://www.mytoolzy.online/tools/ai-pdf-to-markdown",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert a PDF to Markdown online for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy AI PDF to Markdown, click Convert to Markdown, watch part-by-part progress, and copy the result or download the .md file.",
        },
      },
      {
        "@type": "Question",
        name: "Is the PDF file itself uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Text is read from your PDF inside your browser, and only that extracted text is sent to Google's Gemini AI to format it—the PDF file itself is not uploaded.",
        },
      },
      {
        "@type": "Question",
        name: "Are tables and visual layouts preserved identically in Markdown?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Tables and layout are not preserved exactly, so always check and review the generated Markdown result.",
        },
      },
      {
        "@type": "Question",
        name: "Does AI PDF to Markdown work on scanned PDFs without selectable text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Scanned PDFs without selectable text cannot be read directly by the text extractor. You would need OCR first to extract text.",
        },
      },
      {
        "@type": "Question",
        name: "Which PDF lengths work best with AI PDF to Markdown?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It works best on documents of up to about 10 pages. Very long PDFs may be capped or split into multiple parts, and a notice appears when text is capped.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if an error happens halfway through conversion?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Any parts already converted remain visible in the Markdown box, while an error message indicates which part stopped so you can inspect what was completed.",
        },
      },
      {
        "@type": "Question",
        name: "Can I download the output directly as a .md file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Click Download .md to save your formatted Markdown text with a .md extension, or click Copy to copy it to your clipboard.",
        },
      },
      {
        "@type": "Question",
        name: "When should I use PDF to Text or AI PDF Summarizer instead?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use PDF to Text to extract plain text without AI Markdown formatting, or AI PDF Summarizer if you want a concise summary rather than full Markdown conversion.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is password-locked?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Unlock password-protected PDFs first with our Unlock PDF tool before reading their text.",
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
              AI PDF to Markdown
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            AI PDF to Markdown Online Free — Turn PDF Text Into Clean Markdown
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Turn the text of a PDF into clean Markdown with{" "}
            <strong>headings and lists</strong>. Works best on documents of up
            to about <strong>10 pages</strong>—text is read in your browser while
            the PDF file itself is not uploaded.
          </p>

          {/* Interactive Client Tool */}
          <AiPdfToMarkdownTool />

          {/* Client-Side & AI Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>Browser Text Extraction + Gemini AI:</strong> Text is read
              from your PDF inside your browser and sent to Google's Gemini
              AI to format—the PDF file itself is not uploaded.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                Why Convert PDF Text Into Markdown?
              </h2>
              <p>
                PDFs are designed for fixed visual presentation rather than
                easy editing in note-taking apps, documentation repositories,
                static site generators, or AI prompts. Copying text manually out
                of a multi-section PDF often leaves broken line wraps and unstyled
                lists.
              </p>
              <p className="mt-3">
                <strong>AI PDF to Markdown</strong> reads selectable text from your
                PDF inside your browser and formats it into clean Markdown with
                headings and lists via Google's Gemini AI. The PDF file
                itself is not uploaded, and you can copy the Markdown or download
                a <code>.md</code> file directly.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Headings, Lists & Chunked Progress
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Converts selectable PDF text into Markdown headings and lists in
                  manageable parts, updating progress as each section finishes.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  One-Click Copy & .MD Download
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Inspect or copy formatted Markdown from the output box, or
                  download a <code>.md</code> file named after your PDF.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Convert a PDF to Markdown in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Drop or Choose Your PDF:</strong> Upload a
                  selectable-text PDF (works best on documents up to about 10
                  pages).
                </li>
                <li>
                  <strong>Convert to Markdown:</strong> Click{" "}
                  <strong>Convert to Markdown</strong> and follow part-by-part
                  progress as sections are formatted.
                </li>
                <li>
                  <strong>Check the Output:</strong> Review headings, lists, and
                  text in the Markdown box since tables and layout are not
                  preserved identically.
                </li>
                <li>
                  <strong>Copy or Download .MD:</strong> Click{" "}
                  <strong>Copy</strong> to paste into your editor or{" "}
                  <strong>Download .md</strong> to save the file locally. Need
                  plain extracted text instead? Try{" "}
                  <Link
                    href="/tools/pdf-to-text"
                    className="text-teal-600 underline font-medium"
                  >
                    PDF to Text
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Layout Caveats, Scanned PDFs & Related Tools
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Tables and Exact Layout Are Not Preserved
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Tables and layout are not preserved exactly during Markdown
                    conversion, so always check the result—especially around
                    complex grids, multi-column designs, or code blocks.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Scanned PDFs Without Selectable Text
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Scanned PDFs without selectable text cannot be read directly
                    by the text extractor. Run OCR first via{" "}
                    <Link
                      href="/tools/ocr-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      OCR PDF
                    </Link>{" "}
                    if your PDF is an image scan.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Summarizing or Unlocking PDFs First
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Want a short digest instead of full Markdown? Open{" "}
                    <Link
                      href="/tools/ai-pdf-summarizer"
                      className="text-teal-600 underline font-medium"
                    >
                      AI PDF Summarizer
                    </Link>
                    . If a file is password-locked, unlock it first with{" "}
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
                Tips for Clean Markdown From PDFs
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Use Selectable-Text PDFs Around ~10 Pages:</strong>{" "}
                  Documents with selectable text and clear structure convert most
                  smoothly.
                </li>
                <li>
                  <strong>Review Headings & Lists Before Publishing:</strong>{" "}
                  Verify heading hierarchy and bullet formatting before
                  committing <code>.md</code> files to docs or notes.
                </li>
                <li>
                  <strong>Keep Raw PDFs Local:</strong> Only extracted text is
                  sent to format into Markdown—the PDF file itself is not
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
                    How do I convert a PDF to Markdown online for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy AI PDF to Markdown, click
                    Convert to Markdown, watch part-by-part progress, and copy
                    the result or download the .md file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is the PDF file itself uploaded to a server?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Text is read from your PDF inside your browser, and only
                    that extracted text is sent to Google's Gemini AI to
                    format it—the PDF file itself is not uploaded.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are tables and visual layouts preserved identically in
                    Markdown?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Tables and layout are not preserved exactly, so always
                    check and review the generated Markdown result.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does AI PDF to Markdown work on scanned PDFs without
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
                    Which PDF lengths work best with AI PDF to Markdown?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    It works best on documents of up to about 10 pages. Very
                    long PDFs may be capped or split into multiple parts, and a
                    notice appears when text is capped.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What happens if an error happens halfway through conversion?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Any parts already converted remain visible in the Markdown
                    box, while an error message indicates which part stopped so
                    you can inspect what was completed.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I download the output directly as a .md file?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Click Download .md to save your formatted Markdown text
                    with a .md extension, or click Copy to copy it to your
                    clipboard.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    When should I use PDF to Text or AI PDF Summarizer instead?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Use PDF to Text to extract plain text without AI Markdown
                    formatting, or AI PDF Summarizer if you want a concise
                    summary rather than full Markdown conversion.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is password-locked?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Unlock password-protected PDFs first with our Unlock PDF tool
                    before reading their text.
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
                  href="/tools/pdf-to-text"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Text
                </Link>
                <Link
                  href="/tools/ai-pdf-summarizer"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF Summarizer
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
                  href="/tools/ai-pdf-translator"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF Translator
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