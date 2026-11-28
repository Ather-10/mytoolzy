import { Metadata } from "next";
import Link from "next/link";
import ImageResizerTool from "./ImageResizerTool";

export const metadata: Metadata = {
  title: "Image Resizer Online Free | Resize JPG, PNG & WebP by px, in, cm, mm",
  description:
    "Resize JPG, PNG, and WebP images online for free by pixels, inches, cm, or mm. Includes social presets, percentage scaling, DPI options, and local processing.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/image-resizer",
  },
  openGraph: {
    title: "Image Resizer Online Free - Resize Images by Pixels or Print Units",
    description:
      "Change image width and height in px, inches, cm, or mm directly inside your browser. Fast, private, and 100% client-side with zero uploads.",
    url: "https://www.mytoolzy.online/tools/image-resizer",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/image-resizer.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Image Resizer Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Image Resizer Online Free | MyToolzy",
    description:
      "Resize JPG, PNG, and WebP images locally in your browser with zero server uploads.",
    images: ["https://www.mytoolzy.online/og/image-resizer.jpg"],
  },
};

export default function ImageResizerPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Image Resizer - MyToolzy",
    url: "https://www.mytoolzy.online/tools/image-resizer",
    description:
      "Resize JPG, PNG, and WebP images in pixels, inches, centimeters, or millimeters with social presets and percentage scaling locally in your browser.",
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
        name: "Image Resizer",
        item: "https://www.mytoolzy.online/tools/image-resizer",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I resize an image online for free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drop or select a JPG, PNG, or WebP image in MyToolzy Image Resizer, pick a preset, percentage, or enter custom width and height in px, inches, cm, or mm, choose your output format, and download the resized file.",
        },
      },
      {
        "@type": "Question",
        name: "Are my images uploaded to any server when resizing?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All resizing runs 100% locally in your web browser using HTML5 Canvas. Your images never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "How do inches, centimeters, and millimeters convert to pixels?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Physical units convert to pixels using your selected DPI (dots per inch): inches multiply by DPI, centimeters divide by 2.54 and multiply by DPI, and millimeters divide by 25.4 and multiply by DPI.",
        },
      },
      {
        "@type": "Question",
        name: "Should I keep Lock aspect ratio turned on?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Keeping Lock aspect ratio enabled prevents stretching or squishing when changing width or height. Uncheck it only when you intentionally need non-proportional dimensions.",
        },
      },
      {
        "@type": "Question",
        name: "Which DPI setting should I pick for screen vs. print?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use 72 or 96 DPI for web and screen display, 150 DPI for draft prints, and 300 DPI when preparing higher-density print dimensions.",
        },
      },
      {
        "@type": "Question",
        name: "Which output formats does Image Resizer support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can export resized images as JPG, PNG, or WebP.",
        },
      },
      {
        "@type": "Question",
        name: "How can I shrink file size further without changing pixel dimensions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Run your image through our free Image Compressor tool to reduce file weight while keeping its pixel dimensions intact.",
        },
      },
      {
        "@type": "Question",
        name: "Can I crop a specific area of an image instead of stretching or resizing the whole frame?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Open Image Cropper & Converter to trim edges or cut a specific region of your photo or graphic.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark on resized images?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy does not add any watermarks or branding stamps to your downloaded images.",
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
            <span className="text-neutral-900 font-medium">Image Resizer</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Image Resizer Online Free — Resize by Pixels, Inches, cm or mm
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Resize <strong>JPG, PNG, and WebP</strong> images to exact
            dimensions using social presets, percentages, or custom measurements
            in <strong>px, inches, cm, or mm</strong>. Runs{" "}
            <strong>100% locally in your browser</strong> with zero file
            uploads.
          </p>

          {/* Interactive Client Tool */}
          <ImageResizerTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Private Browser Processing:</strong> Images are
              resized directly inside your browser canvas—nothing is uploaded to
              any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is an Image Resizer and When Should You Resize an Image?
              </h2>
              <p>
                Modern cameras, smartphones, and design exports often produce
                images that are far wider or taller than a website slot, form
                upload rule, social media layout, or print sheet expects.
                Oversized pixel dimensions slow down page loads and can trigger
                upload rejections on portals with strict width or height limits.
              </p>
              <p className="mt-3">
                An <strong>Image Resizer</strong> changes the pixel dimensions of
                a raster image—such as a <code>.jpg</code>, <code>.PNG</code>,
                or <code>.webp</code> file—to match your target layout or unit
                measurement. Because MyToolzy resizes images locally inside your
                browser, personal photos, product mockups, and client visuals
                never leave your device.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Social Presets & % Scaling
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Jump straight to ready-made dimensions or scale an image to{" "}
                  <code>25%</code>, <code>50%</code>, <code>75%</code>, or{" "}
                  <code>100%</code> of its original size.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Pixels & Physical Units + DPI
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Enter dimensions in <code>px</code>, <code>in</code>,{" "}
                  <code>cm</code>, or <code>mm</code> and choose{" "}
                  <code>72</code>, <code>96</code>, <code>150</code>, or{" "}
                  <code>300</code> DPI for physical unit conversion.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  JPG, PNG & WebP Export
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Save your resized image in <code>JPG</code>, <code>PNG</code>,
                  or <code>WebP</code> with live dimension and byte-size
                  readouts before downloading.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Resize an Image in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your Image:</strong> Drop or choose a JPG, PNG,
                  or WebP file in the upload box above.
                </li>
                <li>
                  <strong>Pick a Preset, Percentage, or Custom Size:</strong> Tap
                  a preset or percentage shortcut, or enter custom width and
                  height in <code>px</code>, <code>in</code>, <code>cm</code>,
                  or <code>mm</code> (with DPI selection when using physical
                  units).
                </li>
                <li>
                  <strong>Choose Aspect Lock & Output Format:</strong> Keep{" "}
                  <em>Lock aspect ratio</em> checked to avoid distortion, and
                  choose <em>JPG</em>, <em>PNG</em>, or <em>WebP</em>.
                </li>
                <li>
                  <strong>Preview & Download:</strong> Check the output
                  dimensions and file size in the preview card, then click{" "}
                  <strong>Download</strong>. Need smaller byte size for web
                  pages? Run it through{" "}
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
                Practical Ways People Resize Images
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Social Posts, Covers, Thumbnails & Avatars
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Use quick presets for social posts, stories, covers,
                    thumbnails, and profile pictures so your graphics fit layout
                    frames cleanly without awkward auto-scaling.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Print Sizing in Inches, Centimeters & Millimeters
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Switch units to <code>in</code>, <code>cm</code>, or{" "}
                    <code>mm</code> and pick your target DPI (such as{" "}
                    <code>150</code> or <code>300</code>) to see the exact
                    pixel count generated for that physical size.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Cropping, Compressing & Bundling Into PDFs
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Need to trim unwanted edges first? Open{" "}
                    <Link
                      href="/tools/image-cropper-converter"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Cropper & Converter
                    </Link>
                    . Want to turn resized images into a multi-page document or
                    export PDF pages to resize them? Use{" "}
                    <Link
                      href="/tools/jpg-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      JPG to PDF
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/tools/pdf-to-image"
                      className="text-teal-600 underline font-medium"
                    >
                      PDF to Image
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Resizing Tips for Sharp Results
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Avoid Upscaling Small Images Too Far:</strong>{" "}
                  Enlarging a low-resolution image well above its natural
                  dimensions can make edges look soft or pixelated.
                </li>
                <li>
                  <strong>Keep Aspect Ratio Locked by Default:</strong> Changing
                  only one dimension without locking aspect ratio can stretch
                  faces, logos, or text.
                </li>
                <li>
                  <strong>Pair Resizing with Compression for Web Speed:</strong>{" "}
                  Even after shrinking pixel width and height,{" "}
                  <Link
                    href="/tools/image-compressor"
                    className="text-teal-600 underline font-medium"
                  >
                    Image Compressor
                  </Link>{" "}
                  can help trim remaining file weight for faster page loads.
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
                    How do I resize an image online for free?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Drop or select a JPG, PNG, or WebP image in MyToolzy Image
                    Resizer, pick a preset, percentage, or enter custom width
                    and height in px, inches, cm, or mm, choose your output
                    format, and download the resized file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my images uploaded to any server when resizing?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All resizing runs 100% locally in your web browser using
                    HTML5 Canvas. Your images never leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do inches, centimeters, and millimeters convert to
                    pixels?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Physical units convert to pixels using your selected DPI
                    (dots per inch): inches multiply by DPI, centimeters divide
                    by 2.54 and multiply by DPI, and millimeters divide by 25.4
                    and multiply by DPI.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Should I keep Lock aspect ratio turned on?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Keeping Lock aspect ratio enabled prevents stretching or
                    squishing when changing width or height. Uncheck it only
                    when you intentionally need non-proportional dimensions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which DPI setting should I pick for screen vs. print?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Use 72 or 96 DPI for web and screen display, 150 DPI for
                    draft prints, and 300 DPI when preparing higher-density
                    print dimensions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Which output formats does Image Resizer support?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can export resized images as JPG, PNG, or WebP.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I shrink file size further without changing pixel
                    dimensions?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Run your image through our free Image Compressor tool to
                    reduce file weight while keeping its pixel dimensions intact.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I crop a specific area of an image instead of stretching
                    or resizing the whole frame?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Open Image Cropper & Converter to trim edges or cut
                    a specific region of your photo or graphic.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark on resized images?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy does not add any watermarks or branding stamps
                    to your downloaded images.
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
                  href="/tools/image-compressor"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Compressor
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