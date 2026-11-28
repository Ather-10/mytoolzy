import { Metadata } from "next";
import Link from "next/link";
import JpgToPdfTool from "./JpgToPdfTool";

export const metadata: Metadata = {
  title: "JPG to PDF Converter Online Free | Convert JPG, PNG & WebP to PDF",
  description:
    "Convert JPG, PNG, and WebP images into a single PDF document online for free. Customize A4 or fit-to-image sizing, orientation, and margins locally.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/jpg-to-pdf",
  },
  openGraph: {
    title: "JPG to PDF Converter Online Free - Combine Images into One PDF",
    description:
      "Turn JPG, PNG, and WebP images into a clean PDF file directly inside your browser. Arrange page order, set margins, and process 100% locally.",
    url: "https://www.mytoolzy.online/tools/jpg-to-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/jpg-to-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online JPG to PDF Converter",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JPG to PDF Converter Online Free | MyToolzy",
    description:
      "Convert JPG, PNG, and WebP images into a PDF locally in your browser.",
    images: ["https://www.mytoolzy.online/og/jpg-to-pdf.jpg"],
  },
};

export default function JpgToPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online JPG to PDF Converter - MyToolzy",
    url: "https://www.mytoolzy.online/tools/jpg-to-pdf",
    description:
      "Convert JPG, PNG, and WebP images into a single PDF document with custom page size, orientation, and margins locally in your browser.",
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
        name: "JPG to PDF",
        item: "https://www.mytoolzy.online/tools/jpg-to-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert JPG, PNG, or WebP images into a PDF for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or select your image files in MyToolzy JPG to PDF Converter, arrange their order, choose Standard A4 or Fit to Image Size along with orientation and margins, click Convert to PDF, and download your file.",
        },
      },
      {
        "@type": "Question",
        name: "Are my images uploaded to any server during conversion?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Conversion runs 100% locally inside your web browser using jsPDF and HTML5 Canvas. Your photos, scans, and graphics never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Standard A4 and Fit to Image Size?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard A4 places each image proportionally inside an A4 page (portrait or landscape), while Fit to Image Size sizes each PDF page directly to match that image's natural dimensions.",
        },
      },
      {
        "@type": "Question",
        name: "Can I reorder images before creating the PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use the left and right arrows on each image card to change its page sequence or remove any unwanted image before converting.",
        },
      },
      {
        "@type": "Question",
        name: "Which image formats are supported?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can combine JPG/JPEG, PNG, and WebP images into a single PDF document.",
        },
      },
      {
        "@type": "Question",
        name: "How can I reduce the size of a large PDF created from many high-res photos?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Converting dozens of full-resolution photos can produce a heavy PDF. Run your output through our Compress PDF tool to shrink file size for email or portal uploads.",
        },
      },
      {
        "@type": "Question",
        name: "Can I compress images before converting them or export PDF pages back to images later?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use Image Compressor beforehand to trim image weight, or use PDF to Image anytime to export PDF pages back into JPG or PNG.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark on the generated PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or branding stamps to your converted PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Does JPG to PDF Converter work on mobile phones?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can select photos from your phone's gallery or camera roll and generate a PDF directly in your mobile browser.",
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
            <span className="text-neutral-900 font-medium">JPG to PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            JPG to PDF Converter Online Free — JPG, PNG & WebP to PDF
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Combine <strong>JPG, PNG, and WebP</strong> images into one clean PDF
            document in your exact page order. Choose A4 or fit-to-image
            sizing, orientation, and margins—processed{" "}
            <strong>100% locally in your browser</strong> with zero file
            uploads.
          </p>

          {/* Interactive Client Tool */}
          <JpgToPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> Images are
              composed into a PDF directly inside your browser memory—nothing is
              uploaded to a server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a JPG to PDF Converter and When Should You Use It?
              </h2>
              <p>
                Sending five or fifteen separate image files for a form
                submission, expense claim, portfolio review, or class assignment
                can get messy fast. Attachments arrive out of order, image
                viewers open each picture in a separate window, and some upload
                portals only accept a single PDF file.
              </p>
              <p className="mt-3">
                A <strong>JPG to PDF converter</strong> brings multiple JPG, PNG,
                and WebP images together into one structured PDF document so
                everything is easy to read, print, archive, and share. Because
                MyToolzy runs completely locally inside your browser, personal
                photos, receipts, ID scans, and client assets stay strictly on
                your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  A4 & Fit-to-Image Modes
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Use <strong>Standard A4</strong> for printable, uniform pages
                  or <strong>Fit to Image Size</strong> to match each page to its
                  original image dimensions.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Orientation & Margin Controls
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Switch A4 pages between Portrait and Landscape and pick{" "}
                  <code>0pt</code>, <code>10pt</code>, or <code>20pt</code>{" "}
                  margins around your images.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Visual Page Ordering
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Preview thumbnails, shift images left or right to change
                  order, or remove any unwanted file before generating the PDF.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Convert Images into a PDF in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your Images:</strong> Drag and drop JPG, PNG, or
                  WebP files into the dropzone above, or click to select
                  multiple files at once.
                </li>
                <li>
                  <strong>Arrange Order & Layout Settings:</strong> Move
                  cards left or right to set your page order, remove any extra
                  image, and choose page size (<em>Standard A4</em> or{" "}
                  <em>Fit to Image Size</em>), orientation, and margin (
                  <code>0pt</code>, <code>10pt</code>, or <code>20pt</code>).
                </li>
                <li>
                  <strong>Convert to PDF:</strong> Click{" "}
                  <strong>Convert to PDF</strong> to build your multi-page PDF
                  locally in your browser.
                </li>
                <li>
                  <strong>Download Your PDF:</strong> Save{" "}
                  <code>images-converted.pdf</code> right away. If you need a
                  smaller file size for email or upload limits, optimize it next
                  using{" "}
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
                Common Reasons to Convert Images into a PDF
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Receipts, Invoices & Reimbursement Packets
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Snap or gather receipts and payment screenshots, arrange them
                    in chronological order, and export a single PDF for expense
                    reporting or bookkeeping.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Handwritten Notes, Sketches & Study Sheets
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Turn phone photos of lecture notes, diagrams, or worksheets
                    into a clean, easy-to-share study PDF—and if you later want
                    individual pages back as images, use{" "}
                    <Link
                      href="/tools/pdf-to-image"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Image
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Portfolios, Lookbooks & Multi-Image Submissions
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Bundle product shots, design samples, or certificates into
                    one PDF. If your images are very large or you want to merge
                    this PDF with another document later, try{" "}
                    <Link
                      href="/tools/image-compressor"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Compressor
                    </Link>{" "}
                    or{" "}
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
                Tips for Clean Image-to-PDF Results
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Pick Standard A4 for Printing:</strong> Standard A4
                  with a <code>10pt</code> or <code>20pt</code> margin gives
                  consistent page dimensions for home or office printers.
                </li>
                <li>
                  <strong>Pick Fit to Image Size for Posters or Wide
                  Screenshots:</strong> Matching page dimensions to natural image
                  size avoids awkward empty bands on tall or wide graphics.
                </li>
                <li>
                  <strong>Compress Heavy Photo PDFs When Needed:</strong>{" "}
                  High-megapixel photos can make a multi-page PDF large—run it
                  through{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>{" "}
                  before uploading.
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
                    How do I convert JPG, PNG, or WebP images into a PDF for
                    free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or select your image files in MyToolzy JPG to PDF
                    Converter, arrange their order, choose Standard A4 or Fit to
                    Image Size along with orientation and margins, click Convert
                    to PDF, and download your file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my images uploaded to any server during conversion?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Conversion runs 100% locally inside your web browser
                    using jsPDF and HTML5 Canvas. Your photos, scans, and
                    graphics never leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What is the difference between Standard A4 and Fit to Image
                    Size?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Standard A4 places each image proportionally inside an A4
                    page (portrait or landscape), while Fit to Image Size sizes
                    each PDF page directly to match that image's natural
                    dimensions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I reorder images before creating the PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use the left and right arrows on each image card to
                    change its page sequence or remove any unwanted image before
                    converting.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which image formats are supported?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can combine JPG/JPEG, PNG, and WebP images into a single
                    PDF document.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I reduce the size of a large PDF created from many
                    high-res photos?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Converting dozens of full-resolution photos can produce a
                    heavy PDF. Run your output through our Compress PDF tool to
                    shrink file size for email or portal uploads.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I compress images before converting them or export PDF
                    pages back to images later?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use Image Compressor beforehand to trim image weight, or
                    use PDF to Image anytime to export PDF pages back into JPG or
                    PNG.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark on the generated PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or branding stamps
                    to your converted PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does JPG to PDF Converter work on mobile phones?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. You can select photos from your phone's gallery or
                    camera roll and generate a PDF directly in your mobile
                    browser.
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
                Explore Related Image & PDF Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <Link
                  href="/tools/pdf-to-image"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Image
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
                  href="/tools/protect-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Protect PDF
                </Link>
                <Link
                  href="/tools/organize-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Organize PDF
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}