import { Metadata } from "next";
import Link from "next/link";
import CompressPdfTool from "./CompressPdfTool";

export const metadata: Metadata = {
  title: "Compress PDF Online Free | Reduce PDF File Size Locally",
  description:
    "Reduce PDF file size online for free—ideal for text-heavy documents. Processed 100% locally in your browser with zero server uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/compress-pdf",
  },
  openGraph: {
    title: "Compress PDF Online Free - Reduce PDF File Size in Your Browser",
    description:
      "Shrink PDF file sizes directly inside your browser using object streams and metadata cleanup. Fast, private, and 100% client-side with zero uploads.",
    url: "https://www.mytoolzy.online/tools/compress-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/compress-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Compress PDF Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compress PDF Online Free | MyToolzy",
    description:
      "Reduce PDF file size locally in your browser with complete privacy.",
    images: ["https://www.mytoolzy.online/og/compress-pdf.jpg"],
  },
};

export default function CompressPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Compress PDF Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/compress-pdf",
    description:
      "Reduce PDF file size locally in your browser by packing objects with object streams and stripping excess document metadata.",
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
        name: "Compress PDF",
        item: "https://www.mytoolzy.online/tools/compress-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I compress a PDF file online for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy Compress PDF. It automatically optimizes internal structure locally in your browser and shows the original size, new size, percentage change, and a Download button.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any server when compressing?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Compression runs 100% locally in your browser using pdf-lib. Your document never leaves your device.",
        },
      },
      {
        "@type": "Question",
        name: "What kinds of PDFs see the best file size reduction?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Compression works best on text-heavy documents, reports, and PDFs with uncompacted internal objects or extra metadata.",
        },
      },
      {
        "@type": "Question",
        name: "Why is size reduction small on some PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If a PDF is already tightly packed or consists mostly of high-resolution scanned images or un-recompressed photos, structural object-stream optimization may yield only a small percentage change.",
        },
      },
      {
        "@type": "Question",
        name: "What does Compress PDF change inside the document?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It clears standard metadata fields (such as title, author, subject, keywords, producer, and creator) and saves the PDF using compressed object streams without rasterizing your pages.",
        },
      },
      {
        "@type": "Question",
        name: "Will compressing a PDF blur my text or alter page layout?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Pages are preserved as vector/PDF objects rather than re-rendered into low-resolution bitmaps, keeping text crisp and layouts intact.",
        },
      },
      {
        "@type": "Question",
        name: "Should I compress a PDF before or after merging or organizing pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can combine files with PDF Merge, reorder or remove pages with Organize PDF or Extract PDF Pages, and then run Compress PDF as a final cleanup step before sharing.",
        },
      },
      {
        "@type": "Question",
        name: "Can I compress images before turning them into a PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. If you are building a PDF from heavy photos or graphics, trim image weight first with Image Compressor before converting with JPG to PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark added to compressed PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or promotional stamps to your downloaded PDF.",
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
            <span className="text-neutral-900 font-medium">Compress PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Compress PDF Online Free — Reduce PDF File Size Locally
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Reduce your PDF file size—works best on{" "}
            <strong>text-heavy documents</strong> and multi-page files. Runs{" "}
            <strong>100% locally in your browser</strong> with zero server
            uploads and instant before/after size comparison.
          </p>

          {/* Interactive Client Tool */}
          <CompressPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> PDF optimization
              runs directly inside your browser using pdf-lib—nothing is
              uploaded to any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Does Compress PDF Do and When Should You Use It?
              </h2>
              <p>
                Email providers, job application portals, LMS assignments, and
                messaging apps often enforce strict attachment limits—such as
                5 MB, 10 MB, or 25 MB. A PDF that looks small on your desktop can
                easily get rejected by an upload form or take longer to open on
                slower mobile connections.
              </p>
              <p className="mt-3">
                A <strong>Compress PDF</strong> utility helps shrink PDF file
                weight so documents send and load more smoothly. Because MyToolzy
                processes everything locally inside your browser, contracts,
                invoices, resumes, and internal records never leave your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Object Streams + Metadata Cleanup
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Saves your PDF with compressed object streams and clears
                  standard metadata fields without rasterizing pages into blurry
                  images.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Transparent Before & After Metrics
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  See exact original and resulting byte sizes alongside a clear
                  percentage savings or delta badge before downloading.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Compress a PDF File in 3 Simple Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Drop or Choose Your PDF:</strong> Drag a{" "}
                  <code>.pdf</code> file into the dropzone above or click to
                  select it from your device.
                </li>
                <li>
                  <strong>Review Size & Savings:</strong> MyToolzy processes
                  the file locally and displays the original size, optimized
                  size, and percentage change.
                </li>
                <li>
                  <strong>Download Your Compressed PDF:</strong> Click{" "}
                  <strong>Download</strong> to save your{" "}
                  <code>-compressed.pdf</code> file. Need to trim unwanted pages
                  first? Open{" "}
                  <Link
                    href="/tools/organize-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Organize PDF
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/tools/extract-pdf-pages"
                    className="text-teal-600 underline font-medium"
                  >
                    Extract PDF Pages
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                When Compression Shines vs. When Reduction Is Smaller
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Best Results: Text-Heavy & Multi-Page Documents
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Reports, manuals, spreadsheets exported to PDF, and merged
                    documents often see strong benefits from object-stream
                    packing and metadata stripping—especially after combining
                    files with{" "}
                    <Link
                      href="/tools/pdf-merge"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF Merge
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Already-Packed or Scan-Heavy PDFs
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    If a PDF is already compact or made up of large raw
                    scans/photos, structural compression alone may produce a
                    small change (under 5%). Removing unneeded pages first with{" "}
                    <Link
                      href="/tools/extract-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Extract PDF Pages
                    </Link>{" "}
                    can also help trim extra weight.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Optimizing Images Before Building a PDF
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    When creating PDFs from photos or graphics, shrink image
                    files ahead of time using{" "}
                    <Link
                      href="/tools/image-compressor"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Compressor
                    </Link>{" "}
                    to keep the resulting document lean.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Practical Tips for Keeping PDFs Light and Shareable
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Drop Unneeded Pages Before Compressing:</strong>{" "}
                  Removing blank appendix sheets or extra pages with{" "}
                  <Link
                    href="/tools/organize-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Organize PDF
                  </Link>{" "}
                  reduces page count before you even compress.
                </li>
                <li>
                  <strong>Compress as a Final Step After Merging:</strong> When
                  combining multiple PDFs via{" "}
                  <Link
                    href="/tools/pdf-merge"
                    className="text-teal-600 underline font-medium"
                  >
                    PDF Merge
                  </Link>
                  , run compression on the finished packet before emailing.
                </li>
                <li>
                  <strong>Check Both Size and Percentage Badge:</strong> Always
                  verify the resulting file size readout to confirm the PDF
                  meets your target portal or email limit.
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
                    How do I compress a PDF file online for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy Compress PDF. It
                    automatically optimizes internal structure locally in your
                    browser and shows the original size, new size, percentage
                    change, and a Download button.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any server when compressing?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Compression runs 100% locally in your browser using
                    pdf-lib. Your document never leaves your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What kinds of PDFs see the best file size reduction?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Compression works best on text-heavy documents, reports, and
                    PDFs with uncompacted internal objects or extra metadata.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why is size reduction small on some PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    If a PDF is already tightly packed or consists mostly of
                    high-resolution scanned images or un-recompressed photos,
                    structural object-stream optimization may yield only a small
                    percentage change.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What does Compress PDF change inside the document?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    It clears standard metadata fields (such as title, author,
                    subject, keywords, producer, and creator) and saves the PDF
                    using compressed object streams without rasterizing your
                    pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Will compressing a PDF blur my text or alter page layout?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Pages are preserved as vector/PDF objects rather than
                    re-rendered into low-resolution bitmaps, keeping text crisp
                    and layouts intact.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Should I compress a PDF before or after merging or organizing
                    pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can combine files with PDF Merge, reorder or remove pages
                    with Organize PDF or Extract PDF Pages, and then run
                    Compress PDF as a final cleanup step before sharing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I compress images before turning them into a PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. If you are building a PDF from heavy photos or
                    graphics, trim image weight first with Image Compressor
                    before converting with JPG to PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark added to compressed PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or promotional
                    stamps to your downloaded PDF.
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
                Explore Related PDF & Image Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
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
                <Link
                  href="/tools/extract-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Extract PDF Pages
                </Link>
                <Link
                  href="/tools/image-compressor"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Compressor
                </Link>
                <Link
                  href="/tools/split-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Split PDF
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
                  href="/tools/jpg-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  JPG to PDF
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}