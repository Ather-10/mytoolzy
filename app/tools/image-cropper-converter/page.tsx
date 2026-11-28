import { Metadata } from "next";
import Link from "next/link";
import ImageCropperConverterTool from "./ImageCropperConverterTool";

export const metadata: Metadata = {
  title:
    "Image Cropper & Format Converter Online Free | Crop & Convert PNG, JPG, WebP, AVIF",
  description:
    "Crop images interactively and convert to PNG, JPG, WebP, or AVIF online for free. Adjust quality and crop area 100% locally in your browser with zero uploads.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/image-cropper-converter",
  },
  openGraph: {
    title: "Image Cropper & Format Converter Online Free - MyToolzy",
    description:
      "Trim image areas with draggable crop handles and convert to PNG, JPG, WebP, or AVIF directly inside your browser. Fast, private, and zero server uploads.",
    url: "https://www.mytoolzy.online/tools/image-cropper-converter",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/image-cropper-converter.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Image Cropper & Format Converter",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Image Cropper & Format Converter Online Free | MyToolzy",
    description:
      "Crop and convert images to PNG, JPG, WebP, or AVIF locally in your browser.",
    images: ["https://www.mytoolzy.online/og/image-cropper-converter.jpg"],
  },
};

export default function ImageCropperConverterPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Image Cropper & Format Converter - MyToolzy",
    url: "https://www.mytoolzy.online/tools/image-cropper-converter",
    description:
      "Crop images interactively with corner handles or percentage inputs and convert to PNG, JPG, WebP, or AVIF locally in your browser.",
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
        name: "Image Cropper & Format Converter",
        item: "https://www.mytoolzy.online/tools/image-cropper-converter",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I crop and convert an image online for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or select an image in MyToolzy Image Cropper & Format Converter, drag the crop box or corner handles (or set percentage width and height), choose PNG, JPG, WebP, or AVIF with quality settings, and click Crop & Convert Image to download.",
        },
      },
      {
        "@type": "Question",
        name: "Are my images uploaded to any server during cropping and conversion?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Cropping and format conversion run 100% locally in your browser using HTML5 Canvas. Your images never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Which image formats can I export with this tool?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can export cropped images as PNG, JPG/JPEG, WebP, or AVIF (depending on your browser's canvas encoding support for AVIF).",
        },
      },
      {
        "@type": "Question",
        name: "Why is there no quality slider when PNG is selected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PNG uses lossless compression in canvas export rather than a lossy percentage quality scale, whereas JPG, WebP, and AVIF allow adjusting quality from 30% to 100%.",
        },
      },
      {
        "@type": "Question",
        name: "How can I change exact pixel dimensions or use social presets instead of cropping?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open Image Resizer to resize images to exact pixel, inch, cm, or mm dimensions using presets or percentage scaling.",
        },
      },
      {
        "@type": "Question",
        name: "How do I reduce file size further after cropping or converting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Run your image through our free Image Compressor tool to optimize file weight for faster web loading or email attachments.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert cropped images into a multi-page PDF document?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Save your cropped images and combine them into a single PDF file using our JPG to PDF converter.",
        },
      },
      {
        "@type": "Question",
        name: "What happens if I enter a width or height percentage that exceeds the image boundary?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The tool automatically keeps your crop selection within the 0%–100% image bounds so no part of the crop box extends outside the photo.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark on cropped or converted images?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or branding stamps to your output images.",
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
            <span className="text-neutral-900 font-medium">
              Image Cropper & Format Converter
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Image Cropper & Format Converter Online Free
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Trim unwanted edges with interactive drag-and-drop handles or
            percentage controls and convert images to{" "}
            <strong>PNG, JPG, WebP, or AVIF</strong>. Processed{" "}
            <strong>100% locally in your browser</strong> with zero file
            uploads.
          </p>

          {/* Interactive Client Tool */}
          <ImageCropperConverterTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> Images are
              cropped and converted locally inside your browser canvas—nothing is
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
                What Is an Image Cropper & Format Converter and Why Use It?
              </h2>
              <p>
                Raw screenshots, camera photos, and downloaded assets often
                include extra borders, UI chrome, or background clutter—and they
                frequently arrive in a format that does not match where you plan
                to use them next. Switching between separate cropping and format
                conversion steps wastes time when you only want a clean,
                properly formatted file.
              </p>
              <p className="mt-3">
                An <strong>Image Cropper & Format Converter</strong> lets you
                frame the exact region of an image and export it directly as{" "}
                <code>PNG</code>, <code>JPG</code>, <code>WebP</code>, or{" "}
                <code>AVIF</code>. Because MyToolzy runs completely inside your
                browser, your photos, mockups, and documents stay private on
                your device from start to finish.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Drag Box + Corner Handles
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Move the selection box freely or pull any of the four corner
                  handles (<code>NW</code>, <code>NE</code>, <code>SW</code>,{" "}
                  <code>SE</code>) to frame your subject cleanly.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  4 Export Formats & Quality Slider
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Convert to <code>PNG</code>, <code>JPG</code>,{" "}
                  <code>WebP</code>, or <code>AVIF</code>, and tune lossy
                  quality from <code>30%</code> to <code>100%</code> when
                  supported.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Exact % Width & Height Inputs
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Fine-tune crop width and height percentages (<code>10%</code>{" "}
                  to <code>100%</code>) right alongside visual dragging.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Crop & Convert an Image in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your Image:</strong> Drop or choose an image in
                  the upload area above to view its natural pixel dimensions and
                  file size.
                </li>
                <li>
                  <strong>Select Your Crop Area:</strong> Drag the crop frame or
                  corner handles—or type exact width and height percentages—to
                  isolate the section you want to keep.
                </li>
                <li>
                  <strong>Pick Output Format & Quality:</strong> Choose{" "}
                  <em>PNG</em>, <em>JPG</em>, <em>WebP</em>, or <em>AVIF</em>,
                  and adjust the quality slider (<code>30%</code>–
                  <code>100%</code>) for lossy formats.
                </li>
                <li>
                  <strong>Crop, Convert & Download:</strong> Click{" "}
                  <strong>Crop & Convert Image</strong>, inspect the
                  converted file size, and download your result. Want to adjust
                  exact pixel dimensions next? Try{" "}
                  <Link
                    href="/tools/image-resizer"
                    className="text-teal-600 underline font-medium"
                  >
                    Image Resizer
                  </Link>
                  .
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Choosing the Right Format & Pairing With Other Tools
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. PNG vs. JPG vs. WebP vs. AVIF
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Choose <strong>PNG</strong> for crisp UI details or
                    transparency, <strong>JPG</strong> for broad photo
                    compatibility, and <strong>WebP</strong> or{" "}
                    <strong>AVIF</strong> for compact modern web delivery. Need
                    even smaller file weights afterward? Run your asset through{" "}
                    <Link
                      href="/tools/image-compressor"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Compressor
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Cropping Scans, Screenshots & Product Photos
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Trim screen margins, isolate key sections of a receipt or
                    diagram, or frame product shots cleanly before bundling
                    pages into a document with{" "}
                    <Link
                      href="/tools/jpg-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      JPG to PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Working With PDF Pages as Images
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    If your source material starts inside a PDF, export pages
                    first with{" "}
                    <Link
                      href="/tools/pdf-to-image"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Image
                    </Link>
                    , then crop and convert the resulting images here.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Practical Tips for Cropping & Format Conversion
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Start From High-Resolution Originals:</strong> Cropping
                  removes outer pixels, so starting with a clear source keeps
                  the cropped region sharp.
                </li>
                <li>
                  <strong>Watch Output File Size When Converting to PNG:</strong>{" "}
                  Lossless PNG exports can sometimes be larger than WebP or
                  high-quality JPG—check the byte size readout before
                  publishing.
                </li>
                <li>
                  <strong>Verify Browser Support for AVIF:</strong> Most modern
                  browsers support AVIF encoding, while some older browsers may
                  fall back to another format or require testing in your target
                  browser.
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
                    How do I crop and convert an image online for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or select an image in MyToolzy Image Cropper &
                    Format Converter, drag the crop box or corner handles (or set
                    percentage width and height), choose PNG, JPG, WebP, or AVIF
                    with quality settings, and click Crop & Convert Image to
                    download.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my images uploaded to any server during cropping and
                    conversion?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Cropping and format conversion run 100% locally in your
                    browser using HTML5 Canvas. Your images never leave your
                    device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which image formats can I export with this tool?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can export cropped images as PNG, JPG/JPEG, WebP, or AVIF
                    (depending on your browser's canvas encoding support for
                    AVIF).
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why is there no quality slider when PNG is selected?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    PNG uses lossless compression in canvas export rather than a
                    lossy percentage quality scale, whereas JPG, WebP, and AVIF
                    allow adjusting quality from 30% to 100%.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I change exact pixel dimensions or use social presets
                    instead of cropping?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Open Image Resizer to resize images to exact pixel, inch, cm,
                    or mm dimensions using presets or percentage scaling.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I reduce file size further after cropping or
                    converting?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Run your image through our free Image Compressor tool to
                    optimize file weight for faster web loading or email
                    attachments.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I convert cropped images into a multi-page PDF document?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Save your cropped images and combine them into a single
                    PDF file using our JPG to PDF converter.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What happens if I enter a width or height percentage that
                    exceeds the image boundary?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    The tool automatically keeps your crop selection within the
                    0%–100% image bounds so no part of the crop box extends
                    outside the photo.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark on cropped or converted images?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or branding stamps
                    to your output images.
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
                  href="/tools/image-resizer"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Resizer
                </Link>
                <Link
                  href="/tools/image-compressor"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Compressor
                </Link>
                <Link
                  href="/tools/jpg-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  JPG to PDF
                </Link>
                <Link
                  href="/tools/pdf-to-image"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Image
                </Link>
                <Link
                  href="/tools/qr-code-generator"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  QR Code Generator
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