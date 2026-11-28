import { Metadata } from "next";
import Link from "next/link";
import PdfMergeTool from "./PdfMergeTool";

export const metadata: Metadata = {
  title: "PDF Merge Online Free | Combine Multiple PDF Files into One",
  description:
    "Merge multiple PDF files into a single document online for free. Reorder pages or files easily and combine PDFs locally in your browser with zero uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/pdf-merge",
  },
  openGraph: {
    title: "PDF Merge Online Free - Combine Multiple PDFs into One File",
    description:
      "Combine two or more PDF files in your exact order directly inside your browser. Fast, lossless, and 100% private with zero server uploads.",
    url: "https://www.mytoolzy.online/tools/pdf-merge",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/pdf-merge.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online PDF Merge Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF Merge Online Free | MyToolzy",
    description:
      "Combine multiple PDF files into one document locally in your browser.",
    images: ["https://www.mytoolzy.online/og/pdf-merge.jpg"],
  },
};

export default function PdfMergePage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online PDF Merge Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/pdf-merge",
    description:
      "Combine multiple PDF files into a single PDF document in custom order locally inside your web browser.",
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
        name: "PDF Merge",
        item: "https://www.mytoolzy.online/tools/pdf-merge",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I combine multiple PDF files into one PDF for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or select two or more PDF files in MyToolzy PDF Merge, arrange their order using the up and down controls, and click Merge PDFs to download a single combined PDF immediately.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any server when merging?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All PDF merging runs 100% locally in your browser using pdf-lib. Your contracts, statements, invoices, and documents never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Can I change the order of PDFs before merging them?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Every uploaded PDF appears in a numbered sequence where you can move files up or down or remove individual files before clicking Merge PDFs.",
        },
      },
      {
        "@type": "Question",
        name: "Does merging PDFs reduce quality or alter page formatting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Pages are copied directly into the merged document without rasterizing or re-compressing them, preserving text sharpness, vector graphics, and page layouts.",
        },
      },
      {
        "@type": "Question",
        name: "What if one of my PDFs is password-protected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Encrypted PDFs cannot be read or merged until decrypted. Run the locked file through our free Unlock PDF tool first, then add it to your merge queue.",
        },
      },
      {
        "@type": "Question",
        name: "Can I remove unwanted pages from the merged PDF afterward?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. If your combined PDF includes extra or blank pages, open Remove PDF Pages to delete specific pages or ranges in seconds.",
        },
      },
      {
        "@type": "Question",
        name: "How do I reduce the file size of a large merged PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Combining several multi-page PDFs can create a large file. Run your merged output through our Compress PDF tool to shrink file size for email or upload portals.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark or limit on how many PDFs I can merge?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy PDF Merge is completely free with zero watermarks, no signup requirement, and no promotional branding added to your combined file.",
        },
      },
      {
        "@type": "Question",
        name: "Can I merge PDF files on a phone, tablet, or laptop?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because everything runs inside modern web browsers, you can combine PDFs on Windows, macOS, Linux, iOS, and Android devices.",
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
            <span className="text-neutral-900 font-medium">PDF Merge</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            PDF Merge Online Free — Combine Multiple PDFs into One
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Combine two or more PDF files into a single, organized document in
            the exact order you choose. Processed{" "}
            <strong>100% locally in your browser</strong> with zero file
            uploads and instant download.
          </p>

          {/* Interactive Client Tool */}
          <PdfMergeTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> PDFs are merged
              directly inside your browser memory using pdf-lib—your files
              never leave your device.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a PDF Merger and Why Combine Multiple PDFs into One File?
              </h2>
              <p>
                Working with scattered PDF files—such as separate invoices,
                signed addenda, lecture handouts, scan batches, or application
                forms—quickly slows down everyday tasks. Uploading five or ten
                individual PDFs to a portal, client email, or archive folder
                increases the risk of a missing attachment or out-of-sequence
                pages.
              </p>
              <p className="mt-3">
                A <strong>PDF Merge</strong> tool joins multiple PDF documents
                into one clean, unified file in the exact sequence you need.
                Because MyToolzy runs completely client-side inside your web
                browser, confidential reports, financial records, and personal
                documents stay strictly on your device while producing sharp,
                lossless output.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Exact File Ordering & Quick Cleanup
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Add multiple PDFs at once, shift items up or down in the list,
                  or remove any unwanted file before generating your combined
                  document.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Lossless Page Copying
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Pages are copied cleanly into the target PDF without
                  re-encoding them into blurry images, preserving crisp text,
                  tables, and vector graphics.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Merge Multiple PDF Files in 4 Simple Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Two or More PDFs:</strong> Drag and drop your{" "}
                  <code>.pdf</code> files into the dropzone above, or click to
                  choose them from your device.
                </li>
                <li>
                  <strong>Arrange the Sequence:</strong> Use the up and down
                  controls to put cover pages, core sections, and supporting
                  attachments in the right order, or remove any file you do not
                  need.
                </li>
                <li>
                  <strong>Merge PDFs:</strong> Click <strong>Merge PDFs</strong>{" "}
                  to combine every selected file locally in your browser.
                </li>
                <li>
                  <strong>Download Your Combined PDF:</strong> Save{" "}
                  <code>merged.pdf</code> right away. If you need smaller file
                  size for email or upload limits, optimize it next with{" "}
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
                Common Real-World Scenarios for Merging PDFs
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Bundling Invoices, Receipts, and Expense Statements
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Freelancers, accountants, and business teams can combine
                    monthly bills, receipts, and supporting schedules into one
                    chronological PDF packet for accounting review or client
                    billing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Compiling Proposals, Contracts, and Annexures
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Assemble a main agreement with appendices, specifications,
                    or signed pages into a single file. If extra pages end up in
                    the combined PDF, trim them with{" "}
                    <Link
                      href="/tools/remove-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Remove PDF Pages
                    </Link>{" "}
                    or lock sensitive files afterward with{" "}
                    <Link
                      href="/tools/protect-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Protect PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Joining Study Notes, Syllabi, and Reference Handouts
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Students and researchers can merge individual chapter PDFs
                    into one study guide—or if a combined file grows too large,
                    break sections apart anytime with{" "}
                    <Link
                      href="/tools/split-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Split PDF
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Helpful Tips Before Merging PDFs
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Unlock Encrypted PDFs First:</strong> If any file in
                  your batch is password-protected, unlock it with{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  before merging.
                </li>
                <li>
                  <strong>Check Page Order Early:</strong> Reordering files
                  before merging saves having to split and reassemble pages
                  later.
                </li>
                <li>
                  <strong>Compress Heavy Combined Files:</strong> Merging
                  image-rich PDFs adds up page weights—run{" "}
                  <code>merged.pdf</code> through{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>{" "}
                  if you hit attachment size limits.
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
                    How do I combine multiple PDF files into one PDF for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or select two or more PDF files in MyToolzy PDF Merge,
                    arrange their order using the up and down controls, and
                    click Merge PDFs to download a single combined PDF
                    immediately.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any server when merging?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All PDF merging runs 100% locally in your browser using
                    pdf-lib. Your contracts, statements, invoices, and documents
                    never leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I change the order of PDFs before merging them?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Every uploaded PDF appears in a numbered sequence where
                    you can move files up or down or remove individual files
                    before clicking Merge PDFs.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does merging PDFs reduce quality or alter page formatting?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Pages are copied directly into the merged document
                    without rasterizing or re-compressing them, preserving text
                    sharpness, vector graphics, and page layouts.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if one of my PDFs is password-protected?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Encrypted PDFs cannot be read or merged until decrypted. Run
                    the locked file through our free Unlock PDF tool first, then
                    add it to your merge queue.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I remove unwanted pages from the merged PDF afterward?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. If your combined PDF includes extra or blank pages, open
                    Remove PDF Pages to delete specific pages or ranges in
                    seconds.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I reduce the file size of a large merged PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Combining several multi-page PDFs can create a large file.
                    Run your merged output through our Compress PDF tool to shrink
                    file size for email or upload portals.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark or limit on how many PDFs I can merge?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy PDF Merge is completely free with zero
                    watermarks, no signup requirement, and no promotional
                    branding added to your combined file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I merge PDF files on a phone, tablet, or laptop?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because everything runs inside modern web browsers, you
                    can combine PDFs on Windows, macOS, Linux, iOS, and Android
                    devices.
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
                  href="/tools/remove-pdf-pages"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Remove PDF Pages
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
                <Link
                  href="/tools/word-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Word to PDF
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}