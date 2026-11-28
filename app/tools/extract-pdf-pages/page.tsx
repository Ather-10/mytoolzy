import { Metadata } from "next";
import Link from "next/link";
import ExtractPdfPagesTool from "./ExtractPdfPagesTool";

export const metadata: Metadata = {
  title: "Extract PDF Pages Online Free | Save Selected Pages & Ranges",
  description:
    "Extract specific pages or page ranges from a PDF into a new document online for free. Processed 100% locally in your browser with zero server uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/extract-pdf-pages",
  },
  openGraph: {
    title: "Extract PDF Pages Online Free - Save Specific Pages to a New PDF",
    description:
      "Select individual pages or ranges like 1, 3, 5-8 and extract them into a clean PDF directly in your browser. Fast, private, and zero file uploads.",
    url: "https://www.mytoolzy.online/tools/extract-pdf-pages",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/extract-pdf-pages.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Extract PDF Pages Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Extract PDF Pages Online Free | MyToolzy",
    description:
      "Extract selected PDF pages and ranges locally in your browser with complete privacy.",
    images: ["https://www.mytoolzy.online/og/extract-pdf-pages.jpg"],
  },
};

export default function ExtractPdfPagesPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Extract PDF Pages Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/extract-pdf-pages",
    description:
      "Extract selected pages or page ranges from a PDF document into a new PDF file locally inside your web browser.",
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
        name: "Extract PDF Pages",
        item: "https://www.mytoolzy.online/tools/extract-pdf-pages",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I extract specific pages from a PDF file for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy Extract PDF Pages, type page numbers or ranges such as 1, 3, 5-8 (or click page buttons in the grid), and click Extract Pages to download a new PDF containing only those pages.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any server when extracting pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Page extraction runs 100% locally in your browser using pdf-lib. Your document never leaves your device.",
        },
      },
      {
        "@type": "Question",
        name: "In what order are extracted pages saved in the new PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Selected pages are copied in ascending page-number order into the new PDF. If you need to reorder pages into a custom sequence afterward, open Organize PDF.",
        },
      },
      {
        "@type": "Question",
        name: "How can I enter page ranges in the text field?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Separate individual page numbers and ranges with commas—for example 1, 3, 5-8. The visual page buttons automatically stay in sync with your text input.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is encrypted or password-protected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Encrypted PDFs cannot be extracted cleanly until unlocked. Run the protected file through our free Unlock PDF tool first, then extract your pages.",
        },
      },
      {
        "@type": "Question",
        name: "How is Extract PDF Pages different from Remove PDF Pages or Split PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Extract PDF Pages saves only the pages you pick into a new PDF while keeping your original file untouched. Remove PDF Pages deletes chosen pages from a document, and Split PDF divides a PDF into sections or ranges.",
        },
      },
      {
        "@type": "Question",
        name: "Does extracting pages reduce text quality or alter formatting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Selected pages are copied directly via pdf-lib without rasterizing or re-compressing them, preserving sharp text, layouts, and vector graphics.",
        },
      },
      {
        "@type": "Question",
        name: "Can I extract pages from multiple PDFs and combine them into one?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Extract the needed pages from each source PDF, then join those extracted files together using our free PDF Merge tool.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a watermark added to extracted PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or promotional stamps to your extracted PDF.",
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
              Extract PDF Pages
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Extract PDF Pages Online Free — Save Selected Pages & Ranges
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Pull out specific pages or ranges—such as{" "}
            <code>1, 3, 5-8</code>—from a multi-page PDF into a clean new
            document. Runs <strong>100% locally in your browser</strong> with
            zero file uploads and instant download.
          </p>

          {/* Interactive Client Tool */}
          <ExtractPdfPagesTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> Pages are
              extracted directly inside your browser memory using pdf-lib—nothing
              is uploaded to a server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Does Extract PDF Pages Do and When Should You Use It?
              </h2>
              <p>
                A 90-page report, textbook, or reference packet often contains
                only two or three sections that a teammate, client, or reviewer
                actually needs. Sharing the entire document forces recipients to
                hunt through unrelated pages and can exceed email or upload size
                limits.
              </p>
              <p className="mt-3">
                An <strong>Extract PDF Pages</strong> tool copies only the pages
                or page ranges you pick into a brand-new PDF file while leaving
                your original document untouched. Because MyToolzy runs
                completely locally inside your browser, confidential records,
                contracts, and internal files stay strictly on your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Range Syntax + Interactive Page Grid
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Type comma-separated page numbers and ranges like{" "}
                  <code>1, 3, 5-8</code> or click page buttons directly in the
                  grid—both stay synchronized automatically.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Lossless Page Extraction
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Selected pages are copied directly into the new PDF without
                  re-encoding them into images, keeping text sharp and layouts
                  intact.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Extract Pages from a PDF in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your PDF File:</strong> Drop or choose your{" "}
                  <code>.pdf</code> file in the dropzone above to inspect its
                  total page count and file size.
                </li>
                <li>
                  <strong>Choose Pages or Ranges:</strong> Enter numbers and
                  ranges like <code>1, 3, 5-8</code> in the text box, click
                  individual page buttons, or use <strong>Select All</strong> /{" "}
                  <strong>Clear Selection</strong>.
                </li>
                <li>
                  <strong>Extract Pages:</strong> Click{" "}
                  <strong>Extract Page(s)</strong> to generate a new PDF
                  containing only your selected pages locally in your browser.
                </li>
                <li>
                  <strong>Download Your Extracted PDF:</strong> Save your{" "}
                  <code>-extracted.pdf</code> file right away. Need to change
                  the order of extracted pages afterward? Open{" "}
                  <Link
                    href="/tools/organize-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Organize PDF
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Common Scenarios for Extracting PDF Pages
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Sharing Single Chapters, Invoices, or Reference Sheets
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Pull out just one chapter from a multi-chapter PDF, isolate
                    a specific invoice from a monthly statement batch, or send a
                    single signed page without exposing the rest of the file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Choosing Between Extract, Remove, or Split PDF
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Use <strong>Extract PDF Pages</strong> when you want a new
                    PDF of specific pages. If you want to delete unwanted pages
                    from a file instead, use{" "}
                    <Link
                      href="/tools/remove-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Remove PDF Pages
                    </Link>
                    —or use{" "}
                    <Link
                      href="/tools/split-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Split PDF
                    </Link>{" "}
                    when dividing documents into sections or ranges.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Building Custom Packets With PDF Merge
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Extract selected pages from two or three different PDFs and
                    combine those extracted pieces into one custom packet using{" "}
                    <Link
                      href="/tools/pdf-merge"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF Merge
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Helpful Tips When Extracting PDF Pages
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Combine Single Pages and Ranges:</strong> You can mix
                  standalone numbers and ranges in one field, such as{" "}
                  <code>1, 4, 10-12</code>.
                </li>
                <li>
                  <strong>Unlock Password-Protected PDFs First:</strong> If a
                  PDF requires a password, decrypt it with{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  before extracting pages.
                </li>
                <li>
                  <strong>Compress Large Extracted PDFs if Needed:</strong> If
                  the extracted pages include high-resolution scans or graphics,
                  shrink the file size with{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>
                  .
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
                    How do I extract specific pages from a PDF file for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy Extract PDF Pages, type
                    page numbers or ranges such as 1, 3, 5-8 (or click page
                    buttons in the grid), and click Extract Pages to download a
                    new PDF containing only those pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any server when extracting pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Page extraction runs 100% locally in your browser using
                    pdf-lib. Your document never leaves your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    In what order are extracted pages saved in the new PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Selected pages are copied in ascending page-number order into
                    the new PDF. If you need to reorder pages into a custom
                    sequence afterward, open Organize PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I enter page ranges in the text field?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Separate individual page numbers and ranges with commas—for
                    example 1, 3, 5-8. The visual page buttons automatically stay
                    in sync with your text input.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is encrypted or password-protected?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Encrypted PDFs cannot be extracted cleanly until unlocked.
                    Run the protected file through our free Unlock PDF tool
                    first, then extract your pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How is Extract PDF Pages different from Remove PDF Pages or
                    Split PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Extract PDF Pages saves only the pages you pick into a new
                    PDF while keeping your original file untouched. Remove PDF
                    Pages deletes chosen pages from a document, and Split PDF
                    divides a PDF into sections or ranges.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does extracting pages reduce text quality or alter formatting?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Selected pages are copied directly via pdf-lib without
                    rasterizing or re-compressing them, preserving sharp text,
                    layouts, and vector graphics.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I extract pages from multiple PDFs and combine them into
                    one?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Extract the needed pages from each source PDF, then join
                    those extracted files together using our free PDF Merge tool.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there a watermark added to extracted PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or promotional
                    stamps to your extracted PDF.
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
                Explore Related PDF Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <Link
                  href="/tools/split-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Split PDF
                </Link>
                <Link
                  href="/tools/remove-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Remove PDF Pages
                </Link>
                <Link
                  href="/tools/organize-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Organize PDF
                </Link>
                <Link
                  href="/tools/pdf-merge"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF Merge
                </Link>
                <Link
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
                </Link>
                <Link
                  href="/tools/protect-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Protect PDF
                </Link>
                <Link
                  href="/tools/unlock-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Unlock PDF
                </Link>
                <Link
                  href="/tools/pdf-to-word"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Word
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}