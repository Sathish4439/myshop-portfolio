"use client";

import { useState } from "react";
import { Plus, Trash2, Printer, RotateCcw } from "lucide-react";

interface LineItem {
  id: number;
  name: string;
  hsn: string;
  qty: number;
  unit: string;
  rate: number;
  gstPct: number;
}

interface InvoiceBuilderToolProps {
  mode: "gst" | "kirana";
}

function numberToIndianWords(num: number): string {
  const rounded = Math.round(num);
  if (rounded === 0) return "Rupees Zero Only";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventh", "Eighty", "Ninety"];
  tens[7] = "Seventy";

  const twoDigit = (n: number) => (n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? " " + ones[n % 10] : ""}`);
  const threeDigit = (n: number) => (n >= 100 ? `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? " " + twoDigit(n % 100) : ""}` : twoDigit(n));

  let rem = rounded;
  const parts: string[] = [];
  if (rem >= 10000000) {
    parts.push(`${twoDigit(Math.floor(rem / 10000000))} Crore`);
    rem %= 10000000;
  }
  if (rem >= 100000) {
    parts.push(`${twoDigit(Math.floor(rem / 100000))} Lakh`);
    rem %= 100000;
  }
  if (rem >= 1000) {
    parts.push(`${twoDigit(Math.floor(rem / 1000))} Thousand`);
    rem %= 1000;
  }
  if (rem > 0) parts.push(threeDigit(rem));

  return `Rupees ${parts.join(" ").trim()} Only`;
}

const KIRANA_DEFAULTS: LineItem[] = [
  { id: 1, name: "Ponni Boiled Rice (பொன்னி அரிசி)", hsn: "1006", qty: 5, unit: "kg", rate: 64, gstPct: 0 },
  { id: 2, name: "Toor Dal (துவரம் பருப்பு)", hsn: "0713", qty: 1, unit: "kg", rate: 160, gstPct: 0 },
  { id: 3, name: "Sunflower Oil (சூரியகாந்தி எண்ணெய்)", hsn: "1512", qty: 1, unit: "ltr", rate: 145, gstPct: 5 },
  { id: 4, name: "Bath Soap 4-Pack", hsn: "3401", qty: 1, unit: "pkt", rate: 140, gstPct: 18 },
];

const GST_DEFAULTS: LineItem[] = [
  { id: 1, name: "Refined Sunflower Oil 15L Tin", hsn: "1512", qty: 2, unit: "tin", rate: 2150, gstPct: 5 },
  { id: 2, name: "Assorted Biscuits Carton", hsn: "1905", qty: 3, unit: "box", rate: 600, gstPct: 18 },
];

/** Shared editable A4 GST Invoice & Kirana Bill Format builder with live CGST/SGST/IGST & print CSS. */
export default function InvoiceBuilderTool({ mode }: InvoiceBuilderToolProps) {
  const [gstEnabled, setGstEnabled] = useState(mode === "gst");
  const [interState, setInterState] = useState(false);
  const [shopName, setShopName] = useState("Sri Lakshmi Maligai & Super Market");
  const [shopAddress, setShopAddress] = useState("12, Market Road, Coimbatore, Tamil Nadu 641001");
  const [shopPhone, setShopPhone] = useState("+91 98422 XXXXX");
  const [shopGstin, setShopGstin] = useState("33ABCDE1234F1Z5");
  const [invoiceNo, setInvoiceNo] = useState(mode === "gst" ? "INV-2026-042" : "BILL-1043");
  const [invoiceDate, setInvoiceDate] = useState("2026-12-03");
  const [buyerName, setBuyerName] = useState(mode === "gst" ? "Annapoorna Provision Stores" : "Walk-in Customer");
  const [buyerGstin, setBuyerGstin] = useState(mode === "gst" ? "33XYZAB9876K1Z2" : "");
  const [items, setItems] = useState<LineItem[]>(mode === "kirana" ? KIRANA_DEFAULTS : GST_DEFAULTS);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: "New Grocery Item", hsn: "2106", qty: 1, unit: "pcs", rate: 100, gstPct: gstEnabled ? 5 : 0 },
    ]);
  };

  const updateItem = <K extends keyof LineItem>(id: number, field: K, value: LineItem[K]) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const resetDefaults = () => {
    setItems(mode === "kirana" ? KIRANA_DEFAULTS : GST_DEFAULTS);
  };

  const taxableTotal = items.reduce((s, it) => s + it.qty * it.rate, 0);
  const totalTax = gstEnabled
    ? items.reduce((s, it) => s + (it.qty * it.rate * it.gstPct) / 100, 0)
    : 0;
  const grandTotal = taxableTotal + totalTax;

  return (
    <div className="space-y-6">
      {/* Control Bar (hidden on print) */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div className="flex flex-wrap items-center gap-4 text-xs font-extrabold text-slate-800">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={gstEnabled}
              onChange={(e) => setGstEnabled(e.target.checked)}
              className="rounded border-slate-300 text-emerald-600"
            />
            <span>Show GSTIN, HSN &amp; Tax Breakdown</span>
          </label>
          {gstEnabled && (
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={interState}
                onChange={(e) => setInterState(e.target.checked)}
                className="rounded border-slate-300 text-emerald-600"
              />
              <span>Other State Supply (IGST instead of CGST+SGST)</span>
            </label>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={resetDefaults}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sample</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs flex items-center gap-2 shadow"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Editable Sheet */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-slate-200 shadow-xl space-y-6 print:border-0 print:shadow-none print:p-0">
        {/* Top Shop & Invoice Meta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-700 print:hidden">
              Click any field below to edit before printing
            </div>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              aria-label="Shop name"
              className="w-full text-xl font-black text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-emerald-600 focus:outline-none py-0.5"
            />
            <input
              type="text"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              aria-label="Shop address"
              className="w-full text-xs font-medium text-slate-600 border-b border-transparent hover:border-slate-300 focus:border-emerald-600 focus:outline-none py-0.5"
            />
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-1 text-slate-600 font-bold">
                <span>Ph:</span>
                <input
                  type="text"
                  value={shopPhone}
                  onChange={(e) => setShopPhone(e.target.value)}
                  className="border-b border-transparent hover:border-slate-300 focus:border-emerald-600 focus:outline-none font-mono"
                />
              </label>
              {gstEnabled && (
                <label className="flex items-center gap-1 text-slate-700 font-bold">
                  <span>GSTIN:</span>
                  <input
                    type="text"
                    value={shopGstin}
                    onChange={(e) => setShopGstin(e.target.value.toUpperCase())}
                    className="border-b border-transparent hover:border-slate-300 focus:border-emerald-600 focus:outline-none font-mono uppercase"
                  />
                </label>
              )}
            </div>
          </div>

          <div className="md:text-right space-y-2">
            <div className="inline-block px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-black text-xs uppercase tracking-wider">
              {gstEnabled ? "TAX INVOICE" : "RETAIL BILL / CASH MEMO"}
            </div>
            <div className="flex md:justify-end items-center gap-2 text-xs font-bold text-slate-700">
              <label htmlFor="invoice-bill-no">Bill No:</label>
              <input
                id="invoice-bill-no"
                type="text"
                value={invoiceNo}
                onChange={(e) => setInvoiceNo(e.target.value)}
                className="w-32 md:text-right font-mono font-black border-b border-slate-200 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div className="flex md:justify-end items-center gap-2 text-xs font-bold text-slate-700">
              <label htmlFor="invoice-bill-date">Date:</label>
              <input
                id="invoice-bill-date"
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="font-mono border-b border-slate-200 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Buyer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <label htmlFor="invoice-buyer-name" className="block text-[10px] font-black uppercase text-slate-500">
              Bill To / Customer
            </label>
            <input
              id="invoice-buyer-name"
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              className="w-full bg-transparent text-sm font-black text-slate-900 focus:outline-none border-b border-transparent focus:border-emerald-600 mt-0.5"
            />
          </div>
          {gstEnabled && (
            <div>
              <label htmlFor="invoice-buyer-gstin" className="block text-[10px] font-black uppercase text-slate-500">
                Buyer GSTIN (Optional for B2B)
              </label>
              <input
                id="invoice-buyer-gstin"
                type="text"
                value={buyerGstin}
                onChange={(e) => setBuyerGstin(e.target.value.toUpperCase())}
                placeholder="Enter 15-digit GSTIN"
                className="w-full bg-transparent text-sm font-mono font-bold text-slate-800 focus:outline-none border-b border-transparent focus:border-emerald-600 mt-0.5 uppercase"
              />
            </div>
          )}
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-y-2 border-slate-300 bg-slate-100 text-[11px] font-black uppercase text-slate-700">
                <th className="p-2.5">Item Description</th>
                {gstEnabled && <th className="p-2.5 w-20">HSN</th>}
                <th className="p-2.5 w-16 text-right">Qty</th>
                <th className="p-2.5 w-16">Unit</th>
                <th className="p-2.5 w-24 text-right">Rate (₹)</th>
                {gstEnabled && <th className="p-2.5 w-16 text-right">GST %</th>}
                <th className="p-2.5 w-28 text-right">Total (₹)</th>
                <th className="p-2.5 w-8 print:hidden"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((item, idx) => {
                const lineSub = item.qty * item.rate;
                const lineTax = gstEnabled ? (lineSub * item.gstPct) / 100 : 0;
                const lineTotal = lineSub + lineTax;
                return (
                  <tr key={item.id}>
                    <td className="p-2">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => updateItem(item.id, "name", e.target.value)}
                        aria-label={`Item ${idx + 1} description`}
                        className="w-full font-bold text-slate-900 focus:outline-none border-b border-transparent focus:border-emerald-500"
                      />
                    </td>
                    {gstEnabled && (
                      <td className="p-2">
                        <input
                          type="text"
                          value={item.hsn}
                          onChange={(e) => updateItem(item.id, "hsn", e.target.value)}
                          aria-label={`Item ${idx + 1} HSN code`}
                          className="w-16 font-mono text-slate-700 focus:outline-none"
                        />
                      </td>
                    )}
                    <td className="p-2 text-right">
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, "qty", parseFloat(e.target.value) || 0)}
                        aria-label={`Item ${idx + 1} quantity`}
                        className="w-14 text-right font-mono font-bold text-slate-900 focus:outline-none"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                        aria-label={`Item ${idx + 1} unit`}
                        className="w-12 text-slate-600 font-semibold focus:outline-none"
                      />
                    </td>
                    <td className="p-2 text-right">
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                        aria-label={`Item ${idx + 1} rate in rupees`}
                        className="w-20 text-right font-mono font-bold text-slate-900 focus:outline-none"
                      />
                    </td>
                    {gstEnabled && (
                      <td className="p-2 text-right">
                        <select
                          value={item.gstPct}
                          onChange={(e) => updateItem(item.id, "gstPct", parseFloat(e.target.value))}
                          aria-label={`Item ${idx + 1} GST percentage`}
                          className="font-mono font-bold text-slate-700 bg-transparent focus:outline-none"
                        >
                          {[0, 5, 12, 18, 28].map((r) => (
                            <option key={r} value={r}>{r}%</option>
                          ))}
                        </select>
                      </td>
                    )}
                    <td className="p-2 text-right font-mono font-black text-slate-900">
                      ₹{lineTotal.toFixed(2)}
                    </td>
                    <td className="p-2 text-center print:hidden">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="print:hidden">
          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-black text-xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>

        {/* Totals & Amount in Words */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t-2 border-slate-200 items-end">
          <div className="space-y-2 text-xs">
            <div className="text-[10px] font-black uppercase text-slate-500">Total Amount in Words</div>
            <div className="font-bold text-slate-900">{numberToIndianWords(grandTotal)}</div>
            <div className="pt-4 text-[11px] text-slate-500">
              Generated with <span className="font-black text-emerald-800">MyShop POS</span> (myshop.sathishdev.in)
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-slate-600">
              <span>Taxable Subtotal</span>
              <span className="font-mono">₹{taxableTotal.toFixed(2)}</span>
            </div>
            {gstEnabled && !interState && (
              <>
                <div className="flex justify-between font-bold text-slate-600">
                  <span>CGST</span>
                  <span className="font-mono">₹{(totalTax / 2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-600">
                  <span>SGST</span>
                  <span className="font-mono">₹{(totalTax / 2).toFixed(2)}</span>
                </div>
              </>
            )}
            {gstEnabled && interState && (
              <div className="flex justify-between font-bold text-slate-600">
                <span>IGST</span>
                <span className="font-mono">₹{totalTax.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-300">
              <span>Grand Total</span>
              <span className="font-mono text-emerald-700">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
