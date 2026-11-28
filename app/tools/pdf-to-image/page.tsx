import { Metadata } from "next";
import Link from "next/link";
import PdfToImageTool from "./PdfToImageTool";

export const metadata: Metadata = {
  title: "PDF to Image Converter Online Free | Convert PDF to JPG or PNG",
  description:
    "Convert PDF pages into crisp JPG or PNG images online for free. Choose 1.5x, 2.0x, or 3.0x resolution locally in your browser with zero file uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/pdf-to-image",
  },
  openGraph: {
    title: "PDF to Image Converter Online Free - Export PDF Pages as JPG or PNG",
    description:
      "Turn multi-page PDF documents into high-resolution JPG or PNG images directly inside your browser. Fast, private, and 100% client-side.",
    url: "https://www.mytoolzy.online/tools/pdf-to-image",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/pdf-to-image.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online PDF to Image Converter",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF to Image Converter Online Free | MyToolzy",
    description:
      "Convert PDF pages into high-resolution JPG or PNG images locally in your browser.",
    images: ["https://www.mytoolzy.online/og/pdf-to-image.jpg"],
  },
};

export default function PdfToImagePage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online PDF to Image Converter - MyToolzy",
    url: "https://www.mytoolzy.online/tools/pdf-to-image",
    description:
      "Convert PDF pages into JPG or PNG images at 1.5x, 2.0x, or 3.0x resolution locally in your web browser.",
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
        name: "PDF to Image",
        item: "https://www.mytoolzy.online/tools/pdf-to-image",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert a PDF into JPG or PNG images for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or select your PDF file in MyToolzy PDF to Image Converter, pick JPG or PNG along with your desired resolution scale (1.5x, 2.0x, or 3.0x), click Convert PDF to Images, and download any page or all pages.",
        },
      },
      {
        "@type": "Question",
        name: "Are my PDF pages uploaded to any server when converting to images?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All PDF rendering runs 100% locally inside your web browser using PDF.js and HTML5 Canvas. Your PDF documents and converted images never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Should I choose JPG or PNG when converting PDF pages to images?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choose JPG for smaller file sizes and quick sharing on chat, email, or social posts, and choose PNG for crisp lossless clarity on slides, diagrams, charts, or UI mockups.",
        },
      },
      {
        "@type": "Question",
        name: "Which resolution scale should I pick: 1.5x, 2.0x, or 3.0x?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "1.5x HD is great for fast web previews, 2.0x Ultra HD is ideal for presentations and social media graphics, and 3.0x Maximum Quality suits fine print or zoomed-in text and diagrams.",
        },
      },
      {
        "@type": "Question",
        name: "Can I download all converted pages at once?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. After conversion completes, you can download individual pages using each card's button or click Download All Pages to trigger downloads for every page in sequence.",
        },
      },
      {
        "@type": "Question",
        name: "How can I reduce the file size of exported JPG or PNG images for web upload?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Run your exported image through our free Image Compressor tool to shrink byte size while keeping visual quality sharp for websites, stores, or portals.",
        },
      },
      {
        "@type": "Question",
        name: "Can I crop or convert the exported images into another format afterward?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use Image Cropper & Converter to trim margins or change formats, or use Image Resizer to hit exact pixel dimensions.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark or page limit on MyToolzy PDF to Image Converter?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy is 100% free with zero watermarks, no account signup, and no daily conversion limits.",
        },
      },
      {
        "@type": "Question",
        name: "Does PDF to Image Converter work on mobile phones and tablets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because conversion happens directly in your browser, you can convert PDF pages to JPG or PNG on iPhone, Android, Mac, and Windows PCs.",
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
            <span className="text-neutral-900 font-medium">PDF to Image</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            PDF to Image Converter Online Free — Export PDF as JPG or PNG
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Convert every page of a PDF into sharp <strong>JPG or PNG</strong>{" "}
            images at 1.5x, 2.0x, or 3.0x resolution. Runs{" "}
            <strong>100% locally in your browser</strong> with zero server
            uploads and instant page downloads.
          </p>

          {/* Interactive Client Tool */}
          <PdfToImageTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Client-Side Processing:</strong> PDF pages
              are rendered into images directly inside your browser memory and
              never uploaded to any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a PDF to Image Converter and Why Convert PDFs to JPG or
                PNG?
              </h2>
              <p>
                PDFs are designed for document layout and printing, but many
                workflows require standard image files instead. Social media
                posts, slide decks, messaging apps, website galleries, and
                design boards often accept <code>.jpg</code> or{" "}
                <code>.png</code> images far more smoothly than multi-page PDF
                attachments.
              </p>
              <p className="mt-3">
                A browser-based <strong>PDF to Image converter</strong> renders
                each PDF page into a standalone raster image so you can share a
                single slide, insert a chart into a presentation, or preview a
                page visually. Because MyToolzy processes everything client-side
                in your browser, private reports, design drafts, and client
                documents stay completely on your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  JPG & PNG Format Choice
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Export compact <code>.jpg</code> images for fast sharing or
                  crisp <code>.png</code> images when you want lossless pixel
                  detail for charts, slides, and graphics.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  3 Resolution Scales (1.5x–3.0x)
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Pick <strong>1.5x HD</strong> for everyday previews,{" "}
                  <strong>2.0x Ultra HD</strong> for sharp presentations and
                  social feeds, or <strong>3.0x Maximum Quality</strong> for
                  detailed visual inspection.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Single & Batch Page Downloads
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Save individual converted pages right from their preview cards
                  or download every page in sequence with a single click.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Convert PDF Pages to Images in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your PDF File:</strong> Drag and drop your{" "}
                  <code>.pdf</code> file into the dropzone above, or click to
                  browse from your computer or phone.
                </li>
                <li>
                  <strong>Select Image Format & Resolution:</strong> Choose{" "}
                  <em>JPG</em> or <em>PNG</em> and set your preferred render
                  scale (<code>1.5x</code>, <code>2.0x</code>, or{" "}
                  <code>3.0x</code>).
                </li>
                <li>
                  <strong>Convert Pages:</strong> Click{" "}
                  <strong>Convert PDF to Images</strong> and watch the live
                  progress bar as every page renders in your browser.
                </li>
                <li>
                  <strong>Download Your Images:</strong> Download specific pages
                  individually or click <strong>Download All Pages</strong>. Need
                  smaller image files for web upload? Pass them through our{" "}
                  <Link
                    href="/tools/image-compressor"
                    className="text-teal-600 underline font-medium"
                  >
                    Image Compressor
                  </Link>{" "}
                  next.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Common Ways People Use PDF to Image Conversion
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Sharing Presentation Slides, Infographics & Pitch
                    Pages
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Turn individual PDF deck slides into high-resolution PNG or
                    JPG images to embed in articles, send in chat threads, or
                    post on social channels without forcing viewers to open a
                    multi-page PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Preparing Visual Mockups, Banners & Listing Assets
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Export design proofs or catalog pages as images, then trim
                    edges or adjust dimensions using{" "}
                    <Link
                      href="/tools/image-cropper-converter"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Cropper & Converter
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/tools/image-resizer"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Resizer
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Turning Specific Pages into Images or Bundling Back to
                    PDF
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    If you only want images from a few pages of a large file,
                    extract those pages first with{" "}
                    <Link
                      href="/tools/split-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Split PDF
                    </Link>
                    —or bundle edited images back into a document anytime using{" "}
                    <Link
                      href="/tools/jpg-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      JPG to PDF
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Tips for Choosing Format & Resolution
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Use 2.0x Ultra HD as Your Default:</strong> It
                  balances crisp visual clarity with reasonable browser memory
                  usage across most multi-page documents.
                </li>
                <li>
                  <strong>Use 3.0x Only When Needed for Large PDFs:</strong>{" "}
                  3.0x generates very large pixel canvases—great for fine
                  details, though very long PDFs at 3.0x use more device
                  memory.
                </li>
                <li>
                  <strong>Compress Heavy Exports for Fast Loading:</strong> If
                  exported PNGs or 3.0x JPGs are large for web pages or forms,
                  optimize them with{" "}
                  <Link
                    href="/tools/image-compressor"
                    className="text-teal-600 underline font-medium"
                  >
                    Image Compressor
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
                    How do I convert a PDF into JPG or PNG images for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or select your PDF file in MyToolzy PDF to Image
                    Converter, pick JPG or PNG along with your desired
                    resolution scale (1.5x, 2.0x, or 3.0x), click Convert PDF to
                    Images, and download any page or all pages.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my PDF pages uploaded to any server when converting to
                    images?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All PDF rendering runs 100% locally inside your web
                    browser using PDF.js and HTML5 Canvas. Your PDF documents and
                    converted images never leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Should I choose JPG or PNG when converting PDF pages to
                    images?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Choose JPG for smaller file sizes and quick sharing on chat,
                    email, or social posts, and choose PNG for crisp lossless
                    clarity on slides, diagrams, charts, or UI mockups.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which resolution scale should I pick: 1.5x, 2.0x, or 3.0x?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    1.5x HD is great for fast web previews, 2.0x Ultra HD is
                    ideal for presentations and social media graphics, and 3.0x
                    Maximum Quality suits fine print or zoomed-in text and
                    diagrams.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I download all converted pages at once?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. After conversion completes, you can download individual
                    pages using each card's button or click Download All
                    Pages to trigger downloads for every page in sequence.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I reduce the file size of exported JPG or PNG images
                    for web upload?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Run your exported image through our free Image Compressor tool
                    to shrink byte size while keeping visual quality sharp for
                    websites, stores, or portals.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I crop or convert the exported images into another format
                    afterward?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use Image Cropper & Converter to trim margins or
                    change formats, or use Image Resizer to hit exact pixel
                    dimensions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark or page limit on MyToolzy PDF to Image
                    Converter?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy is 100% free with zero watermarks, no account
                    signup, and no daily conversion limits.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does PDF to Image Converter work on mobile phones and
                    tablets?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because conversion happens directly in your browser, you
                    can convert PDF pages to JPG or PNG on iPhone, Android, Mac,
                    and Windows PCs.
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
                  href="/tools/image-compressor"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Compressor
                </Link>
                <Link
                  href="/tools/image-resizer"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Resizer
                </Link>
                <Link
                  href="/tools/image-cropper-converter"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Cropper & Converter
                </Link>
                <Link
                  href="/tools/jpg-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  JPG to PDF
                </Link>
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
                  href="/tools/crop-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Crop PDF
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}