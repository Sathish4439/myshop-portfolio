"use client";

import { useState } from "react";

/** Inclusive / Exclusive Indian GST Calculator with CGST, SGST, and IGST split. */
export default function GstCalculatorTool() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [interState, setInterState] = useState(false);

  const num = parseFloat(amount) || 0;
  const baseValue = mode === "exclusive" ? num : num / (1 + rate / 100);
  const gstTotal = mode === "exclusive" ? (num * rate) / 100 : num - baseValue;
  const totalPayable = baseValue + gstTotal;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div>
          <label htmlFor="gst-calc-amount" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
            Amount (₹)
          </label>
          <input
            id="gst-calc-amount"
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-lg font-black text-slate-900 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            GST Slab
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[0, 5, 12, 18, 28].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`py-2.5 rounded-xl text-xs font-black border transition-all ${
                  rate === r
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400"
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
            Calculation Mode
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode("exclusive")}
              className={`py-3 px-4 rounded-xl text-xs font-black border ${
                mode === "exclusive"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              GST Exclusive (+ Add Tax)
            </button>
            <button
              type="button"
              onClick={() => setMode("inclusive")}
              className={`py-3 px-4 rounded-xl text-xs font-black border ${
                mode === "inclusive"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200"
              }`}
            >
              GST Inclusive (MRP Split)
            </button>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={interState}
            onChange={(e) => setInterState(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600"
          />
          <span>Inter-state supply (show IGST instead of CGST + SGST)</span>
        </label>
      </div>

      <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-emerald-700/40 shadow-xl space-y-4">
        <div className="text-xs font-black uppercase tracking-wider text-emerald-400">
          Tax Calculation Summary
        </div>
        <div className="space-y-3 text-sm font-bold border-b border-slate-700 pb-4">
          <div className="flex justify-between">
            <span className="text-slate-300">Taxable Base Value</span>
            <span className="font-mono">₹{baseValue.toFixed(2)}</span>
          </div>
          {interState ? (
            <div className="flex justify-between">
              <span className="text-slate-300">IGST ({rate}%)</span>
              <span className="font-mono text-emerald-300">₹{gstTotal.toFixed(2)}</span>
            </div>
          ) : (
            <>
              <div className="flex justify-between">
                <span className="text-slate-300">CGST ({rate / 2}%)</span>
                <span className="font-mono text-emerald-300">₹{(gstTotal / 2).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">SGST ({rate / 2}%)</span>
                <span className="font-mono text-emerald-300">₹{(gstTotal / 2).toFixed(2)}</span>
              </div>
            </>
          )}
          <div className="flex justify-between">
            <span className="text-slate-300">Total GST Amount</span>
            <span className="font-mono">₹{gstTotal.toFixed(2)}</span>
          </div>
        </div>
        <div className="flex justify-between items-center pt-1">
          <span className="text-sm font-black uppercase text-slate-300">Gross Invoice Value</span>
          <span className="text-3xl font-black font-mono text-emerald-400">
            ₹{totalPayable.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
