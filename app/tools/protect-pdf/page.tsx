import { Metadata } from "next";
import Link from "next/link";
import ProtectPdfTool from "./ProtectPdfTool";

export const metadata: Metadata = {
  title: "Protect PDF Online Free | Encrypt & Password Protect PDF Files",
  description:
    "Password protect PDF files online for free. Encrypt sensitive contracts, bank statements, and reports locally in your browser with custom open passwords and permissions.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/protect-pdf",
  },
  openGraph: {
    title: "Protect PDF Online Free - Add Password Security to Any PDF",
    description:
      "Lock confidential PDF documents with strong password encryption and print/copy permissions directly in your browser. 100% private with zero file uploads.",
    url: "https://www.mytoolzy.online/tools/protect-pdf",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/protect-pdf.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Protect PDF Tool",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Protect PDF Online Free | MyToolzy",
    description:
      "Encrypt and password-protect PDF files locally in your browser with complete privacy.",
    images: ["https://www.mytoolzy.online/og/protect-pdf.jpg"],
  },
};

export default function ProtectPdfPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Protect PDF Tool - MyToolzy",
    url: "https://www.mytoolzy.online/tools/protect-pdf",
    description:
      "Encrypt PDF documents with a password and configure printing, copying, and editing permissions locally in your web browser.",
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
        name: "Protect PDF",
        item: "https://www.mytoolzy.online/tools/protect-pdf",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are my confidential PDF documents uploaded to a server when encrypting?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All PDF rendering and password encryption run 100% client-side inside your web browser using PDF.js and jsPDF. Neither your document nor your password ever leaves your device.",
        },
      },
      {
        "@type": "Question",
        name: "What happens when someone tries to open a password-protected PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Any PDF viewer—including Chrome, Adobe Acrobat Reader, Apple Preview, and mobile viewers—will immediately display a password prompt and block page rendering until the exact password is entered.",
        },
      },
      {
        "@type": "Question",
        name: "Can I restrict printing or text copying on my protected PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Before encrypting, you can toggle permissions to allow or restrict printing, copying content, and modifying annotations on the output PDF.",
        },
      },
      {
        "@type": "Question",
        name: "What if I forget the password I set on my PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Because MyToolzy processes everything locally in your browser and never stores passwords or files on any server, forgotten passwords cannot be recovered. Always save your password in a trusted password manager.",
        },
      },
      {
        "@type": "Question",
        name: "How can I remove the password from a protected PDF later?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Whenever you need an unrestricted copy, open our free Unlock PDF tool, enter your current password once, and download an unlocked PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Will password-protecting a PDF distort page dimensions or layout?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Our engine preserves each page's exact original point dimensions and orientation (portrait or landscape) while rendering at crisp 2x resolution.",
        },
      },
      {
        "@type": "Question",
        name: "What makes a strong password for sensitive financial or legal PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use at least 10 to 14 characters combining uppercase and lowercase letters, numbers, and special symbols—avoiding predictable strings like birthdays, phone numbers, or sequential digits.",
        },
      },
      {
        "@type": "Question",
        name: "Is there any watermark or subscription required to protect PDFs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. MyToolzy Protect PDF is 100% free with zero watermarks, no file count limits, and no account registration.",
        },
      },
      {
        "@type": "Question",
        name: "Does Protect PDF work on iPhone, Android, Mac, and Windows?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Because encryption happens directly inside modern web browsers, you can password-protect PDFs on mobile phones, tablets, Macs, and Windows PCs without installing desktop software.",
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
            <span className="text-neutral-900 font-medium">Protect PDF</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Protect PDF Online Free — Password Encrypt Your PDF
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Lock sensitive PDF contracts, salary slips, tax records, and client
            proposals with a strong password in seconds. All encryption happens{" "}
            <strong>100% locally in your browser</strong>—your files and
            passwords never leave your device.
          </p>

          {/* Interactive Client Tool */}
          <ProtectPdfTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Local Browser Encryption:</strong> Your PDF file and
              password are processed strictly inside your browser memory and
              are never transmitted to any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Is a PDF Password Protector and Why Should You Encrypt
                Sensitive Files?
              </h2>
              <p>
                Every day, confidential PDFs—such as employment contracts,
                payroll summaries, medical lab reports, identity scans, and
                financial audits—are shared over email, WhatsApp, Slack, and
                cloud drives. An unencrypted PDF can be opened, forwarded, and
                read by anyone who intercepts an email attachment or gains
                access to a shared folder.
              </p>
              <p className="mt-3">
                Using an online <strong>Protect PDF</strong> tool wraps your
                document in password-based encryption so unauthorized recipients
                cannot view its contents without entering your secret key. Unlike
                cloud-based PDF lockers that require you to upload private
                records to an external server first, MyToolzy encrypts every
                page locally inside your web browser—guaranteeing zero server
                exposure.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Document-Open Password Protection
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Requires recipients to enter your chosen password before any
                  PDF reader on Windows, macOS, iOS, or Android can render a
                  single page of the file.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Granular Print, Copy & Edit Controls
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Choose whether authorized viewers are permitted to print
                  physical copies, copy text selections, or annotate forms—or
                  disable permissions for read-only distribution.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Password Protect a PDF Online in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Select Your PDF Document:</strong> Drag and drop your{" "}
                  <code>.pdf</code> file into the upload area above, or click
                  to choose it from your computer or mobile phone.
                </li>
                <li>
                  <strong>Enter a Strong Password:</strong> Type your desired
                  password, check the live strength meter, and click the eye
                  icon if you want to verify spelling before encrypting.
                </li>
                <li>
                  <strong>Configure Document Permissions (Optional):</strong>{" "}
                  Toggle whether recipients can print, copy, or modify the
                  protected PDF.
                </li>
                <li>
                  <strong>Encrypt & Download:</strong> Click{" "}
                  <strong>Protect PDF</strong> to generate your encrypted{" "}
                  <code>-protected.pdf</code> file and share the password via
                  a separate channel (such as SMS or phone call).
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Top Use Cases for Encrypting PDF Documents
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Signed Contracts, NDAs, and Legal Agreements
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    After executing an agreement with our{" "}
                    <Link
                      href="/tools/sign-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Sign PDF
                    </Link>{" "}
                    tool, lock the final signed copy with a password before
                    emailing it to counterparties or archiving it in cloud
                    storage.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. HR Payroll Slips, Tax Forms, and Identity Scans
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Accountants, HR managers, and individuals submitting KYC
                    documents (passports, national IDs, bank statements) can
                    protect files locally before transmission—and if the
                    document is too large for email, shrink it first with{" "}
                    <Link
                      href="/tools/compress-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Compress PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Paid E-Books, Course Handouts, and Proprietary Reports
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Creators and consultants distributing paid research reports
                    or client deliverables can disable printing and copying
                    permissions while sharing unique access passwords with
                    verified buyers. Need to strip sensitive appendices first?
                    Use{" "}
                    <Link
                      href="/tools/remove-pdf-pages"
                      className="text-teal-600 underline font-medium"
                    >
                      Remove PDF Pages
                    </Link>{" "}
                    before locking.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Password Security Best Practices
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Never Send the Password in the Same Email:</strong>{" "}
                  Email the protected PDF attachment first, then send the
                  decryption password over SMS, WhatsApp, or a quick phone call
                  so a compromised inbox cannot unlock both.
                </li>
                <li>
                  <strong>Avoid Predictable Personal Dates:</strong> Combine at
                  least 10 characters with uppercase letters, lowercase letters,
                  numbers, and symbols for strong resistance against brute-force
                  guessing.
                </li>
                <li>
                  <strong>Keep an Unlocked Master Copy Safely:</strong> Store
                  your password in a password manager, or unlock your authorized
                  file anytime using our{" "}
                  <Link
                    href="/tools/unlock-pdf"
                    className="text-teal-600 underline font-medium"
                  >
                    Unlock PDF
                  </Link>{" "}
                  tool.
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
                    Are my confidential PDF documents uploaded to a server when
                    encrypting?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. All PDF rendering and password encryption run 100%
                    client-side inside your web browser using PDF.js and jsPDF.
                    Neither your document nor your password ever leaves your
                    device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What happens when someone tries to open a password-protected
                    PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Any PDF viewer—including Chrome, Adobe Acrobat Reader, Apple
                    Preview, and mobile viewers—will immediately display a
                    password prompt and block page rendering until the exact
                    password is entered.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I restrict printing or text copying on my protected PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Before encrypting, you can toggle permissions to allow
                    or restrict printing, copying content, and modifying
                    annotations on the output PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What if I forget the password I set on my PDF?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Because MyToolzy processes everything locally in your
                    browser and never stores passwords or files on any server,
                    forgotten passwords cannot be recovered. Always save your
                    password in a trusted password manager.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    How can I remove the password from a protected PDF later?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Whenever you need an unrestricted copy, open our free Unlock
                    PDF tool, enter your current password once, and download an
                    unlocked PDF.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Will password-protecting a PDF distort page dimensions or
                    layout?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Our engine preserves each page's exact original
                    point dimensions and orientation (portrait or landscape)
                    while rendering at crisp 2x resolution.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What makes a strong password for sensitive financial or
                    legal PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Use at least 10 to 14 characters combining uppercase and
                    lowercase letters, numbers, and special symbols—avoiding
                    predictable strings like birthdays, phone numbers, or
                    sequential digits.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is there any watermark or subscription required to protect
                    PDFs?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. MyToolzy Protect PDF is 100% free with zero watermarks,
                    no file count limits, and no account registration.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Does Protect PDF work on iPhone, Android, Mac, and Windows?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Because encryption happens directly inside modern web
                    browsers, you can password-protect PDFs on mobile phones,
                    tablets, Macs, and Windows PCs without installing desktop
                    software.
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
                Explore Related PDF & Security Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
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
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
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