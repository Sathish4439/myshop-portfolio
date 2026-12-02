"use client";

import { useState } from "react";
import { Wifi, WifiOff, CheckCircle2, CloudUpload, Receipt, PackageCheck, RefreshCw } from "lucide-react";

interface OfflineBill {
  billNo: number;
  item: string;
  amount: number;
  time: string;
  synced: boolean;
}

/** Interactive widget demonstrating MyShop's Drift SQLite offline queue and auto-sync recovery. */
export default function OfflineSimulator() {
  const [isOffline, setIsOffline] = useState(true);
  const [stockRemaining, setStockRemaining] = useState(24);
  const [bills, setBills] = useState<OfflineBill[]>([
    {
      billNo: 1042,
      item: "Ponni Boiled Rice 5kg + Tata Salt",
      amount: 348,
      time: "Saved locally",
      synced: false,
    },
  ]);

  const createOfflineBill = () => {
    const nextNo = 1042 + bills.length;
    setBills((prev) => [
      {
        billNo: nextNo,
        item: "Aashirvaad Atta 5kg + Sunlite Oil 1L",
        amount: 380,
        time: isOffline ? "Queued in SQLite Outbox" : "Saved & Cloud Synced",
        synced: !isOffline,
      },
      ...prev.slice(0, 3),
    ]);
    setStockRemaining((s) => Math.max(1, s - 1));
  };

  const toggleConnectivity = () => {
    const nextOffline = !isOffline;
    setIsOffline(nextOffline);
    if (!nextOffline) {
      setBills((prev) =>
        prev.map((b) => ({
          ...b,
          synced: true,
          time: "Synced to Cloud",
        }))
      );
    }
  };

  const pendingSyncCount = bills.filter((b) => !b.synced).length;

  return (
    <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy & Interactive Switch */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
              YOUR SHOP DOESN&apos;T STOP. NEITHER SHOULD YOUR APP.
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Internet Off. <span className="text-emerald-700">Billing Still On.</span>
            </h2>
            <p className="text-base text-slate-600 font-medium leading-relaxed">
              During evening peak rush or mobile network blackouts, MyShop saves every bill, stock deduction, thermal receipt, and customer udhaar directly to your phone&apos;s local SQLite engine—then syncs automatically when signal returns.
            </p>

            {/* Interactive Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={toggleConnectivity}
                className={`px-5 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-2.5 border-2 transition-all shadow-sm ${
                  isOffline
                    ? "bg-amber-50 border-amber-400 text-amber-900 hover:bg-amber-100"
                    : "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700"
                }`}
              >
                {isOffline ? (
                  <>
                    <WifiOff className="w-4 h-4 text-amber-700" />
                    <span>Internet: OFF (Tap to Reconnect)</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-4 h-4 text-white" />
                    <span>Internet: ON (Tap to Cut Signal)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={createOfflineBill}
                className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                <Receipt className="w-4 h-4 text-emerald-400" />
                <span>Make Sample Sale (₹380)</span>
              </button>
            </div>
          </div>

          {/* Right Live Outbox & SQLite Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-6 space-y-5">
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      isOffline ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
                    }`}
                  />
                  <span className="font-black text-sm text-slate-900">
                    {isOffline ? "Offline Mode (Local SQLite Active)" : "Online Mode (Cloud Synced)"}
                  </span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    pendingSyncCount > 0
                      ? "bg-amber-100 text-amber-900"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {pendingSyncCount > 0
                    ? `${pendingSyncCount} Waiting for Internet`
                    : "All Synced"}
                </span>
              </div>

              {/* Live Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <PackageCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold text-slate-500 uppercase">Stock Deducted</div>
                    <div className="text-sm font-black text-slate-900">Atta 5kg · {stockRemaining} left</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  {pendingSyncCount > 0 ? (
                    <RefreshCw className="w-5 h-5 text-amber-600 shrink-0" />
                  ) : (
                    <CloudUpload className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  <div>
                    <div className="text-[11px] font-bold text-slate-500 uppercase">Sync Outbox</div>
                    <div className="text-sm font-black text-slate-900">
                      {pendingSyncCount > 0 ? `${pendingSyncCount} queued safely` : "0 pending"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Bills List */}
              <div className="space-y-2.5">
                {bills.map((bill) => (
                  <div
                    key={bill.billNo}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-black text-slate-900 flex items-center gap-2">
                        <span>Bill #{bill.billNo}</span>
                        <span className="text-emerald-700 font-extrabold">₹{bill.amount}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium truncate">{bill.item}</div>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5 text-[11px] font-bold">
                      <CheckCircle2
                        className={`w-4 h-4 ${bill.synced ? "text-emerald-600" : "text-amber-500"}`}
                      />
                      <span className={bill.synced ? "text-emerald-800" : "text-amber-800"}>
                        {bill.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
