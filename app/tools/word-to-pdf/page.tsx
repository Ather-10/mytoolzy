import { Metadata } from "next";
import Link from "next/link";
import WordToPdfTool from ".//WordToPdfTool";

export const metadata: Metadata = {
  title: "Free Word to PDF Converter Online | Convert DOC & DOCX to PDF",
  description:
    "Convert Word documents (DOC and DOCX) to high-quality PDF files online for free. Preserve fonts, tables, and page layouts with encrypted transfer and auto-deletion.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/word-to-pdf",
  },
  openGraph: {
    title: "Free Word to PDF Converter Online - DOC & DOCX to PDF",
    description:
      "Turn Microsoft Word files into universal, print-ready PDFs in seconds. Free online DOC and DOCX to PDF converter with zero watermarks.",
    url: "https://www.mytoolzy.online/tools/word-to-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/word-to-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Word to PDF Converter Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Word to PDF Converter Online | MyToolzy",
    description:
      "Convert DOC and DOCX files to PDF online with exact layout preservation.",
    images: ["https://www.mytoolzy.online/og/word-to-pdf.jpg"],
  },
};

export default function WordToPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Word to PDF Converter - MyToolzy",
    url: "https://www.mytoolzy.online/tools/word-to-pdf",
    description:
      "Convert Microsoft Word (.doc and .docx) files into clean, fixed-layout PDF documents online for free.",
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
        name: "Word to PDF",
        item: "https://www.mytoolzy.online/tools/word-to-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Will my Word formatting, fonts, and tables stay intact after converting to PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our Word to PDF engine preserves paragraph spacing, embedded fonts, margins, headers, footers, and complex tables so your PDF looks identical to the original document.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between DOC and DOCX files?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "DOC is the legacy binary format used by Microsoft Word 97–2003, while DOCX is the modern XML-based format introduced in Word 2007. Both formats are fully supported by our converter.",
        },
      },
      {
        "@type": "Question",
        name: "Are my uploaded Word documents stored on your servers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Your document is transmitted over an encrypted HTTPS connection to our conversion partner (CloudConvert) strictly for rendering the PDF and is automatically deleted right after processing.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert a Word resume or CV to PDF for job applications?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, converting your resume from DOCX to PDF is the safest way to apply on job portals and email recruiters, ensuring your layout never shifts on Windows, Mac, or mobile screens.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark added to my converted PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Every PDF created with MyToolzy is 100% watermark-free and ready for professional, academic, or commercial use.",
        },
      },
      {
        "@type": "Question",
        name: "What is the maximum file size for Word to PDF conversion?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can upload DOC or DOCX documents up to 25 MB per file, which easily covers multi-page reports, dissertations, and illustrated proposals.",
        },
      },
      {
        "@type": "Question",
        name: "How can I reduce the file size of my PDF after converting from Word?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If your Word document contained high-resolution images and produced a large PDF, you can run the output file through our free Compress PDF tool to shrink its size for email or portal uploads.",
        },
      },
      {
        "@type": "Question",
        name: "Can I convert a PDF back into an editable Word document later?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Whenever you need to edit text again, use our PDF to Word converter to turn your PDF back into an editable DOCX file.",
        },
      },
      {
        "@type": "Question",
        name: "Does this Word to PDF converter work on mobile phones and Macs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because conversion happens in the cloud without requiring Microsoft Office installed locally, it works seamlessly on iPhone, Android, macOS, Windows, and Linux browsers.",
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
            <span className="text-neutral-900 font-medium">Word to PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Free Word to PDF Converter Online
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Convert Microsoft Word documents (<strong>.doc</strong> and{" "}
            <strong>.docx</strong>) into clean, fixed-layout PDF files in
            seconds. Lock in your fonts, margins, and tables so your document
            opens identically on every phone, tablet, and computer.
          </p>

          {/* Interactive Client Tool */}
          <WordToPdfTool />

          {/* Honest Processing & Security Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>Encrypted Cloud Processing:</strong> Files are sent over
              HTTPS to our conversion partner (CloudConvert) strictly to render
              your PDF and are automatically deleted after processing. See our{" "}
              <Link href="/privacy" className="underline font-medium">
                Privacy Policy
              </Link>
              .
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a Word to PDF Converter and Why Does It Matter?
              </h2>
              <p>
                Microsoft Word is the global standard for drafting reports,
                academic essays, business proposals, contracts, and resumes.
                However, sharing raw <strong>.doc</strong> or{" "}
                <strong>.docx</strong> files directly often leads to broken
                formatting. When a recipient opens your Word document on a
                different operating system, an older version of Office, or a
                mobile viewer without your installed fonts, page breaks shift,
                tables overflow, and bullet lists lose alignment.
              </p>
              <p className="mt-3">
                Converting <strong>Word to PDF</strong> (Portable Document
                Format) solves this problem permanently. A PDF freezes every
                character, vector graphic, margin, and page boundary into a
                self-contained digital snapshot. Whether your file is opened on
                Windows, macOS, iOS, Android, or inside a web browser, it looks
                exact to the millimeter.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  DOC vs. DOCX: Full Compatibility
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Legacy <strong>.doc</strong> files use a binary structure
                  common in pre-2007 Word installations and older government
                  templates, whereas <strong>.docx</strong> uses compressed
                  Open XML for sharper styling and smaller file footprints. Our
                  converter handles both formats seamlessly without requiring
                  desktop software.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Zero Watermarks & Print-Ready Output
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Many free online converters stamp promotional banners onto the
                  margins of your documents. MyToolzy generates clean,
                  unbranded PDF files that you can immediately submit to
                  universities, clients, HR departments, or print shops.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Convert Word to PDF Online in 4 Simple Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your Word File:</strong> Drag and drop your{" "}
                  <code>.doc</code> or <code>.docx</code> file into the upload
                  box above, or click to browse from your device.
                </li>
                <li>
                  <strong>Automatic Secure Upload:</strong> Your document is
                  transmitted over an encrypted connection to our high-fidelity
                  rendering engine.
                </li>
                <li>
                  <strong>Layout & Font Rendering:</strong> Within seconds,
                  headings, embedded images, page numbers, and tables are
                  compiled into a standard PDF structure.
                </li>
                <li>
                  <strong>Download Your PDF:</strong> Click the green{" "}
                  <strong>Download PDF</strong> button to save your file. Need
                  to shrink the output file size for an upload portal? Run it
                  through our{" "}
                  <Link
                    href="/tools/compress-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Compress PDF
                  </Link>{" "}
                  tool right away.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Top Real-World Use Cases for DOC to PDF Conversion
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Resumes, CVs, and Job Portals
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Recruiters and Applicant Tracking Systems (ATS) overwhelmingly
                    prefer PDF resumes because custom columns, skill bars, and
                    section headers stay intact. Exporting your CV from Word to
                    PDF prevents accidental edits by third parties and keeps
                    your layout crisp on mobile screens.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. E-Commerce Invoices, Quotes, and Packing Slips
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Online sellers on Shopify, Etsy, and eBay frequently draft
                    custom invoices, wholesale catalogs, and supplier agreements
                    in Word. Converting those drafts into PDF creates
                    professional, uneditable billing records ready to email to
                    customers.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Legal Contracts, NDAs, and Digital Signing
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Before sending a contract for approval, convert the Word
                    draft to PDF so clauses cannot be silently altered. You can
                    then add your signature using our{" "}
                    <Link
                      href="/tools/sign-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Sign PDF
                    </Link>{" "}
                    tool or lock confidential agreements with a password via{" "}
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
                    4. University Assignments, Theses, and Government Forms
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Academic portals, scholarship applications, and official
                    attestation systems strictly mandate PDF submissions so
                    citations, mathematical equations, and page counts remain
                    standardized across evaluators.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Best Settings & Common Mistakes to Avoid Before Converting
              </h2>
              <p className="text-neutral-700 mb-3">
                To achieve publication-grade PDF output from your Word file,
                keep these best practices in mind:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Use Standard or Embedded Fonts:</strong> Stick to
                  widely supported fonts (Calibri, Arial, Times New Roman,
                  Georgia, Inter, Roboto) or enable font embedding inside Word
                  so custom typography renders accurately.
                </li>
                <li>
                  <strong>Check Page Breaks & Margins:</strong> Use explicit
                  page breaks (<code>Ctrl + Enter</code>) instead of pressing
                  the Enter key repeatedly, which prevents awkward blank half-pages
                  in the exported PDF.
                </li>
                <li>
                  <strong>Optimize Heavy Photos First:</strong> If your Word
                  report includes 10+ raw camera photos, pre-optimize them with
                  our{" "}
                  <Link
                    href="/tools/image-compressor"
                    className="text-teal-600 underline font-medium"
                  >
                    Image Compressor
                  </Link>{" "}
                  so the final PDF stays lightweight and easy to email.
                </li>
                <li>
                  <strong>Keep an Editable Copy:</strong> Always save your
                  original <code>.docx</code> file if you plan to make future
                  revisions—or use our{" "}
                  <Link
                    href="/tools/pdf-to-word"
                    className="text-teal-600 underline font-medium"
                  >
                    PDF to Word
                  </Link>{" "}
                  converter whenever you need to convert it back.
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
                    Will my Word formatting, fonts, and tables stay intact after
                    converting to PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Our Word to PDF engine preserves paragraph spacing,
                    embedded fonts, margins, headers, footers, and complex
                    tables so your PDF looks identical to the original document.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What is the difference between DOC and DOCX files?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    DOC is the legacy binary format used by Microsoft Word
                    97–2003, while DOCX is the modern XML-based format
                    introduced in Word 2007. Both formats are fully supported by
                    our converter.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are my uploaded Word documents stored on your servers?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Your document is transmitted over an encrypted HTTPS
                    connection to our conversion partner (CloudConvert) strictly
                    for rendering the PDF and is automatically deleted right
                    after processing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I convert a Word resume or CV to PDF for job
                    applications?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes, converting your resume from DOCX to PDF is the safest
                    way to apply on job portals and email recruiters, ensuring
                    your layout never shifts on Windows, Mac, or mobile screens.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark added to my converted PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Every PDF created with MyToolzy is 100% watermark-free
                    and ready for professional, academic, or commercial use.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What is the maximum file size for Word to PDF conversion?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    You can upload DOC or DOCX documents up to 25 MB per file,
                    which easily covers multi-page reports, dissertations, and
                    illustrated proposals.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I reduce the file size of my PDF after converting
                    from Word?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    If your Word document contained high-resolution images and
                    produced a large PDF, you can run the output file through
                    our free Compress PDF tool to shrink its size for email or
                    portal uploads.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I convert a PDF back into an editable Word document
                    later?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Whenever you need to edit text again, use our PDF to
                    Word converter to turn your PDF back into an editable DOCX
                    file.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does this Word to PDF converter work on mobile phones and
                    Macs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because conversion happens in the cloud without
                    requiring Microsoft Office installed locally, it works
                    seamlessly on iPhone, Android, macOS, Windows, and Linux
                    browsers.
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
                  href="/tools/pdf-to-word"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  PDF to Word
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
                  href="/tools/crop-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Crop PDF
                </Link>
                <Link
                  href="/tools/jpg-to-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  JPG to PDF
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