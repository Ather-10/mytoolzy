import { Metadata } from "next";
import Link from "next/link";
import RemovePdfPagesTool from "./RemovePdfPagesTool";

export const metadata: Metadata = {
  title: "Remove PDF Pages Online Free | Delete Unwanted Pages from PDF",
  description:
    "Delete unwanted pages or page ranges from PDF files online for free. Click pages visually or type page numbers locally in your browser with zero file uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/remove-pdf-pages",
  },
  openGraph: {
    title: "Remove PDF Pages Online Free - Delete Pages from Any PDF",
    description:
      "Quickly delete blank sheets, cover pages, or confidential sections from your PDF directly inside your web browser. Fast, lossless, and 100% private.",
    url: "https://www.mytoolzy.online/tools/remove-pdf-pages",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/remove-pdf-pages.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Remove PDF Pages Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Remove PDF Pages Online Free | MyToolzy",
    description:
      "Delete unwanted pages and ranges from PDF files locally in your browser.",
    images: ["https://www.mytoolzy.online/og/remove-pdf-pages.jpg"],
  },
};

export default function RemovePdfPagesPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Remove PDF Pages Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/remove-pdf-pages",
    description:
      "Delete individual pages or custom page ranges from a PDF document locally inside your web browser.",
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
        name: "Remove PDF Pages",
        item: "https://www.mytoolzy.online/tools/remove-pdf-pages",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I delete specific pages from a PDF without Adobe Acrobat?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Upload your PDF to MyToolzy Remove PDF Pages, click the page tiles you want to delete (or enter numbers and ranges such as 1, 3, 5-8), and click Remove Selected Pages to download a clean PDF immediately.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF documents uploaded to any server when deleting pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Page removal runs 100% locally in your browser using pdf-lib. Your contracts, statements, and personal documents never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Can I remove a range of consecutive pages at once?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can type page ranges with hyphens alongside individual page numbers—for example, 1, 4-9, 15—to delete multiple sections in a single pass.",
        },
      },
      {
        "@type": "Question",
        name: "Will removing pages affect the quality or hyperlinks of the remaining PDF pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Our tool copies the intact PDF page objects directly into a new document without re-compressing or rasterizing them, keeping fonts, vector graphics, and layout 100% sharp.",
        },
      },
      {
        "@type": "Question",
        name: "What if I want to extract pages into separate files instead of deleting them?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If you need to save individual pages or ranges as standalone PDF files, use our free Split PDF tool, which supports custom extraction and batch ZIP downloads.",
        },
      },
      {
        "@type": "Question",
        name: "Why won't my password-protected PDF let me remove pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Encrypted PDFs restrict structural modifications until unlocked. Run your file through our free Unlock PDF tool first, then upload the unlocked copy here to delete unwanted pages.",
        },
      },
      {
        "@type": "Question",
        name: "Does deleting pages also reduce the PDF file size?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Removing heavy image-filled pages immediately lowers total file size. If you need even smaller file sizes for email or government portals, run the output through our Compress PDF tool.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark or page limit on MyToolzy Remove PDF Pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy is completely free with zero watermarks, no signup requirements, and no daily usage caps.",
        },
      },
      {
        "@type": "Question",
        name: "Can I delete PDF pages on an iPhone, Android phone, or Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because everything runs inside standard web browsers, you can remove unwanted PDF pages on iOS, Android, macOS, Windows, and Linux without installing any app.",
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
              Remove PDF Pages
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Remove PDF Pages Online Free — Delete Unwanted Pages
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Delete blank scanner pages, outdated cover sheets, or confidential
            sections from any PDF document in seconds. Click pages visually or
            enter page ranges—processed{" "}
            <strong>100% locally in your browser</strong> with zero uploads.
          </p>

          {/* Interactive Client Tool */}
          <RemovePdfPagesTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> Pages are
              removed directly inside your browser memory using pdf-lib—your
              PDF never leaves your device.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a PDF Page Remover and Why Do You Need One?
              </h2>
              <p>
                Every day, professionals, students, and e-commerce operators
                deal with bloated PDF files cluttered with extra pages—blank
                back-side scans from duplex office feeders, generic terms and
                conditions sheets attached to invoices, outdated cover pages, or
                internal notes that should not be shared externally. Sending an
                unedited PDF makes your presentation look sloppy and unnecessarily
                inflates file size.
              </p>
              <p className="mt-3">
                An online <strong>Remove PDF Pages</strong> tool lets you strip
                out unwanted pages cleanly in seconds without paying for heavy
                desktop software like Adobe Acrobat Pro. Because MyToolzy runs
                completely client-side inside your web browser, sensitive
                financial statements, legal drafts, and academic records remain
                strictly on your device while delivering crisp, lossless output.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Visual Click Selection & Range Input
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Click individual page tiles in the interactive grid to mark
                  them for deletion, or type comma-separated numbers and ranges
                  like <code>1, 4-7, 12</code>. Both controls stay synchronized
                  automatically.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Lossless Structural Page Deletion
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Instead of converting pages into blurry images, our tool
                  copies the untouched PDF page objects into a clean document—so
                  searchable text, vector charts, and embedded fonts stay 100%
                  intact.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Delete Pages from a PDF Online in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your PDF File:</strong> Drag and drop your{" "}
                  <code>.pdf</code> file into the box above, or click to select
                  it from your computer or phone.
                </li>
                <li>
                  <strong>Choose Pages to Delete:</strong> Click the page
                  buttons you want removed (highlighted in red) or enter page
                  numbers and ranges such as <code>2, 5-8</code>.
                </li>
                <li>
                  <strong>Review Remaining Page Count:</strong> Verify how many
                  pages will stay in your final document before processing.
                </li>
                <li>
                  <strong>Remove & Download:</strong> Click{" "}
                  <strong>Remove Selected Pages</strong> and save your clean{" "}
                  <code>-modified.pdf</code> file immediately. Need to reduce
                  its megabyte footprint even further? Run it through{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>{" "}
                  next.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Common Real-World Scenarios for Removing PDF Pages
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Cleaning Up Duplex Scanner Batches
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Double-sided document feeders frequently insert blank white
                    pages between single-sided receipts or ID copies. Select all
                    empty page numbers in one pass to produce a tidy, compact
                    document ready for portal uploads.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Redacting Confidential Annexures Before Sharing
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    When sharing a supplier quote, financial audit, or client
                    proposal, delete internal pricing schedules or sensitive
                    appendices first. Afterward, secure the trimmed file with{" "}
                    <Link
                      href="/tools/protect-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Protect PDF
                    </Link>{" "}
                    or add your authorization signature via{" "}
                    <Link
                      href="/tools/sign-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Sign PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Trimming Study Guides & E-Books Before Conversion
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Remove title pages, bibliographies, and copyright notices
                    from research PDFs before converting the core chapters into
                    an editable document using{" "}
                    <Link
                      href="/tools/pdf-to-word"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Word
                    </Link>{" "}
                    or summarizing them with{" "}
                    <Link
                      href="/tools/ai-pdf-summarizer"
                      className="text-teal-600 underline font-medium"
                    >
                      AI PDF Summarizer
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Helpful Tips & Mistakes to Avoid
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Unlock Encrypted PDFs First:</strong> If your PDF has
                  an open password or modification lock, decrypt it with our{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  tool before deleting pages.
                </li>
                <li>
                  <strong>Keep at Least One Page:</strong> A valid PDF file
                  must contain at least one remaining page—if you want to
                  extract specific pages into separate files instead, use{" "}
                  <Link
                    href="/tools/split-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Split PDF
                  </Link>
                  .
                </li>
                <li>
                  <strong>Verify PDF Page Numbers vs. Printed Numbers:</strong>{" "}
                  Count cover sheets and table-of-contents pages from Page 1 of
                  the PDF file so you never accidentally delete the wrong
                  section.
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
                    How do I delete specific pages from a PDF without Adobe
                    Acrobat?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Upload your PDF to MyToolzy Remove PDF Pages, click the page
                    tiles you want to delete (or enter numbers and ranges such as
                    1, 3, 5-8), and click Remove Selected Pages to download a
                    clean PDF immediately.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF documents uploaded to any server when deleting
                    pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Page removal runs 100% locally in your browser using
                    pdf-lib. Your contracts, statements, and personal documents
                    never leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I remove a range of consecutive pages at once?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. You can type page ranges with hyphens alongside
                    individual page numbers—for example, 1, 4-9, 15—to delete
                    multiple sections in a single pass.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Will removing pages affect the quality or hyperlinks of the
                    remaining PDF pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Our tool copies the intact PDF page objects directly
                    into a new document without re-compressing or rasterizing
                    them, keeping fonts, vector graphics, and layout 100% sharp.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if I want to extract pages into separate files instead
                    of deleting them?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    If you need to save individual pages or ranges as standalone
                    PDF files, use our free Split PDF tool, which supports
                    custom extraction and batch ZIP downloads.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why wont my password-protected PDF let me remove
                    pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Encrypted PDFs restrict structural modifications until
                    unlocked. Run your file through our free Unlock PDF tool
                    first, then upload the unlocked copy here to delete unwanted
                    pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does deleting pages also reduce the PDF file size?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Removing heavy image-filled pages immediately lowers
                    total file size. If you need even smaller file sizes for
                    email or government portals, run the output through our
                    Compress PDF tool.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark or page limit on MyToolzy Remove PDF
                    Pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy is completely free with zero watermarks, no
                    signup requirements, and no daily usage caps.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I delete PDF pages on an iPhone, Android phone, or Mac?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because everything runs inside standard web browsers,
                    you can remove unwanted PDF pages on iOS, Android, macOS,
                    Windows, and Linux without installing any app.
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
                Explore Related PDF & Document Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <Link
                  href="/tools/split-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Split PDF
                </Link>
                <Link
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
                </Link>
                <Link
                  href="/tools/unlock-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Unlock PDF
                </Link>
                <Link
                  href="/tools/protect-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Protect PDF
                </Link>
                <Link
                  href="/tools/sign-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Sign PDF
                </Link>
                <Link
                  href="/tools/crop-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Crop PDF
                </Link>
                <Link
                  href="/tools/pdf-to-word"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Word
                </Link>
                <Link
                  href="/tools/ai-pdf-summarizer"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  AI PDF Summarizer
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}