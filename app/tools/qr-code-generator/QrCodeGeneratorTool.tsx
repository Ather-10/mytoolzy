"use client";

import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import {
  QrCode,
  Download,
  Upload,
  X,
  Link2,
  Wifi,
  FileText,
  Mail,
  Phone,
  MessageSquare,
  AlertTriangle,
} from "lucide-react";

type Tab = "url" | "wifi" | "text" | "email" | "phone" | "sms";

const TABS: { id: Tab; label: string; Icon: typeof Link2 }[] = [
  { id: "url", label: "URL", Icon: Link2 },
  { id: "wifi", label: "WiFi", Icon: Wifi },
  { id: "text", label: "Text", Icon: FileText },
  { id: "email", label: "Email", Icon: Mail },
  { id: "phone", label: "Phone", Icon: Phone },
  { id: "sms", label: "SMS", Icon: MessageSquare },
];

const COLOR_PRESETS = [
  { name: "Teal", hex: "#0d9488" },
  { name: "Black", hex: "#0f172a" },
  { name: "Navy", hex: "#1e3a8a" },
  { name: "Emerald", hex: "#047857" },
  { name: "Crimson", hex: "#b91c1c" },
];

/**
 * Escapes special characters (\ ; , : ") per the standard WiFi QR payload spec.
 */
function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

/**
 * Estimates relative luminance (0..1) of a #RRGGBB hex color to warn if too light to scan.
 */
function isLowContrastHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.55;
}

export default function QrCodeGeneratorTool() {
  const [tab, setTab] = useState<Tab>("url");

  // Field states
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [smsPhone, setSmsPhone] = useState("");
  const [smsMessage, setSmsMessage] = useState("");
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPassword, setWifiPassword] = useState("");
  const [wifiEncryption, setWifiEncryption] = useState("WPA");

  const [color, setColor] = useState("#0d9488");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [qrSvg, setQrSvg] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  function buildPayload(): string {
    switch (tab) {
      case "text":
        return text;
      case "url": {
        const trimmed = url.trim();
        if (!trimmed) return "";
        return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      }
      case "email": {
        const trimmed = email.trim();
        if (!trimmed) return "";
        return `mailto:${trimmed}${
          emailSubject ? `?subject=${encodeURIComponent(emailSubject)}` : ""
        }`;
      }
      case "phone":
        return phone.trim() ? `tel:${phone.trim()}` : "";
      case "sms":
        return smsPhone.trim() ? `SMSTO:${smsPhone.trim()}:${smsMessage}` : "";
      case "wifi": {
        const ssid = wifiSsid.trim();
        if (!ssid) return "";
        const passPart =
          wifiEncryption === "nopass"
            ? ""
            : `P:${escapeWifiField(wifiPassword)};`;
        return `WIFI:T:${wifiEncryption};S:${escapeWifiField(ssid)};${passPart};`;
      }
      default:
        return "";
    }
  }

  const payload = buildPayload();
  const lowContrast = isLowContrastHex(color);

  useEffect(() => {
    if (!payload.trim()) {
      setQrUrl(null);
      setQrSvg(null);
      return;
    }

    let cancelled = false;
    const errorLevel = logoUrl ? "H" : "M";

    // Generate crisp SVG string
    QRCode.toString(payload, {
      type: "svg",
      margin: 2,
      color: { dark: color, light: "#ffffff" },
      errorCorrectionLevel: errorLevel,
    })
      .then((svgMarkup) => {
        if (!cancelled) setQrSvg(svgMarkup);
      })
      .catch((err) => console.error(err));

    // Generate high-res 1024px PNG (with optional centered logo)
    QRCode.toDataURL(payload, {
      width: 1024,
      margin: 2,
      color: { dark: color, light: "#ffffff" },
      errorCorrectionLevel: errorLevel,
    })
      .then((baseUrl) => {
        if (cancelled) return;
        if (!logoUrl) {
          setQrUrl(baseUrl);
          return;
        }
        const canvas = document.createElement("canvas");
        const size = 1024;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const qrImg = new Image();
        qrImg.onload = () => {
          if (cancelled) return;
          ctx.drawImage(qrImg, 0, 0, size, size);
          const logoImg = new Image();
          logoImg.onload = () => {
            if (cancelled) return;
            const logoSize = size * 0.22;
            const pos = (size - logoSize) / 2;
            const pad = 16;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(
              pos - pad,
              pos - pad,
              logoSize + pad * 2,
              logoSize + pad * 2
            );
            ctx.drawImage(logoImg, pos, pos, logoSize, logoSize);
            setQrUrl(canvas.toDataURL("image/png"));
          };
          logoImg.src = logoUrl;
        };
        qrImg.src = baseUrl;
      })
      .catch((err) => console.error(err));

    return () => {
      cancelled = true;
    };
  }, [payload, color, logoUrl]);

  function downloadPNG() {
    if (!qrUrl) return;
    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = `mytoolzy-${tab}-qrcode.png`;
    a.click();
  }

  function downloadSVG() {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = `mytoolzy-${tab}-qrcode.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  function handleLogoUpload(selectedFile: File) {
    if (!selectedFile.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => setLogoUrl(e.target?.result as string);
    reader.readAsDataURL(selectedFile);
  }

  const inputClass =
    "w-full border border-neutral-300 rounded-lg p-3 text-sm text-neutral-900 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 bg-white";

  return (
    <div className="space-y-6">
      {/* Type Tabs */}
      <div
        role="tablist"
        aria-label="Select QR code content type"
        className="flex flex-wrap gap-2"
      >
        {TABS.map(({ id, label, Icon }) => {
          const isActive = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-teal-600 text-white shadow-xs"
                  : "border border-neutral-200 text-neutral-700 hover:border-teal-500 bg-white"
              }`}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input Fields */}
        <div className="space-y-4 border border-neutral-200 rounded-xl p-6 bg-white shadow-sm">
          {tab === "url" && (
            <div>
              <label
                htmlFor="qr-url-input"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Website URL
              </label>
              <input
                id="qr-url-input"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className={inputClass}
              />
            </div>
          )}

          {tab === "wifi" && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="qr-wifi-ssid"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Network Name (SSID)
                </label>
                <input
                  id="qr-wifi-ssid"
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  placeholder="MyGuestWiFi"
                  className={inputClass}
                />
              </div>
              {wifiEncryption !== "nopass" && (
                <div>
                  <label
                    htmlFor="qr-wifi-pass"
                    className="block text-xs font-semibold text-neutral-800 mb-1.5"
                  >
                    WiFi Password
                  </label>
                  <input
                    id="qr-wifi-pass"
                    type="text"
                    value={wifiPassword}
                    onChange={(e) => setWifiPassword(e.target.value)}
                    placeholder="Enter network password"
                    className={inputClass}
                  />
                </div>
              )}
              <div>
                <label
                  htmlFor="qr-wifi-enc"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Network Security Type
                </label>
                <select
                  id="qr-wifi-enc"
                  value={wifiEncryption}
                  onChange={(e) => setWifiEncryption(e.target.value)}
                  className={inputClass}
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Unencrypted (Open Network)</option>
                </select>
              </div>
            </div>
          )}

          {tab === "text" && (
            <div>
              <label
                htmlFor="qr-text-input"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Text Content
              </label>
              <textarea
                id="qr-text-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter any text message, coupon code, or instructions..."
                rows={4}
                className={inputClass}
              />
            </div>
          )}

          {tab === "email" && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="qr-email-input"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="qr-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="qr-email-subject"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Email Subject (Optional)
                </label>
                <input
                  id="qr-email-subject"
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="e.g. Inquiry regarding services"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {tab === "phone" && (
            <div>
              <label
                htmlFor="qr-phone-input"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="qr-phone-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 234 567 8900"
                className={inputClass}
              />
            </div>
          )}

          {tab === "sms" && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="qr-sms-phone"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  Recipient Phone Number
                </label>
                <input
                  id="qr-sms-phone"
                  type="tel"
                  value={smsPhone}
                  onChange={(e) => setSmsPhone(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="qr-sms-msg"
                  className="block text-xs font-semibold text-neutral-800 mb-1.5"
                >
                  SMS Message (Optional)
                </label>
                <textarea
                  id="qr-sms-msg"
                  value={smsMessage}
                  onChange={(e) => setSmsMessage(e.target.value)}
                  rows={3}
                  placeholder="Pre-defined SMS message text..."
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* QR Customization Options */}
          <div className="pt-4 border-t border-neutral-100 space-y-4">
            <div>
              <label
                htmlFor="qr-color-picker"
                className="block text-xs font-semibold text-neutral-800 mb-1.5"
              >
                QR Foreground Color
              </label>
              <div className="flex items-center gap-2.5 flex-wrap">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.hex}
                    type="button"
                    aria-label={`Set QR color to ${preset.name}`}
                    onClick={() => setColor(preset.hex)}
                    style={{ backgroundColor: preset.hex }}
                    className={`w-6 h-6 rounded-full border border-neutral-300 transition cursor-pointer ${
                      color.toLowerCase() === preset.hex
                        ? "ring-2 ring-teal-600 ring-offset-1 scale-110"
                        : ""
                    }`}
                  />
                ))}
                <input
                  id="qr-color-picker"
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer border border-neutral-300 bg-white"
                />
                <span className="text-xs font-mono text-neutral-700">
                  {color.toUpperCase()}
                </span>
              </div>
              {lowContrast && (
                <p className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-2.5 py-1.5 flex items-center gap-1.5">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>
                    Light colors may fail to scan—pick a darker shade for best
                    contrast.
                  </span>
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs font-semibold text-neutral-800 mb-1.5">
                Center Brand Logo (Optional)
              </span>
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  type="button"
                  onClick={() => logoInputRef.current?.click()}
                  className="border border-neutral-300 text-neutral-800 rounded-lg px-3.5 py-2 text-xs font-medium hover:border-teal-500 hover:text-teal-700 transition bg-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload size={14} />
                  <span>
                    {logoUrl ? "Change Custom Logo" : "Upload Brand Logo"}
                  </span>
                </button>
                {logoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setLogoUrl(null);
                      if (logoInputRef.current) logoInputRef.current.value = "";
                    }}
                    className="text-xs text-red-600 hover:underline flex items-center gap-1 cursor-pointer font-medium"
                  >
                    <X size={13} />
                    <span>Remove Logo</span>
                  </button>
                )}
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] && handleLogoUpload(e.target.files[0])
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: QR Code Live Preview */}
        <div className="flex flex-col items-center justify-center border border-neutral-200 rounded-xl p-6 min-h-[340px] bg-neutral-50/70 shadow-sm">
          {qrUrl ? (
            <>
              <div className="p-4 bg-white rounded-xl shadow-sm border border-neutral-200 mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrUrl}
                  alt={`Generated ${tab.toUpperCase()} QR Code`}
                  className="w-52 h-52 block"
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  onClick={downloadPNG}
                  className="bg-teal-600 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition cursor-pointer shadow-sm flex items-center gap-1.5"
                >
                  <Download size={15} />
                  <span>Download PNG (1024px)</span>
                </button>
                {qrSvg && !logoUrl && (
                  <button
                    type="button"
                    onClick={downloadSVG}
                    className="border border-teal-600 text-teal-700 bg-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-teal-50 transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Download size={15} />
                    <span>Vector SVG</span>
                  </button>
                )}
              </div>
              {logoUrl && (
                <p className="text-[11px] text-neutral-600 mt-2.5 text-center">
                  High Error Correction (Level H) enabled for logo readability.
                </p>
              )}
            </>
          ) : (
            <div className="text-center p-6 text-neutral-600 max-w-xs">
              <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto mb-3">
                <QrCode size={22} />
              </div>
              <p className="text-sm font-semibold text-neutral-800 mb-1">
                Live QR Preview
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Enter a URL, WiFi network, or message on the left to generate
                your custom QR code instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}