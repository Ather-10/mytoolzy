import { Metadata } from "next";
import Link from "next/link";
import OrganizePdfTool from "./OrganizePdfTool";

export const metadata: Metadata = {
  title: "Organize PDF Pages Online Free | Reorder & Delete PDF Pages",
  description:
    "Reorder PDF pages by drag-and-drop or remove unwanted pages online for free. Processed 100% locally in your browser with zero server uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/organize-pdf",
  },
  openGraph: {
    title: "Organize PDF Pages Online Free - Reorder & Remove Pages",
    description:
      "Arrange PDF page order or delete extra pages directly inside your browser. Fast, private, and 100% client-side with zero file uploads.",
    url: "https://www.mytoolzy.online/tools/organize-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/organize-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Organize PDF Pages Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Organize PDF Pages Online Free | MyToolzy",
    description:
      "Reorder and remove PDF pages locally in your browser with complete privacy.",
    images: ["https://www.mytoolzy.online/og/organize-pdf.jpg"],
  },
};

export default function OrganizePdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Organize PDF Pages Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/organize-pdf",
    description:
      "Reorder PDF pages via drag-and-drop or arrow controls and remove unwanted pages locally inside your web browser.",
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
        name: "Organize PDF",
        item: "https://www.mytoolzy.online/tools/organize-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I reorder pages inside a PDF document for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or choose your PDF in MyToolzy Organize PDF Pages, drag page cards into your preferred order—or use the left and right arrows—remove any extra pages, and click Save Organized PDF to download.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any server when organizing pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Page reordering and removal run 100% locally in your web browser using pdf-lib. Your document never leaves your device.",
        },
      },
      {
        "@type": "Question",
        name: "Can I delete individual pages while reordering a PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Click the trash/delete icon on any page card to remove unwanted pages, as long as at least one page remains in the PDF.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is password-protected or encrypted?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Password-protected PDFs must be decrypted first. Unlock your file using our free Unlock PDF tool before organizing its pages.",
        },
      },
      {
        "@type": "Question",
        name: "Will organizing pages change text quality or page layout?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Pages are copied directly into a new PDF without re-encoding them as images, preserving original text sharpness, fonts, and layout.",
        },
      },
      {
        "@type": "Question",
        name: "How is Organize PDF different from Remove PDF Pages or Split PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Organize PDF lets you visually reorder pages and delete unwanted pages together in one pass. If you only want to delete pages by number or range, use Remove PDF Pages; to extract separate files or ranges, use Split PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine multiple PDFs first and then organize all their pages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Combine separate PDFs with PDF Merge first, then open Organize PDF Pages to fine-tune the exact page sequence and drop any stray pages.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a watermark added to the organized PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or promotional stamps to your saved PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Can I organize PDF pages on mobile phones and tablets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can tap the arrow controls or remove pages on mobile browsers just as easily as dragging cards on a desktop screen.",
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
            <span className="text-neutral-900 font-medium">Organize PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Organize PDF Pages Online Free — Reorder & Remove Pages
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Drag and drop pages to rearrange their order—or move and remove
            individual pages—in seconds. Runs{" "}
            <strong>100% locally in your browser</strong> with zero file
            uploads and instant download.
          </p>

          {/* Interactive Client Tool */}
          <OrganizePdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> PDF pages are
              reordered and saved directly in your browser memory using
              pdf-lib—nothing is uploaded to a server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Does a PDF Page Organizer Do and When Should You Use It?
              </h2>
              <p>
                Scanned documents, exported slide decks, and merged packets
                frequently end up with pages out of sequence—such as a cover
                sheet placed at the end, scanned pages rotated or reversed, or
                unneeded pages sitting right in the middle of a report.
              </p>
              <p className="mt-3">
                An <strong>Organize PDF Pages</strong> tool lets you visually
                sequence every page in a document and drop unwanted pages before
                saving a clean, final PDF. Because MyToolzy processes everything
                locally inside your browser, sensitive client files, financial
                statements, and internal drafts never leave your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Drag-and-Drop + Precision Arrow Controls
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Drag page cards directly to reorder them visually, or step
                  pages left and right with arrow buttons while seeing both the
                  new position and original page number.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Non-Destructive Lossless Page Copy
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Pages are copied cleanly into a new PDF without flattening or
                  re-compressing content, keeping selectable text and sharp
                  graphics intact.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Reorder & Organize PDF Pages in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your PDF File:</strong> Drag and drop your{" "}
                  <code>.pdf</code> file into the dropzone above, or click to
                  choose it from your device.
                </li>
                <li>
                  <strong>Reorder or Remove Pages:</strong> Drag page cards to
                  rearrange them, use the left/right arrows to shift a single
                  page, or delete unwanted pages.
                </li>
                <li>
                  <strong>Save Organized PDF:</strong> Click{" "}
                  <strong>Save Organized PDF</strong> to generate your updated
                  document locally in your browser.
                </li>
                <li>
                  <strong>Download & Continue Your Workflow:</strong>{" "}
                  Download your <code>-organized.pdf</code> file—or if the file
                  is too heavy for email, shrink it next using{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Practical Workflows Using PDF Page Organization
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Cleaning Up Merged Packets & Multi-Source Reports
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    After combining separate files with{" "}
                    <Link
                      href="/tools/pdf-merge"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF Merge
                    </Link>
                    , bring executive summaries or signature pages forward and
                    drop blank or duplicate sheets in one place.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Trimming Extra Pages or Extracting Specific Sections
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Need to strip out pages quickly by range? Try{" "}
                    <Link
                      href="/tools/remove-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Remove PDF Pages
                    </Link>
                    . Want to split a document into separate files or page
                    ranges instead? Use{" "}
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
                    3. Preparing Final Client Deliverables & Applications
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Make sure title pages, portfolios, or supporting schedules
                    appear in logical order before sharing—and if sharing
                    confidential records, encrypt the final file with{" "}
                    <Link
                      href="/tools/protect-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Protect PDF
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Tips for Smooth Page Reordering
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Watch the Original Page Badge:</strong> Each card
                  displays both its current slot (<code>#1</code>,{" "}
                  <code>#2</code>) and its source page (<code>Orig #...</code>)
                  so you never lose track of where a page came from.
                </li>
                <li>
                  <strong>Unlock Protected PDFs First:</strong> If a PDF is
                  password-locked, unlock it with{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  before organizing pages.
                </li>
                <li>
                  <strong>Compress After Reordering Large Decks:</strong> If a
                  multi-page PDF is still large after trimming pages, run it
                  through{" "}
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
                    How do I reorder pages inside a PDF document for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or choose your PDF in MyToolzy Organize PDF Pages, drag
                    page cards into your preferred order—or use the left and
                    right arrows—remove any extra pages, and click Save Organized
                    PDF to download.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any server when organizing pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Page reordering and removal run 100% locally in your web
                    browser using pdf-lib. Your document never leaves your
                    device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I delete individual pages while reordering a PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Click the trash/delete icon on any page card to remove
                    unwanted pages, as long as at least one page remains in the
                    PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is password-protected or encrypted?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Password-protected PDFs must be decrypted first. Unlock your
                    file using our free Unlock PDF tool before organizing its
                    pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Will organizing pages change text quality or page layout?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Pages are copied directly into a new PDF without
                    re-encoding them as images, preserving original text
                    sharpness, fonts, and layout.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How is Organize PDF different from Remove PDF Pages or Split
                    PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Organize PDF lets you visually reorder pages and delete
                    unwanted pages together in one pass. If you only want to
                    delete pages by number or range, use Remove PDF Pages; to
                    extract separate files or ranges, use Split PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I combine multiple PDFs first and then organize all their
                    pages?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Combine separate PDFs with PDF Merge first, then open
                    Organize PDF Pages to fine-tune the exact page sequence and
                    drop any stray pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there a watermark added to the organized PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or promotional
                    stamps to your saved PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I organize PDF pages on mobile phones and tablets?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. You can tap the arrow controls or remove pages on
                    mobile browsers just as easily as dragging cards on a
                    desktop screen.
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
                  href="/tools/remove-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Remove PDF Pages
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
                  href="/tools/sign-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Sign PDF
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