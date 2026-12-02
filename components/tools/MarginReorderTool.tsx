"use client";

import { useState } from "react";

/** Interactive Retail Margin %, Markup %, and Stock Reorder Point Calculator. */
export default function MarginReorderTool() {
  const [costPrice, setCostPrice] = useState("80");
  const [sellingPrice, setSellingPrice] = useState("100");
  const [dailySales, setDailySales] = useState("12");
  const [leadDays, setLeadDays] = useState("3");
  const [safetyBuffer, setSafetyBuffer] = useState("15");

  const cost = parseFloat(costPrice) || 0;
  const sell = parseFloat(sellingPrice) || 0;
  const profit = sell - cost;
  const marginPct = sell > 0 ? (profit / sell) * 100 : 0;
  const markupPct = cost > 0 ? (profit / cost) * 100 : 0;

  const reorderPoint =
    (parseFloat(dailySales) || 0) * (parseFloat(leadDays) || 0) + (parseFloat(safetyBuffer) || 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Margin & Markup Panel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-lg font-black text-slate-900">1. Margin &amp; Markup Calculator</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="margin-cost-price" className="block text-xs font-black text-slate-700 uppercase mb-1">
              Purchase / Cost (₹)
            </label>
            <input
              id="margin-cost-price"
              type="number"
              min={0}
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base"
            />
          </div>
          <div>
            <label htmlFor="margin-selling-price" className="block text-xs font-black text-slate-700 uppercase mb-1">
              Selling Price (₹)
            </label>
            <input
              id="margin-selling-price"
              type="number"
              min={0}
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 bg-slate-900 text-white p-4 rounded-2xl text-center">
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Gross Profit</div>
            <div className="text-lg font-black text-emerald-400">₹{profit.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Margin %</div>
            <div className="text-lg font-black text-white">{marginPct.toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold">Markup %</div>
            <div className="text-lg font-black text-emerald-300">{markupPct.toFixed(1)}%</div>
          </div>
        </div>
      </div>

      {/* Stock Reorder Level Panel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-lg font-black text-slate-900">2. Low-Stock Reorder Alert Level</h2>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="reorder-daily-sales" className="block text-[11px] font-black text-slate-700 uppercase mb-1">
              Units Sold / Day
            </label>
            <input
              id="reorder-daily-sales"
              type="number"
              min={0}
              value={dailySales}
              onChange={(e) => setDailySales(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-bold text-sm"
            />
          </div>
          <div>
            <label htmlFor="reorder-lead-days" className="block text-[11px] font-black text-slate-700 uppercase mb-1">
              Supplier Days
            </label>
            <input
              id="reorder-lead-days"
              type="number"
              min={0}
              value={leadDays}
              onChange={(e) => setLeadDays(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-bold text-sm"
            />
          </div>
          <div>
            <label htmlFor="reorder-safety-buffer" className="block text-[11px] font-black text-slate-700 uppercase mb-1">
              Safety Buffer
            </label>
            <input
              id="reorder-safety-buffer"
              type="number"
              min={0}
              value={safetyBuffer}
              onChange={(e) => setSafetyBuffer(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-bold text-sm"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <div>
            <div className="text-xs font-black text-emerald-900">Set Min Stock Alert At</div>
            <div className="text-[11px] text-emerald-700 font-medium">
              Enter this inside MyShop Inventory for timely reorder alerts
            </div>
          </div>
          <div className="text-3xl font-black text-emerald-800 font-mono">
            {Math.ceil(reorderPoint)} units
          </div>
        </div>
      </div>
    </div>
  );
}
