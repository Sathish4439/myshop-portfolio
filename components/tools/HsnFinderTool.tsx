"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Copy, Check } from "lucide-react";
import { HSN_ENTRIES } from "@/data/hsnCodes";

/** Interactive client-side filterable Retail & Grocery HSN Code search table with 1-click Copy. */
export default function HsnFinderTool() {
  const [query, setQuery] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const filtered = HSN_ENTRIES.filter(
    (entry) =>
      !q ||
      entry.item.toLowerCase().includes(q) ||
      entry.hsn.includes(q) ||
      entry.category.toLowerCase().includes(q)
  );

  const copyHsn = async (hsn: string, slug: string) => {
    try {
      await navigator.clipboard.writeText(hsn);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1500);
    } catch {
      // Clipboard blocked in restricted context; ignore gracefully
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div className="relative max-w-xl">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search grocery product or HSN code"
          placeholder="Search product or HSN (e.g. rice, oil, biscuits, 1006, soap)..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-y border-slate-200 bg-slate-50 text-[11px] font-black uppercase text-slate-600">
              <th className="p-3">HSN Code</th>
              <th className="p-3">Product / Category</th>
              <th className="p-3">Typical GST Slab</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((entry) => (
              <tr key={entry.slug} className="hover:bg-emerald-50/30">
                <td className="p-3 font-mono font-black text-emerald-800 text-sm">{entry.hsn}</td>
                <td className="p-3">
                  <Link href={`/hsn-code/${entry.slug}`} className="font-bold text-slate-900 hover:text-emerald-700">
                    {entry.item}
                  </Link>
                  <div className="text-[11px] text-slate-500">{entry.category}</div>
                </td>
                <td className="p-3 font-semibold text-slate-700">{entry.typicalGst}</td>
                <td className="p-3 text-right">
                  <button
                    type="button"
                    onClick={() => copyHsn(entry.hsn, entry.slug)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-800 font-bold inline-flex items-center gap-1"
                  >
                    {copiedSlug === entry.slug ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
