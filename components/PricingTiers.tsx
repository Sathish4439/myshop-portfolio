"use client";

import { useState } from "react";
import { Check, Sparkles, Download } from "lucide-react";
import { PRICING_TIERS, PLAY_STORE_URL } from "@/lib/constants";

/** Transparent pricing tier comparison (Free Counter vs Optional Pro Cloud) with Monthly/Yearly toggle. */
export default function PricingTiers() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");

  return (
    <section id="plans" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider mb-3 border border-emerald-300">
            <Sparkles className="w-3.5 h-3.5" /> TRANSPARENT PLANS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Free Counter Forever. Upgrade Only When You Grow.
          </h2>
          <p className="text-base text-slate-600 font-medium mt-3">
            Start billing immediately on our Free Counter plan. Try Pro Cloud features free for 30 days—cancel anytime and your Free Counter keeps running.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="mt-6 inline-flex items-center p-1 rounded-full bg-white border border-slate-300 shadow-sm">
            <button
              type="button"
              onClick={() => setBillingPeriod("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-black transition-all ${
                billingPeriod === "monthly"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod("yearly")}
              className={`px-5 py-2 rounded-full text-xs font-black flex items-center gap-2 transition-all ${
                billingPeriod === "yearly"
                  ? "bg-emerald-700 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Yearly</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-900">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PRICING_TIERS.map((tier) => {
            const price = billingPeriod === "yearly" ? tier.yearlyPrice : tier.monthlyPrice;
            const periodSuffix = price === 0 ? "forever" : billingPeriod === "yearly" ? "/year" : "/month";

            return (
              <div
                key={tier.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border-2 transition-all ${
                  tier.highlighted
                    ? "bg-slate-900 text-white border-emerald-500 shadow-2xl"
                    : "bg-white text-slate-900 border-slate-200 shadow-md"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-black">{tier.name}</h3>
                      <p
                        className={`text-xs font-bold ${
                          tier.highlighted ? "text-emerald-400" : "text-emerald-700"
                        }`}
                      >
                        {tier.tamilName}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-black uppercase ${
                        tier.highlighted
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <p className={`text-sm font-medium ${tier.highlighted ? "text-slate-300" : "text-slate-600"}`}>
                    {tier.tagline}
                  </p>

                  <div className="pt-2 pb-4 border-b border-slate-200/20">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-black">₹{price}</span>
                      <span className={`text-sm font-bold ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                        {periodSuffix}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-bold mt-1 ${
                        tier.highlighted ? "text-emerald-400" : "text-slate-500"
                      }`}
                    >
                      {billingPeriod === "yearly" ? tier.yearlyMonthlyEquivalent : tier.yearlySavingsLabel}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm font-semibold">
                    {tier.includes.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.highlighted ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                      tier.highlighted
                        ? "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                        : "bg-slate-900 hover:bg-slate-800 text-white"
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span>{tier.ctaLabel}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
