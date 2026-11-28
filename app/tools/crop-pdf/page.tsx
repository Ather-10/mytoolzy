import { Metadata } from "next";
import Link from "next/link";
import CropPdfTool from "./CropPdfTool";

export const metadata: Metadata = {
  title: "Crop PDF Online Free | Trim PDF Margins & Page Areas",
  description:
    "Crop PDF pages interactively to trim margins or keep a specific area on all pages or the current page. Processed 100% locally in your browser with zero uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/crop-pdf",
  },
  openGraph: {
    title: "Crop PDF Online Free - Trim Margins & Select Page Areas",
    description:
      "Drag a crop box over your PDF pages and trim unwanted margins on all pages or a single page directly in your browser. Fast, private, and zero server uploads.",
    url: "https://www.mytoolzy.online/tools/crop-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/crop-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Crop PDF Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crop PDF Online Free | MyToolzy",
    description:
      "Crop PDF margins and page areas locally in your browser with complete privacy.",
    images: ["https://www.mytoolzy.online/og/crop-pdf.jpg"],
  },
};

export default function CropPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Crop PDF Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/crop-pdf",
    description:
      "Crop PDF pages interactively with draggable handles for all pages or the current page locally inside your web browser.",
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
        name: "Crop PDF",
        item: "https://www.mytoolzy.online/tools/crop-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I crop a PDF file online for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy Crop PDF, drag or resize the selection box on the page preview, choose All pages or Current page, click Crop PDF, and download your cropped document.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any server when cropping?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Page rendering and cropping run 100% locally inside your web browser using pdfjs-dist and pdf-lib. Your document never leaves your device.",
        },
      },
      {
        "@type": "Question",
        name: "Can I crop every page in a PDF or only the current page?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Choose All pages to apply the relative crop selection across the entire document, or pick Current page (N) to crop only the page you are viewing.",
        },
      },
      {
        "@type": "Question",
        name: "Does cropping a PDF permanently delete content outside the crop box?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Cropping updates the page boundary boxes so content outside the selection is hidden from view, rather than permanently scrubbing underlying data. Never rely on cropping alone to remove confidential or sensitive information.",
        },
      },
      {
        "@type": "Question",
        name: "What do the millimeter dimensions shown under the page scope mean?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "They show the approximate width and height of your current selection in millimeters (mm) based on the active page's dimensions.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is password-protected or has editing restrictions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Password-locked or restricted PDFs may fail to open or crop until unlocked. Unlock your file first with our free Unlock PDF tool, then crop it.",
        },
      },
      {
        "@type": "Question",
        name: "How is Crop PDF different from Remove PDF Pages or Extract PDF Pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Crop PDF trims margins or frames a sub-region of existing pages. Remove PDF Pages deletes entire pages from a PDF, while Extract PDF Pages saves chosen pages into a new file.",
        },
      },
      {
        "@type": "Question",
        name: "Can I reorder pages or split a PDF alongside cropping?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Pair Crop PDF with Organize PDF to reorder pages, Split PDF to break a document into sections, or Remove PDF Pages to drop full pages you do not need.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark added to cropped PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or promotional stamps to your cropped PDF.",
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
        <div className="max-w-6xl mx-auto px-6 py-10">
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
            <span className="text-neutral-900 font-medium">Crop PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Crop PDF Online Free — Trim Margins & Select Page Areas
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Select the area you want to keep and trim extra margins across{" "}
            <strong>all pages</strong> or the <strong>current page</strong>.
            Runs <strong>100% locally in your browser</strong> with zero file
            uploads.
          </p>

          {/* Interactive Client Tool */}
          <CropPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> PDF pages are
              rendered and cropped directly in your browser—nothing is uploaded
              to any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Does Cropping a PDF Do and When Should You Use It?
              </h2>
              <p>
                Scanned sheets, exported slide handouts, and printer-ready
                documents frequently carry wide blank borders, printer crop
                marks, or extra header/footer whitespace that shrink readable text
                on screens and small displays.
              </p>
              <p className="mt-3">
                A <strong>Crop PDF</strong> tool lets you visually frame the exact
                region of a page you want to keep and adjust page boundary boxes
                accordingly. Because MyToolzy runs completely locally inside your
                browser, sensitive contracts, student work, and internal reports
                stay on your device without being uploaded anywhere.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  All Pages or Current Page Scope
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Because crop bounds are stored proportionally across each page,
                  you can trim uniform margins across{" "}
                  <strong>All pages</strong> at once or focus strictly on the{" "}
                  <strong>Current page</strong>.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Interactive Stage + Millimeter Readout
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Draw a new selection, drag the box, pull any of the 8 resize
                  handles, step between pages, and view live millimeter (
                  <code>mm</code>) dimensions for your selection.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Crop a PDF in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your PDF File:</strong> Drop or choose a{" "}
                  <code>.pdf</code> file in the upload area to render a live
                  page preview.
                </li>
                <li>
                  <strong>Frame the Area to Keep:</strong> Drag the crop box,
                  pull any edge or corner handle, or draw a fresh rectangle on
                  the page (and use the previous/next buttons to check other
                  pages).
                </li>
                <li>
                  <strong>Choose Page Scope:</strong> Pick{" "}
                  <strong>All pages</strong> for consistent trimming across the
                  whole file, or <strong>Current page</strong> to crop only the
                  active page.
                </li>
                <li>
                  <strong>Crop & Download:</strong> Click{" "}
                  <strong>Crop PDF</strong> to build your new file locally, then
                  download <code>-cropped.pdf</code>. Need to rearrange page
                  order afterward? Open{" "}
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
                Practical PDF Workflows & Important Boundaries
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Cropping vs. Deleting or Extracting Entire Pages
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Use <strong>Crop PDF</strong> when you want to trim margins
                    or isolate a section of a page. If you want to delete whole
                    pages instead, use{" "}
                    <Link
                      href="/tools/remove-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Remove PDF Pages
                    </Link>
                    ; to pull selected pages into a separate document, use{" "}
                    <Link
                      href="/tools/extract-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Extract PDF Pages
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/tools/split-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Split PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Unlocking Restricted or Password-Protected PDFs First
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    If a PDF is password-protected or restricts editing, unlock
                    it first using{" "}
                    <Link
                      href="/tools/unlock-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Unlock PDF
                    </Link>{" "}
                    before cropping.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Why Cropping Is Not Permanent Data Redaction
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Cropping adjusts page boundary boxes so areas outside your
                    selection are hidden from view, rather than permanently
                    purging underlying data. Do not rely on cropping alone to
                    remove confidential or sensitive information.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Tips for Accurate PDF Cropping
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Check Multiple Pages When Choosing All Pages:</strong>{" "}
                  Step through pages with the arrow controls to confirm your
                  proportional selection fits every page cleanly.
                </li>
                <li>
                  <strong>Use Reset Selection Anytime:</strong> Click{" "}
                  <em>Reset selection</em> to return to the default 10% inset
                  frame and start fresh.
                </li>
                <li>
                  <strong>Combine With Organize PDF for Final Polish:</strong>{" "}
                  After cropping, use{" "}
                  <Link
                    href="/tools/organize-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Organize PDF
                  </Link>{" "}
                  if pages need reordering or final cleanup.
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
                    How do I crop a PDF file online for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy Crop PDF, drag or resize
                    the selection box on the page preview, choose All pages or
                    Current page, click Crop PDF, and download your cropped
                    document.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any server when cropping?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Page rendering and cropping run 100% locally inside your
                    web browser using pdfjs-dist and pdf-lib. Your document never
                    leaves your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I crop every page in a PDF or only the current page?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Choose All pages to apply the relative crop selection
                    across the entire document, or pick Current page (N) to crop
                    only the page you are viewing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does cropping a PDF permanently delete content outside the
                    crop box?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Cropping updates the page boundary boxes so content
                    outside the selection is hidden from view, rather than
                    permanently scrubbing underlying data. Never rely on
                    cropping alone to remove confidential or sensitive
                    information.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What do the millimeter dimensions shown under the page scope
                    mean?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    They show the approximate width and height of your current
                    selection in millimeters (mm) based on the active pages
                    dimensions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is password-protected or has editing
                    restrictions?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Password-locked or restricted PDFs may fail to open or crop
                    until unlocked. Unlock your file first with our free Unlock
                    PDF tool, then crop it.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How is Crop PDF different from Remove PDF Pages or Extract PDF
                    Pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Crop PDF trims margins or frames a sub-region of existing
                    pages. Remove PDF Pages deletes entire pages from a PDF,
                    while Extract PDF Pages saves chosen pages into a new file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I reorder pages or split a PDF alongside cropping?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Pair Crop PDF with Organize PDF to reorder pages, Split
                    PDF to break a document into sections, or Remove PDF Pages to
                    drop full pages you do not need.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark added to cropped PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or promotional
                    stamps to your cropped PDF.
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
                  href="/tools/organize-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Organize PDF
                </Link>
                <Link
                  href="/tools/remove-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Remove PDF Pages
                </Link>
                <Link
                  href="/tools/extract-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Extract PDF Pages
                </Link>
                <Link
                  href="/tools/split-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Split PDF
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
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}