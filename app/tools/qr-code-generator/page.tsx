import { Metadata } from "next";
import Link from "next/link";
import QrCodeGeneratorTool from "./QrCodeGeneratorTool";

export const metadata: Metadata = {
  title: "Free Online QR Code Generator | Custom QR with Logo & Colors",
  description:
    "Create custom high-resolution QR codes online for URLs, WiFi networks, text, email, phone numbers, and SMS. Add your brand logo and download PNG or SVG free.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/qr-code-generator",
  },
  openGraph: {
    title: "Free Online QR Code Generator - Custom QR with Logo & WiFi",
    description:
      "Generate static, permanent QR codes for websites, guest WiFi, SMS, and contacts with custom colors and center brand logos—100% client-side in your browser.",
    url: "https://www.mytoolzy.online/tools/qr-code-generator",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/qr-code-generator.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online QR Code Generator",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online QR Code Generator | MyToolzy",
    description:
      "Generate custom QR codes for URLs, WiFi, text, and contacts with logo upload support.",
    images: ["https://www.mytoolzy.online/og/qr-code-generator.jpg"],
  },
};

export default function QrCodeGeneratorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online QR Code Generator - MyToolzy",
    url: "https://www.mytoolzy.online/tools/qr-code-generator",
    description:
      "Create custom QR codes for URLs, WiFi credentials, plain text, email, phone calls, and SMS messages with brand logo embedding and PNG/SVG downloads.",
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
        name: "QR Code Generator",
        item: "https://www.mytoolzy.online/tools/qr-code-generator",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do the QR codes created on MyToolzy ever expire?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy generates static QR codes that encode your URL, WiFi credentials, or text directly into the matrix pattern. They never expire, have zero scan limits, and work forever without any subscription.",
        },
      },
      {
        "@type": "Question",
        name: "Is my WiFi password or personal data sent to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All QR payload formatting, canvas rendering, and logo compositing happen 100% locally inside your web browser. Your WiFi passwords, phone numbers, and links never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "How can I add my company logo to the center of a QR code?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Click Upload Brand Logo in the customization panel and pick a PNG, JPG, or SVG icon. Our generator automatically switches to Level H (30%) error correction so smartphone cameras still scan the QR code reliably.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between PNG and SVG QR code downloads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PNG downloads provide a crisp 1024x1024 high-resolution raster image ready for social media, slides, and websites, while SVG downloads provide infinite-resolution vector paths ideal for large print banners, packaging, and signage.",
        },
      },
      {
        "@type": "Question",
        name: "How does a WiFi QR code let guests connect without typing a password?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A WiFi QR code encodes your network name (SSID), security protocol (WPA/WPA2/WPA3 or WEP), and password in the standard WIFI: string format. When scanned with an iPhone or Android camera, the device prompts to join automatically.",
        },
      },
      {
        "@type": "Question",
        name: "Why is high color contrast important for custom colored QR codes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "QR scanners rely on strong contrast between dark foreground modules and a light background. Using a dark foreground color such as deep teal, navy, or black against a clean white background ensures fast scanning in dim lighting.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use MyToolzy QR codes for commercial menus, flyers, and product packaging?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. All QR codes generated with MyToolzy are 100% free for both personal and commercial print or digital use with zero watermarks.",
        },
      },
      {
        "@type": "Question",
        name: "What is the minimum recommended print size for a QR code?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For close-range scanning on business cards, table tents, or flyers, print your QR code at least 2 cm x 2 cm (0.8 in x 0.8 in) and leave a clean white quiet-zone margin around all four edges.",
        },
      },
      {
        "@type": "Question",
        name: "How do I prepare my brand logo before uploading it to the QR generator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For the cleanest result, crop your logo into a square 1:1 ratio with transparent or white padding using our Image Cropper & Converter before uploading.",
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
              QR Code Generator
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Free Online QR Code Generator — Custom QR with Logo & Colors
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Create permanent, high-resolution <strong>QR codes</strong> for
            website URLs, guest WiFi networks, text notes, emails, phone calls,
            and SMS messages. Customize brand colors, embed your center logo,
            and download print-ready PNG or SVG files{" "}
            <strong>100% locally in your browser</strong>.
          </p>

          {/* Interactive Client Tool */}
          <QrCodeGeneratorTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Client-Side Privacy:</strong> Your WiFi passwords,
              URLs, and contact details are encoded locally inside your
              browser—nothing is sent to or stored on any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a Custom QR Code Generator and How Does It Work?
              </h2>
              <p>
                A Quick Response (QR) code is a two-dimensional matrix barcode
                capable of storing website links, WiFi login credentials,
                contact phone numbers, pre-filled emails, SMS templates, or
                plain text in a compact square grid. Modern iPhone and Android
                cameras decode QR matrices natively in milliseconds without
                requiring any third-party scanner app.
              </p>
              <p className="mt-3">
                Many online QR tools lock basic features behind paid trials or
                route your links through tracking redirects that stop working
                the moment a trial expires. MyToolzy creates genuine{" "}
                <strong>static QR codes</strong> directly inside your web
                browser—meaning your encoded data lives inside the QR pattern
                itself, scans instantaneously with zero redirect latency, and
                never expires.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  6 Ready-to-Use QR Formats
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Switch effortlessly between Website URLs, Instant WiFi
                  Login, Plain Text, Pre-filled Email, One-Tap Phone Call, and
                  SMS templates.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Smart Logo Error Correction
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  When you upload a center brand logo, our encoder automatically
                  boosts Reed-Solomon error correction to Level H (30%) so every
                  scan stays fast and accurate.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Print-Ready 1024px PNG & Vector SVG
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Export crisp 1024×1024 PNGs for digital graphics or infinite
                  vector SVGs for packaging, restaurant menus, storefronts, and
                  large trade-show banners.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Create a Custom QR Code in 4 Simple Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Choose Your QR Type:</strong> Select <em>URL</em>,{" "}
                  <em>WiFi</em>, <em>Text</em>, <em>Email</em>, <em>Phone</em>,
                  or <em>SMS</em> from the category tabs above.
                </li>
                <li>
                  <strong>Enter Your Destination Details:</strong> Type your
                  website link, network SSID and password, or contact number
                  and watch the live QR preview update automatically.
                </li>
                <li>
                  <strong>Customize Brand Color & Center Logo:</strong>{" "}
                  Pick a high-contrast dark foreground color and optionally
                  upload a square company logo or social icon.
                </li>
                <li>
                  <strong>Download PNG or SVG & Test Scan:</strong> Save
                  your QR code in 1024px PNG or vector SVG format, then test it
                  with your phone camera before printing.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Popular Business & Everyday Uses for QR Codes
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Frictionless Guest WiFi Cards for Cafes, Offices &
                    Airbnbs
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Stop spelling out complicated router passwords. Generate a{" "}
                    <strong>WiFi QR code</strong> with your network SSID and
                    WPA/WPA2 password, place it on a desk frame or welcome
                    sheet, and let guests connect with a single camera tap.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. E-Commerce Packaging Inserts, Product Manuals &
                    Reviews
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Print branded URL QR codes on thank-you cards and product
                    boxes to link customers directly to setup videos, warranty
                    registration, or review pages. Need to shrink your QR graphic
                    for web upload? Run it through{" "}
                    <Link
                      href="/tools/image-compressor"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Compressor
                    </Link>{" "}
                    or resize exact pixel dimensions with{" "}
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
                    3. Print Flyers, Restaurant Menus & PDF Brochures
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Convert your downloaded QR PNG into a print-ready sheet
                    using{" "}
                    <Link
                      href="/tools/jpg-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      JPG to PDF
                    </Link>{" "}
                    or prepare a square brand icon beforehand with our{" "}
                    <Link
                      href="/tools/image-cropper-converter"
                      className="text-teal-600 underline font-medium"
                    >
                      Image Cropper & Converter
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                QR Code Design & Printing Best Practices
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Keep Strong Dark-on-Light Contrast:</strong> Always
                  use a dark foreground color (black, dark teal, navy, or
                  charcoal) on a crisp white background. Pastel or yellow QR
                  dots fail to scan under low indoor lighting.
                </li>
                <li>
                  <strong>Preserve the White Quiet-Zone Border:</strong> Do
                  not crop away the white margin surrounding the QR code—camera
                  scanners need that quiet zone to detect the corner finder
                  squares.
                </li>
                <li>
                  <strong>Use Vector SVG for Large-Format Print:</strong> For
                  posters, window decals, and standees, download the{" "}
                  <code>.svg</code> file so edges remain razor-sharp at any
                  physical size.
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
                    Do the QR codes created on MyToolzy ever expire?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy generates static QR codes that encode your URL,
                    WiFi credentials, or text directly into the matrix pattern.
                    They never expire, have zero scan limits, and work forever
                    without any subscription.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is my WiFi password or personal data sent to a server?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All QR payload formatting, canvas rendering, and logo
                    compositing happen 100% locally inside your web browser.
                    Your WiFi passwords, phone numbers, and links never leave
                    your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I add my company logo to the center of a QR code?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Click Upload Brand Logo in the customization panel and pick
                    a PNG, JPG, or SVG icon. Our generator automatically
                    switches to Level H (30%) error correction so smartphone
                    cameras still scan the QR code reliably.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What is the difference between PNG and SVG QR code
                    downloads?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    PNG downloads provide a crisp 1024×1024 high-resolution
                    raster image ready for social media, slides, and websites,
                    while SVG downloads provide infinite-resolution vector paths
                    ideal for large print banners, packaging, and signage.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How does a WiFi QR code let guests connect without typing a
                    password?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    A WiFi QR code encodes your network name (SSID), security
                    protocol (WPA/WPA2/WPA3 or WEP), and password in the
                    standard WIFI: string format. When scanned with an iPhone or
                    Android camera, the device prompts to join automatically.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why is high color contrast important for custom colored QR
                    codes?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    QR scanners rely on strong contrast between dark foreground
                    modules and a light background. Using a dark foreground
                    color such as deep teal, navy, or black against a clean
                    white background ensures fast scanning in dim lighting.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I use MyToolzy QR codes for commercial menus, flyers,
                    and product packaging?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. All QR codes generated with MyToolzy are 100% free for
                    both personal and commercial print or digital use with zero
                    watermarks.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What is the minimum recommended print size for a QR code?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    For close-range scanning on business cards, table tents, or
                    flyers, print your QR code at least 2 cm × 2 cm (0.8 in ×
                    0.8 in) and leave a clean white quiet-zone margin around all
                    four edges.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I prepare my brand logo before uploading it to the QR
                    generator?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    For the cleanest result, crop your logo into a square 1:1
                    ratio with transparent or white padding using our Image
                    Cropper & Converter before uploading.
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
                Related Free Online Tools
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
                  href="/tools/crop-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Crop PDF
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