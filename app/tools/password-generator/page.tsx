import { Metadata } from "next";
import Link from "next/link";
import PasswordGeneratorTool from "./PasswordGeneratorTool";

export const metadata: Metadata = {
  title: "Password Generator Online Free | Strong Random Password Maker",
  description:
    "Generate strong, random passwords online for free using Web Crypto API. Customize length (6–64), character types, and exclude look-alike characters locally.",
  alternates: {
    canonical: "https://www.mytoolzy.online/tools/password-generator",
  },
  openGraph: {
    title: "Password Generator Online Free - Strong Random Passwords",
    description:
      "Create high-entropy random passwords for accounts, WiFi, and encrypted PDFs using unbiased cryptographic randomness—100% locally in your browser.",
    url: "https://www.mytoolzy.online/tools/password-generator",
    siteName: "MyToolzy",
    images: [
      {
        url: "https://www.mytoolzy.online/og/password-generator.jpg",
        width: 1200,
        height: 630,
        alt: "MyToolzy Free Online Password Generator",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Password Generator Online Free | MyToolzy",
    description:
      "Generate strong random passwords locally in your browser with zero server storage.",
    images: ["https://www.mytoolzy.online/og/password-generator.jpg"],
  },
};

export default function PasswordGeneratorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Online Password Generator - MyToolzy",
    url: "https://www.mytoolzy.online/tools/password-generator",
    description:
      "Generate strong, unbiased random passwords with custom length, character pools, and optional look-alike character exclusion locally in your browser.",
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
        name: "Password Generator",
        item: "https://www.mytoolzy.online/tools/password-generator",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does MyToolzy generate random passwords securely?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MyToolzy uses the browser's Web Crypto API (crypto.getRandomValues) with unbiased rejection sampling and a Fisher-Yates shuffle, guaranteeing at least one character from every selected character pool.",
        },
      },
      {
        "@type": "Question",
        name: "Are generated passwords sent to or saved on any server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Passwords are created and shuffled 100% locally inside your web browser. Nothing is transmitted over the network or logged on any server.",
        },
      },
      {
        "@type": "Question",
        name: "Why should I exclude look-alike characters (O, 0, l, 1, I)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When typing passwords manually into router admin panels, SSH terminals, WiFi setups, or printed recovery sheets, uppercase O, zero 0, lowercase l, uppercase I, and 1 can easily be confused in certain fonts.",
        },
      },
      {
        "@type": "Question",
        name: "What password length and strength is recommended for important accounts?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For email, banking, hosting, and admin accounts, 16 or more characters combining uppercase letters, lowercase letters, numbers, and symbols provides strong entropy against guessing attacks.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use generated passwords to encrypt PDF documents?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Copy a strong generated password and paste it into our Protect PDF tool to lock sensitive contracts, statements, and reports before sharing.",
        },
      },
      {
        "@type": "Question",
        name: "What does password entropy in bits mean?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Entropy measures unpredictability based on password length and the size of the character set. Higher bit counts mean exponentially more possible combinations for an attacker to guess.",
        },
      },
      {
        "@type": "Question",
        name: "Can I generate a WiFi password and turn it into a QR code?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Generate a strong WiFi password here—ideally with look-alike characters excluded if guests might type it—and generate a guest WiFi QR code with our QR Code Generator.",
        },
      },
      {
        "@type": "Question",
        name: "Why must at least one character type stay selected?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A password requires at least one character set (such as lowercase letters or numbers) to draw characters from. At least one option always stays active so generation never stalls.",
        },
      },
      {
        "@type": "Question",
        name: "Is MyToolzy Password Generator free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. You can generate unlimited passwords free of charge with no signup, no limits, and no server storage.",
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
              Password Generator
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-neutral-900 tracking-tight">
            Password Generator Online Free — Strong Random Passwords
          </h1>
          <p className="text-neutral-600 mb-8 text-base leading-relaxed max-w-3xl">
            Create strong, unbiased random passwords instantly for accounts,
            WiFi networks, and encrypted files. Customize length from 6 to 64
            characters, pick character sets, and generate{" "}
            <strong>100% locally in your browser</strong> with zero server
            storage.
          </p>

          {/* Interactive Client Tool */}
          <PasswordGeneratorTool />

          {/* Client-Side Privacy Banner */}
          <div className="mt-8 p-4 bg-teal-50/60 border border-teal-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-sm text-teal-900">
            <span>
              <strong>100% Client-Side Crypto Generation:</strong> Passwords are
              generated locally in your browser using Web Crypto API and are
              never transmitted to or stored on any server.
            </span>
            <span className="text-neutral-500 text-xs">
              Last updated: November 2026
            </span>
          </div>

          {/* 1200+ Words Comprehensive SEO Article */}
          <article className="mt-14 space-y-10 text-neutral-800 text-base leading-relaxed border-t border-neutral-200 pt-10">
            <section>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">
                What Makes a Strong Password and Why Use a Random Password
                Generator?
              </h2>
              <p>
                Humans naturally gravitate toward familiar patterns when creating
                passwords—names, birth years, repeated words, or keyboard walks
                like <code>qwerty123</code>. Automated credential-stuffing tools
                and dictionary lists test billions of common combinations
                rapidly, making predictable passwords one of the easiest ways an
                account gets compromised.
              </p>
              <p className="mt-3">
                A strong <strong>Password Generator</strong> replaces human
                predictability with high-randomness strings across a wide
                character pool. Because MyToolzy generates every password locally
                inside your browser using cryptographic randomness, your new
                credentials never pass through a third-party server or get logged
                anywhere along the way.
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Unbiased Web Crypto Randomness
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Built on <code>crypto.getRandomValues</code> with rejection
                  sampling to eliminate modulo bias, ensuring every character in
                  your selected pool has a fair, uniform chance of selection.
                </p>
              </div>
              <div className="p-5 border border-neutral-200 rounded-xl bg-neutral-50/60">
                <h3 className="font-bold text-lg text-neutral-900 mb-2">
                  Real-Time Entropy & Strength Meter
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  See exact entropy in bits alongside a clear strength rating as
                  you adjust password length from 6 to 64 characters or toggle
                  character types.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                How to Generate a Strong Password in 4 Steps
              </h2>
              <ol className="list-decimal list-inside space-y-2.5 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Choose Your Length:</strong> Drag the slider anywhere
                  from 6 to 64 characters, or tap a quick preset (12, 16, 24,
                  or 32 characters).
                </li>
                <li>
                  <strong>Select Character Types:</strong> Keep lowercase letters,
                  uppercase letters, numbers, and symbols enabled—or tailor
                  them to match specific site rules.
                </li>
                <li>
                  <strong>Toggle Look-Alike Exclusion if Needed:</strong> Enable{" "}
                  <em>Avoid look-alike characters (O, 0, l, 1, I)</em> when a
                  password may be read aloud or typed manually.
                </li>
                <li>
                  <strong>Refresh or Copy Instantly:</strong> Click the refresh
                  button to roll a new password anytime, or click{" "}
                  <strong>Copy</strong> and save it in your password manager.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                Practical Ways to Use Generated Passwords Every Day
              </h2>
              <div className="space-y-4 text-sm md:text-base">
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    1. Locking Sensitive PDFs Before Sharing
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Need a strong secret to encrypt an agreement, tax sheet, or
                    salary file? Generate a long random password here and apply
                    it with{" "}
                    <Link
                      href="/tools/protect-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Protect PDF
                    </Link>
                    —and if you ever need to remove that password later on an
                    authorized file, use{" "}
                    <Link
                      href="/tools/unlock-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Unlock PDF
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    2. Setting Strong WiFi & Guest Access Credentials
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Create a high-entropy router or guest WiFi key, then share
                    it effortlessly with visitors by generating a scannable WiFi
                    code in our{" "}
                    <Link
                      href="/tools/qr-code-generator"
                      className="text-teal-600 underline font-medium"
                    >
                      QR Code Generator
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">
                    3. Unique Passwords for Every Online Account
                  </h3>
                  <p className="text-neutral-600 mt-1">
                    Using a distinct password per service prevents a breach on
                    one website from putting your email, storefront, or work
                    tools at risk. Store each password inside a password manager
                    or keep team credentials organized in a document you can
                    export via{" "}
                    <Link
                      href="/tools/word-to-pdf"
                      className="text-teal-600 underline font-medium"
                    >
                      Word to PDF
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-neutral-900 mb-3">
                Password Security Habits That Matter Most
              </h2>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-neutral-700">
                <li>
                  <strong>Never Reuse Passwords Across Accounts:</strong> Even a
                  strong password becomes risky if reused on multiple services.
                </li>
                <li>
                  <strong>Prefer Length Over Complex Shortcuts:</strong> A 16- or
                  24-character random password gives far stronger protection than
                  a short 8-character string.
                </li>
                <li>
                  <strong>Pair Strong Passwords with 2FA:</strong> Combine a
                  unique generated password with two-factor authentication
                  whenever available.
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
                    How does MyToolzy generate random passwords securely?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    MyToolzy uses the browsers Web Crypto API
                    (crypto.getRandomValues) with unbiased rejection sampling and
                    a Fisher-Yates shuffle, guaranteeing at least one character
                    from every selected character pool.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Are generated passwords sent to or saved on any server?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    No. Passwords are created and shuffled 100% locally inside
                    your web browser. Nothing is transmitted over the network or
                    logged on any server.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why should I exclude look-alike characters (O, 0, l, 1, I)?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    When typing passwords manually into router admin panels, SSH
                    terminals, WiFi setups, or printed recovery sheets,
                    uppercase O, zero 0, lowercase l, uppercase I, and 1 can
                    easily be confused in certain fonts.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What password length and strength is recommended for important
                    accounts?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    For email, banking, hosting, and admin accounts, 16 or more
                    characters combining uppercase letters, lowercase letters,
                    numbers, and symbols provides strong entropy against guessing
                    attacks.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I use generated passwords to encrypt PDF documents?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Copy a strong generated password and paste it into our
                    Protect PDF tool to lock sensitive contracts, statements, and
                    reports before sharing.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    What does password entropy in bits mean?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Entropy measures unpredictability based on password length and
                    the size of the character set. Higher bit counts mean
                    exponentially more possible combinations for an attacker to
                    guess.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Can I generate a WiFi password and turn it into a QR code?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. Generate a strong WiFi password here—ideally with
                    look-alike characters excluded if guests might type it—and
                    generate a guest WiFi QR code with our QR Code Generator.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Why must at least one character type stay selected?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    A password requires at least one character set (such as
                    lowercase letters or numbers) to draw characters from. At
                    least one option always stays active so generation never
                    stalls.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">
                    Is MyToolzy Password Generator free to use?
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Yes. You can generate unlimited passwords free of charge with
                    no signup, no limits, and no server storage.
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
                Explore Related Security & Utility Tools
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
                  href="/tools/qr-code-generator"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  QR Code Generator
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
                  href="/tools/compress-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Compress PDF
                </Link>
                <Link
                  href="/tools/sign-pdf"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Sign PDF
                </Link>
                <Link
                  href="/tools/image-compressor"
                  className="p-3 border border-neutral-200 rounded-md hover:border-teal-500 hover:text-teal-600 transition font-medium text-center bg-white"
                >
                  Image Compressor
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}