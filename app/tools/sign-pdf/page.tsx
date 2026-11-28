import { Metadata } from "next";
import Link from "next/link";
import SignPdfTool from "./SignPdfTool";

export const metadata: Metadata = {
  title: "Sign PDF Online Free | Draw, Type or Upload Electronic Signature",
  description:
    "Sign PDF documents online for free. Draw your signature with mouse or touch, type stylized cursive signatures, or upload a transparent company stamp locally in your browser.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/sign-pdf",
  },
  openGraph: {
    title: "Sign PDF Online Free - Add Electronic Signatures & Stamps",
    description:
      "Add handwritten signatures, typed initials, or PNG company stamps to any PDF directly inside your browser. 100% private with zero file uploads.",
    url: "https://www.mytoolzy.online/tools/sign-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/sign-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Sign PDF Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign PDF Online Free | MyToolzy",
    description:
      "Draw, type, or upload signatures and stamps onto PDF documents locally in your browser.",
    images: ["https://www.mytoolzy.online/og/sign-pdf.jpg"],
  },
};

export default function SignPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Sign PDF Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/sign-pdf",
    description:
      "Sign PDF files online by drawing, typing, or uploading an image signature or company stamp locally in your web browser.",
    applicationCategory: "BusinessApplication",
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
        name: "Sign PDF",
        item: "https://www.mytoolzy.online/tools/sign-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are my confidential contracts uploaded to any server when signing a PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All PDF rendering and signature embedding happen 100% locally inside your web browser using pdf-lib and PDF.js. Your legal contracts, NDAs, and signature graphics never leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "What ways can I create a signature in MyToolzy Sign PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can create your signature in three ways: draw it freehand using your mouse, trackpad, or touchscreen; type your full name in calligraphic signature fonts; or upload an existing PNG, JPG, or WebP signature or company stamp image.",
        },
      },
      {
        "@type": "Question",
        name: "Can I add signatures or initials to multiple pages of the same PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use the page navigation controls below the document preview to switch between pages and place signatures, initials, or stamps on as many pages as required before downloading.",
        },
      },
      {
        "@type": "Question",
        name: "Are electronic signatures added to PDFs legally valid?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In most jurisdictions—including under the US ESIGN Act, UETA, and EU eIDAS—standard electronic signatures embedded into PDF contracts, offer letters, and agreements are legally recognized when both parties consent to sign electronically.",
        },
      },
      {
        "@type": "Question",
        name: "Can I upload a transparent PNG company stamp or seal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Switch to the Upload tab in the signature modal and select a transparent PNG image of your rubber stamp, business seal, or scanned handwritten signature to overlay it cleanly onto any page.",
        },
      },
      {
        "@type": "Question",
        name: "Does Sign PDF work on mobile phones and tablets with touchscreens?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our signature drawing pad and PDF placement canvas support full multi-touch gestures so you can draw smooth signatures with your finger or stylus and drag them into position on iPhone, iPad, and Android.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark or limit on how many PDFs I can sign?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy is 100% free with zero watermarks, no page restrictions, and no account signup required.",
        },
      },
      {
        "@type": "Question",
        name: "How do I lock a signed PDF so nobody can edit it afterward?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "After downloading your signed PDF, run it through our free Protect PDF tool to add password encryption and restrict unauthorized modifications.",
        },
      },
      {
        "@type": "Question",
        name: "What if my PDF is currently password-protected and cannot be signed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If your PDF has an open password or permission lock, decrypt it first with our free Unlock PDF tool, then upload the unlocked file here to place your signature.",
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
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
            <span className="text-neutral-900 font-medium">Sign PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Sign PDF Online Free — Add Electronic Signatures & Stamps
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Draw your signature freehand, type calligraphic initials, or upload
            a transparent company stamp onto any PDF document. Runs{" "}
            <strong>100% locally in your browser</strong>—your contracts and
            signatures never touch an external server.
          </p>

          {/* Interactive Client Tool */}
          <SignPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Client-Side Privacy:</strong> Your PDF contracts and
              signatures are rendered and merged directly in your browser
              memory—never uploaded to any cloud server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10 max-w-5xl">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is an Online PDF Signer and Why Use Browser-Based Signing?
              </h2>
              <p>
                Printing a PDF contract just to sign it with a ballpoint pen,
                scanning every page back into your computer, and emailing a
                grainy scan wastes paper, ink, and valuable time. Whether you
                are closing a freelance client proposal, signing an employment
                offer letter, approving a commercial invoice, or executing a
                Non-Disclosure Agreement (NDA), an online{" "}
                <strong>Sign PDF</strong> tool lets you place crisp, permanent
                electronic signatures onto any page in seconds.
              </p>
              <p className="mt-3">
                Unlike subscription e-signature platforms that require account
                registration, enforce monthly document quotas, or upload your
                confidential legal agreements to third-party cloud storage,
                MyToolzy burns your signature directly into the PDF structure
                inside your local web browser.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Draw Handwritten Signatures
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Use your mouse, laptop trackpad, Apple Pencil, or touchscreen
                  finger to sketch a natural wet-ink style signature with custom
                  ink colors and stroke thickness.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Type Calligraphic Signatures
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Type your full name or initials and pick from refined script
                  and handwriting styles in classic black, navy blue, or teal
                  ink.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-base text-neutral-900 mb-2">
                  Upload Company Stamps & Seals
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Import a transparent PNG, JPG, or WebP image of your official
                  company stamp, authorization seal, or scanned signature and
                  resize it to fit any signature box.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Sign a PDF Document Online in 4 Easy Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Upload Your PDF File:</strong> Drag and drop your{" "}
                  <code>.pdf</code> document into the upload zone above, or
                  click to browse from your desktop or mobile device.
                </li>
                <li>
                  <strong>Create Your Signature or Stamp:</strong> Choose{" "}
                  <em>Draw</em> to sketch freehand, <em>Type</em> for a script
                  signature, or <em>Upload</em> to insert an existing PNG/JPG
                  signature or stamp.
                </li>
                <li>
                  <strong>Position & Resize on Any Page:</strong> Drag the
                  signature overlay into the exact signature line, adjust width
                  and height percentages in the sidebar, and use Prev/Next to
                  sign additional pages.
                </li>
                <li>
                  <strong>Apply & Download Signed PDF:</strong> Click{" "}
                  <strong>Apply & Burn Signatures</strong> to embed your
                  signature permanently into the PDF, then download the signed
                  copy immediately.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Common Business & Personal Use Cases for Signing PDFs
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Client Contracts, Freelance Proposals, and NDAs
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Draft your agreement in Word, convert it with our{" "}
                    <Link
                      href="/tools/word-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Word to PDF
                    </Link>{" "}
                    converter, place your signature and company stamp on the
                    execution page, and return a clean, uneditable PDF to your
                    client within minutes.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. HR Offer Letters, Onboarding Forms, and Tax Declarations
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Remote employees and contractors can sign onboarding packets
                    directly from a smartphone or laptop without visiting a
                    print shop. If you only need to extract and sign a single
                    signature sheet from a 40-page packet, use{" "}
                    <Link
                      href="/tools/split-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Split PDF
                    </Link>{" "}
                    first.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Purchase Orders, Delivery Notes, and Certified Invoices
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    E-commerce suppliers, logistics managers, and accounting
                    teams can stamp “Approved” or “Paid”
                    seals alongside authorized signatures onto billing PDFs,
                    then shrink the final document with{" "}
                    <Link
                      href="/tools/compress-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Compress PDF
                    </Link>{" "}
                    before archiving.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Best Practices for Professional PDF Signatures
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Use Dark Blue or Black Ink for Official Forms:</strong>{" "}
                  Navy blue (<code>#1e3a8a</code>) or solid black (
                  <code>#000000</code>) ink offers crisp readability both on
                  screen and when printed on monochrome office printers.
                </li>
                <li>
                  <strong>Prefer Transparent PNGs for Uploaded Stamps:</strong>{" "}
                  When uploading a scanned signature or rubber stamp, use a
                  transparent PNG background so it blends cleanly over lines
                  and form borders without hiding underlying text.
                </li>
                <li>
                  <strong>Protect Signed Agreements Before Sharing:</strong>{" "}
                  Once both parties have signed, secure the final PDF against
                  unauthorized edits using our{" "}
                  <Link
                    href="/tools/protect-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Protect PDF
                  </Link>{" "}
                  tool.
                </li>
                <li>
                  <strong>Unlock Restricted Forms First:</strong> If a form
                  blocks modifications due to owner permissions, run it through{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  before applying your signature.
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
                    Are my confidential contracts uploaded to any server when
                    signing a PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All PDF rendering and signature embedding happen 100%
                    locally inside your web browser using pdf-lib and PDF.js.
                    Your legal contracts, NDAs, and signature graphics never
                    leave your device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What ways can I create a signature in MyToolzy Sign PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can create your signature in three ways: draw it
                    freehand using your mouse, trackpad, or touchscreen; type
                    your full name in calligraphic signature fonts; or upload an
                    existing PNG, JPG, or WebP signature or company stamp image.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I add signatures or initials to multiple pages of the
                    same PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Use the page navigation controls below the document
                    preview to switch between pages and place signatures,
                    initials, or stamps on as many pages as required before
                    downloading.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are electronic signatures added to PDFs legally valid?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    In most jurisdictions—including under the US ESIGN Act,
                    UETA, and EU eIDAS—standard electronic signatures embedded
                    into PDF contracts, offer letters, and agreements are
                    legally recognized when both parties consent to sign
                    electronically.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I upload a transparent PNG company stamp or seal?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Switch to the Upload tab in the signature modal and
                    select a transparent PNG image of your rubber stamp,
                    business seal, or scanned handwritten signature to overlay it
                    cleanly onto any page.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does Sign PDF work on mobile phones and tablets with
                    touchscreens?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Our signature drawing pad and PDF placement canvas
                    support full multi-touch gestures so you can draw smooth
                    signatures with your finger or stylus and drag them into
                    position on iPhone, iPad, and Android.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark or limit on how many PDFs I can sign?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy is 100% free with zero watermarks, no page
                    restrictions, and no account signup required.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How do I lock a signed PDF so nobody can edit it afterward?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    After downloading your signed PDF, run it through our free
                    Protect PDF tool to add password encryption and restrict
                    unauthorized modifications.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if my PDF is currently password-protected and cannot be
                    signed?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    If your PDF has an open password or permission lock, decrypt
                    it first with our free Unlock PDF tool, then upload the
                    unlocked file here to place your signature.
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
                  href="/tools/split-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Split PDF
                </Link>
                <Link
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
                </Link>
                <Link
                  href="/tools/word-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Word to PDF
                </Link>
                <Link
                  href="/tools/pdf-to-word"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Word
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