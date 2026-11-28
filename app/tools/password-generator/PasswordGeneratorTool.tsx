"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?";
const AMBIGUOUS = /[O0oIl1|]/g;
const LENGTH_PRESETS = [12, 16, 24, 32];

// Unbiased secure random integer in [0, max)
function secureRandomInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

export default function PasswordGeneratorTool() {
  const [length, setLength] = useState<number>(16);
  const [useLower, setUseLower] = useState<boolean>(true);
  const [useUpper, setUseUpper] = useState<boolean>(true);
  const [useNumbers, setUseNumbers] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const buildPools = useCallback(() => {
    const clean = (s: string) =>
      excludeAmbiguous ? s.replace(AMBIGUOUS, "") : s;
    const pools: string[] = [];
    if (useLower) pools.push(clean(LOWER));
    if (useUpper) pools.push(clean(UPPER));
    if (useNumbers) pools.push(clean(NUMBERS));
    if (useSymbols) pools.push(clean(SYMBOLS));
    return pools.filter((p) => p.length > 0);
  }, [useLower, useUpper, useNumbers, useSymbols, excludeAmbiguous]);

  const generate = useCallback(() => {
    const pools = buildPools();
    if (pools.length === 0 || length < 1) {
      setPassword("");
      return;
    }

    const all = pools.join("");
    // Guarantee at least one character from every selected pool when length allows
    const seedChars: string[] = pools
      .slice(0, length)
      .map((p) => p[secureRandomInt(p.length)]);

    while (seedChars.length < length) {
      seedChars.push(all[secureRandomInt(all.length)]);
    }

    // Fisher-Yates shuffle
    for (let i = seedChars.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [seedChars[i], seedChars[j]] = [seedChars[j], seedChars[i]];
    }

    setPassword(seedChars.join(""));
    setCopied(false);
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
  }, [buildPools, length]);

  useEffect(() => {
    generate();
  }, [generate]);

  async function copyPassword() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 1600);
    } catch (err) {
      console.error(err);
    }
  }

  // Strength based on entropy (length x log2 of pool size)
  const poolSize = buildPools().join("").length;
  const entropyBits =
    poolSize > 1 ? Math.round(length * Math.log2(poolSize)) : 0;

  let strengthLabel = "Weak";
  let strengthColor = "bg-red-500";
  let strengthWidth = "25%";
  if (entropyBits >= 100) {
    strengthLabel = "Very strong";
    strengthColor = "bg-teal-600";
    strengthWidth = "100%";
  } else if (entropyBits >= 75) {
    strengthLabel = "Strong";
    strengthColor = "bg-teal-500";
    strengthWidth = "75%";
  } else if (entropyBits >= 50) {
    strengthLabel = "Fair";
    strengthColor = "bg-amber-500";
    strengthWidth = "50%";
  }

  const options = [
    {
      id: "opt-lower",
      label: "Lowercase (a-z)",
      checked: useLower,
      set: setUseLower,
    },
    {
      id: "opt-upper",
      label: "Uppercase (A-Z)",
      checked: useUpper,
      set: setUseUpper,
    },
    {
      id: "opt-numbers",
      label: "Numbers (0-9)",
      checked: useNumbers,
      set: setUseNumbers,
    },
    {
      id: "opt-symbols",
      label: "Symbols (!@#$)",
      checked: useSymbols,
      set: setUseSymbols,
    },
  ];

  function toggleOption(opt: (typeof options)[number]) {
    const selectedCount = options.filter((o) => o.checked).length;
    if (opt.checked && selectedCount <= 1) return;
    opt.set(!opt.checked);
  }

  return (
    <div className="space-y-6">
      {/* Password Display & Strength Card */}
      <div className="border border-neutral-200 rounded-xl p-5 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          <div
            role="status"
            aria-live="polite"
            className="flex-1 font-mono text-lg md:text-xl break-all select-all min-h-[2rem] flex items-center text-neutral-900"
          >
            {password || (
              <span className="text-neutral-400 text-base font-sans">
                Generating secure password...
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={generate}
            aria-label="Generate new password"
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-neutral-300 text-neutral-700 hover:border-teal-500 hover:text-teal-700 transition cursor-pointer shrink-0 bg-white"
          >
            <RefreshCw size={18} />
          </button>
          <button
            type="button"
            onClick={copyPassword}
            disabled={!password}
            aria-label="Copy generated password"
            className="flex items-center gap-2 bg-teal-600 text-white text-sm font-semibold px-4 h-10 rounded-lg hover:bg-teal-700 transition disabled:opacity-50 cursor-pointer shrink-0 shadow-xs"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* Strength & Entropy Meter */}
        <div className="mt-5">
          <div className="flex justify-between text-xs text-neutral-600 mb-1.5">
            <span>
              Strength ·{" "}
              <strong className="text-neutral-800">{entropyBits} bits</strong>{" "}
              entropy
            </span>
            <span className="font-semibold text-neutral-900">
              {strengthLabel}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${strengthColor}`}
              style={{ width: strengthWidth }}
            />
          </div>
        </div>
      </div>

      {/* Controls Card */}
      <div className="border border-neutral-200 rounded-xl p-6 bg-white shadow-sm space-y-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
            <label
              htmlFor="password-length-slider"
              className="font-semibold text-neutral-900"
            >
              Password length
            </label>
            <div className="flex items-center gap-1.5">
              {LENGTH_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setLength(preset)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                    length === preset
                      ? "bg-teal-600 text-white"
                      : "border border-neutral-200 text-neutral-700 hover:border-teal-400 bg-neutral-50"
                  }`}
                >
                  {preset}
                </button>
              ))}
              <span className="ml-1 font-mono font-bold text-teal-700 text-sm">
                {length}
              </span>
            </div>
          </div>
          <input
            id="password-length-slider"
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-neutral-600 mt-1">
            <span>6 chars</span>
            <span>64 chars</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {options.map((opt) => (
            <label
              key={opt.id}
              htmlFor={opt.id}
              className="flex items-center gap-3 text-sm text-neutral-800 cursor-pointer border border-neutral-200 rounded-lg px-4 py-3 hover:border-teal-400 transition bg-neutral-50/40"
            >
              <input
                id={opt.id}
                type="checkbox"
                checked={opt.checked}
                onChange={() => toggleOption(opt)}
                className="accent-teal-600 w-4 h-4 rounded cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>

        <label
          htmlFor="exclude-ambiguous-checkbox"
          className="flex items-center gap-3 text-sm text-neutral-800 cursor-pointer pt-1"
        >
          <input
            id="exclude-ambiguous-checkbox"
            type="checkbox"
            checked={excludeAmbiguous}
            onChange={(e) => setExcludeAmbiguous(e.target.checked)}
            className="accent-teal-600 w-4 h-4 rounded cursor-pointer"
          />
          <span>
            Avoid look-alike characters{" "}
            <span className="text-neutral-600">(O, 0, l, 1, I, |)</span>
          </span>
        </label>
      </div>
    </div>
  );
}