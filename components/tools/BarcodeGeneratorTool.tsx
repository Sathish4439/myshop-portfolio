"use client";

import { useState } from "react";
import { Printer } from "lucide-react";

/** Code 128B lookup patterns (weights for symbols 0-106). */
const CODE128_PATTERNS = [
  "212222","222122","222221","121223","121322","131222","122213","122312","132212","221213",
  "221312","231212","112232","122132","122231","113222","123122","123221","223211","221132",
  "221231","213212","223112","312131","311222","321122","321221","312212","322112","322211",
  "212123","212321","232121","111323","131123","131321","112313","132113","132311","211313",
  "231113","231311","112133","112331","132131","113123","113321","133121","313121","211331",
  "231131","213113","213311","213131","311123","311321","331121","312113","312311","332111",
  "314111","221411","431111","111224","111422","121124","121421","141122","141221","112214",
  "112412","122114","122411","142112","142211","241211","221114","413111","241112","134111",
  "111242","121142","121241","114212","124112","124211","411212","421112","421211","212141",
  "214121","412121","111143","111341","131141","114113","114311","411113","411311","113141",
  "114131","311141","411131","211412","211214","211232","2331112",
];

function encodeCode128B(text: string): number[] {
  const safe = text.replace(/[^\x20-\x7E]/g, "").slice(0, 28) || "MYSHOP-01";
  const codes = [104]; // Start B
  let checksum = 104;
  for (let i = 0; i < safe.length; i++) {
    const val = safe.charCodeAt(i) - 32;
    codes.push(val);
    checksum += val * (i + 1);
  }
  codes.push(checksum % 103);
  codes.push(106); // Stop
  return codes;
}

function Code128Svg({ value }: { value: string }) {
  const codes = encodeCode128B(value);
  const bars: { x: number; w: number }[] = [];
  let x = 10; // Quiet zone

  for (const c of codes) {
    const pattern = CODE128_PATTERNS[c] ?? CODE128_PATTERNS[0];
    for (let idx = 0; idx < pattern.length; idx++) {
      const w = parseInt(pattern[idx], 10) * 2;
      if (idx % 2 === 0) {
        bars.push({ x, w });
      }
      x += w;
    }
  }
  const totalWidth = x + 10;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} 64`}
      className="w-full h-14 mx-auto"
      role="img"
      aria-label={`Code 128 barcode for ${value}`}
    >
      <rect width={totalWidth} height={64} fill="#ffffff" />
      {bars.map((bar, idx) => (
        <rect key={idx} x={bar.x} y={4} width={bar.w} height={54} fill="#0f172a" />
      ))}
    </svg>
  );
}

/** Batch Code 128 Barcode Sticker Generator formatted for A4 thermal / sticker sheets. */
export default function BarcodeGeneratorTool() {
  const [rawLines, setRawLines] = useState(
    "MY-RICE5K, Ponni Rice 5kg, ₹320\nMY-DAL1K, Toor Dal 1kg, ₹160\nMY-SUGAR1K, Loose Sugar 1kg, ₹48\nMY-CAKE01, Fresh Plum Cake, ₹180"
  );
  const [copies, setCopies] = useState(2);

  const parsedLabels = rawLines
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .flatMap((line) => {
      const [code = "SKU-001", name = "", price = ""] = line.split(",").map((s) => s.trim());
      return Array.from({ length: Math.min(20, Math.max(1, copies)) }, (_, idx) => ({
        key: `${code}-${idx}`,
        code,
        name,
        price,
      }));
    });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-9">
            <label htmlFor="barcode-raw-lines" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Enter Labels (One per line: Code, Product Name, Price)
            </label>
            <textarea
              id="barcode-raw-lines"
              rows={4}
              value={rawLines}
              onChange={(e) => setRawLines(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 font-mono text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>
          <div className="md:col-span-3 space-y-3">
            <div>
              <label htmlFor="barcode-copies" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Copies per item
              </label>
              <input
                id="barcode-copies"
                type="number"
                min={1}
                max={20}
                value={copies}
                onChange={(e) => setCopies(parseInt(e.target.value, 10) || 1)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs flex items-center justify-center gap-2 shadow"
            >
              <Printer className="w-4 h-4" />
              <span>Print {parsedLabels.length} Labels (A4)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Printable A4 Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 print:grid-cols-4 print:gap-2">
        {parsedLabels.map((lbl) => (
          <div
            key={lbl.key}
            className="bg-white rounded-2xl p-3 border border-slate-300 text-center space-y-1 break-inside-avoid"
          >
            {lbl.name && (
              <div className="text-[11px] font-black text-slate-900 truncate">{lbl.name}</div>
            )}
            <Code128Svg value={lbl.code} />
            <div className="flex items-center justify-between text-[11px] font-mono px-1">
              <span className="font-bold text-slate-600">{lbl.code}</span>
              {lbl.price && <span className="font-black text-slate-900">{lbl.price}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
