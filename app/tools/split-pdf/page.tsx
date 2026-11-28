import { Metadata } from "next";
import Link from "next/link";
import SplitPdfTool from "./SplitPdfTool";

export const metadata: Metadata = {
  title: "Split PDF Online Free | Extract Pages & Separate PDFs",
  description:
    "Split PDF files online for free. Extract specific page ranges, split every page into individual PDFs, or divide by fixed intervals locally in your browser.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/split-pdf",
  },
  openGraph: {
    title: "Split PDF Online Free - Extract Pages & Separate PDF Files",
    description:
      "Divide large PDF documents into separate files or extract custom page ranges instantly inside your browser. 100% private with batch ZIP download.",
    url: "https://www.mytoolzy.online/tools/split-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/split-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Split PDF Online Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Split PDF Online Free | MyToolzy",
    description:
      "Extract PDF pages and split documents locally in your browser with zero file uploads.",
    images: ["https://www.mytoolzy.online/og/split-pdf.jpg"],
  },
};

export default function SplitPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Split PDF Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/split-pdf",
    description:
      "Extract specific pages, split custom page ranges, or separate every page of a PDF into individual files locally in your browser.",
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
        name: "Split PDF",
        item: "https://www.mytoolzy.online/tools/split-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I extract specific pages from a PDF without downloading software?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Upload your PDF into MyToolzy Split PDF, select Custom Ranges mode, enter the page numbers or ranges separated by commas (for example, 1-3, 5, 8-10), and click Split PDF to download the extracted pages immediately.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF files uploaded to any external server when splitting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All PDF parsing and page extraction run 100% client-side inside your web browser using pdf-lib. Your documents never leave your computer or phone.",
        },
      },
      {
        "@type": "Question",
        name: "Can I split every page of a multi-page PDF into separate files at once?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Choose the 'Every page' split mode to turn every page of your document into an individual PDF file, then click 'Download all (ZIP)' to save them in one archive.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine multiple non-consecutive page ranges into a single PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. In Custom Ranges mode, enter ranges such as 1-2, 6, 10-12 and check the 'Combine all selected pages into a single PDF' option before clicking Split PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Will splitting a PDF reduce text sharpness or image resolution?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Our tool copies the exact underlying PDF page objects without re-rendering or compressing them, preserving 100% of your original vector text, fonts, hyperlinks, and embedded images.",
        },
      },
      {
        "@type": "Question",
        name: "What should I do if my PDF is password-protected and cannot be split?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Encrypted PDFs must be decrypted before page extraction. Run your file through our free Unlock PDF tool first, then upload the unlocked copy here to split it.",
        },
      },
      {
        "@type": "Question",
        name: "How can I split a bulk batch of invoices where each invoice is 2 pages long?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Select the 'Fixed interval' split mode and set the interval to 2 pages. MyToolzy will automatically divide the entire document into sequential 2-page PDF files.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any limit on the number of pages or watermarks on split files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy is 100% free with zero watermarks, no page count caps, and no account registration required.",
        },
      },
      {
        "@type": "Question",
        name: "Does Split PDF work on iPhone, Android, Windows, and Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because the splitter runs directly inside modern web browsers, it works smoothly on mobile phones, tablets, Chromebooks, Macs, and Windows PCs.",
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
            <span className="text-neutral-900 font-medium">Split PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Split PDF Online Free — Extract Pages & Separate Files
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Extract specific pages, split custom page ranges, or separate every
            page of a large PDF into standalone documents. Runs{" "}
            <strong>100% locally in your browser</strong> with zero quality
            loss and instant batch ZIP download.
          </p>

          {/* Interactive Client Tool */}
          <SplitPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Client-Side Processing:</strong> Your PDF
              pages are extracted directly inside your browser memory and never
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
                What Is an Online PDF Splitter and Why Use One?
              </h2>
              <p>
                Large multi-page PDF documents—such as 100-page scanned
                contracts, combined monthly invoices, university textbooks, or
                annual financial statements—are cumbersome to share when the
                recipient only needs two or three specific pages. Sending an
                entire file wastes bandwidth, exposes irrelevant confidential
                pages, and frequently triggers file-size rejection errors on
                email servers and online application portals.
              </p>
              <p className="mt-3">
                Using a fast, browser-based <strong>Split PDF</strong> tool lets
                you extract exact page ranges or divide a bulky document into
                clean, standalone files in seconds. Unlike desktop suites that
                require paid licenses or cloud editors that upload sensitive
                contracts to third-party servers, MyToolzy copies native PDF
                page structures directly in your browser with zero loss in
                typography, vector diagrams, or clickable links.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Custom Page Ranges
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Target exact page intervals such as <code>1-3, 7, 12-15</code>{" "}
                  and choose whether to export each range as its own PDF or
                  combine all picked pages into one clean file.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Split Every Page
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Automatically burst an entire PDF into individual single-page
                  documents and download the whole batch in one organized{" "}
                  <code>.zip</code> archive.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Fixed Page Intervals
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Divide uniform documents—like 2-page shipping labels or
                  3-page client receipts—into equal chunks automatically without
                  typing dozens of ranges manually.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Split a PDF Online Step-by-Step
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your PDF Document:</strong> Drag and drop your{" "}
                  <code>.pdf</code> file into the upload zone above, or click
                  to browse from your computer, phone, or tablet.
                </li>
                <li>
                  <strong>Choose Your Splitting Mode:</strong> Pick{" "}
                  <em>Custom ranges</em> to extract specific sections,{" "}
                  <em>Every page</em> for single-page files, or{" "}
                  <em>Fixed interval</em> for equal page batches.
                </li>
                <li>
                  <strong>Configure Output Options:</strong> If using custom
                  ranges, enter comma-separated numbers (e.g.,{" "}
                  <code>1-4, 9</code>) and decide whether to merge selected
                  pages into a single file.
                </li>
                <li>
                  <strong>Split & Download:</strong> Click{" "}
                  <strong>Split PDF</strong> and save individual files or grab
                  everything at once with <strong>Download all (ZIP)</strong>.
                  If your extracted PDF is still too large for a portal upload,
                  shrink it further using our{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>{" "}
                  tool.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Practical Use Cases for Extracting PDF Pages
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Separating Combined Invoices, Receipts, and E-Commerce
                    Labels
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Accounting exports and marketplace order batches (such as
                    Shopify, Amazon, or eBay bulk label downloads) often bundle
                    dozens of customer invoices into a single PDF. Using{" "}
                    <em>Every page</em> or <em>Fixed interval</em> mode splits
                    them into individual customer files in one click.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Submitting Specific Pages to Job, Visa, & Academic
                    Portals
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Official portals frequently ask for only the signature page
                    of a contract, a single transcript sheet, or specific
                    bank statement pages. Extract only the required pages, trim
                    extra scanner whitespace with{" "}
                    <Link
                      href="/tools/crop-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Crop PDF
                    </Link>
                    , and add your signature via{" "}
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
                    3. Extracting Chapters from E-Books & Research Papers
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Students and researchers can pull individual chapters or
                    reference tables out of large course textbooks for focused
                    reading, or convert an extracted chapter into an editable
                    document using{" "}
                    <Link
                      href="/tools/pdf-to-word"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Word
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Common Mistakes to Avoid When Splitting PDFs
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Uploading Encrypted Files Directly:</strong> If a PDF
                  requires a password to open or blocks page extraction, the
                  splitter cannot read its page tree. Remove the lock first with
                  our{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  tool.
                </li>
                <li>
                  <strong>Confusing Book Page Numbers with PDF Index Numbers:</strong>{" "}
                  A report with a 3-page cover and table of contents means
                  printed “Page 1” is actually PDF page{" "}
                  <code>4</code>. Always check the viewer's page counter
                  before entering ranges.
                </li>
                <li>
                  <strong>Forgetting to Check Merge Mode:</strong> If you enter{" "}
                  <code>1-2, 5-6</code> and want one combined document rather
                  than two separate files, remember to tick the{" "}
                  <em>Combine all selected pages into a single PDF</em> box.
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
                    How do I extract specific pages from a PDF without
                    downloading software?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Upload your PDF into MyToolzy Split PDF, select Custom
                    Ranges mode, enter the page numbers or ranges separated by
                    commas (for example, 1-3, 5, 8-10), and click Split PDF to
                    download the extracted pages immediately.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF files uploaded to any external server when
                    splitting?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All PDF parsing and page extraction run 100%
                    client-side inside your web browser using pdf-lib. Your
                    documents never leave your computer or phone.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I split every page of a multi-page PDF into separate
                    files at once?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Choose the ‘Every page’ split mode to turn
                    every page of your document into an individual PDF file,
                    then click ‘Download all (ZIP)’ to save them in
                    one archive.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I combine multiple non-consecutive page ranges into a
                    single PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. In Custom Ranges mode, enter ranges such as 1-2, 6,
                    10-12 and check the ‘Combine all selected pages into a
                    single PDF’ option before clicking Split PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Will splitting a PDF reduce text sharpness or image
                    resolution?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Our tool copies the exact underlying PDF page objects
                    without re-rendering or compressing them, preserving 100% of
                    your original vector text, fonts, hyperlinks, and embedded
                    images.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What should I do if my PDF is password-protected and cannot
                    be split?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Encrypted PDFs must be decrypted before page extraction. Run
                    your file through our free Unlock PDF tool first, then
                    upload the unlocked copy here to split it.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I split a bulk batch of invoices where each invoice
                    is 2 pages long?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Select the ‘Fixed interval’ split mode and set
                    the interval to 2 pages. MyToolzy will automatically divide
                    the entire document into sequential 2-page PDF files.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any limit on the number of pages or watermarks on
                    split files?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy is 100% free with zero watermarks, no page count
                    caps, and no account registration required.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does Split PDF work on iPhone, Android, Windows, and Mac?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because the splitter runs directly inside modern web
                    browsers, it works smoothly on mobile phones, tablets,
                    Chromebooks, Macs, and Windows PCs.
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
                  href="/tools/crop-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Crop PDF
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
                  href="/tools/pdf-to-image"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Image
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