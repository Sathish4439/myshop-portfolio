"use client";

import { useState } from "react";
import Link from "next/link";
import { Printer, FileText, MessageCircle, Store, ArrowRight, CheckCircle2 } from "lucide-react";

type OutputTab = "receipt" | "gst" | "whatsapp" | "catalog";

/** 4-Tab Interactive showcase of what customers receive from a MyShop counter. */
export default function CustomerOutputsShowcase() {
  const [activeTab, setActiveTab] = useState<OutputTab>("receipt");

  const tabs: { id: OutputTab; label: string; icon: React.ReactNode }[] = [
    { id: "receipt", label: "58mm / 80mm Receipt", icon: <Printer className="w-4 h-4" /> },
    { id: "gst", label: "GST Tax Invoice", icon: <FileText className="w-4 h-4" /> },
    { id: "whatsapp", label: "WhatsApp Bill & Dues", icon: <MessageCircle className="w-4 h-4" /> },
    { id: "catalog", label: "Online Shop Window", icon: <Store className="w-4 h-4" /> },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider mb-3 border border-emerald-300">
            WHAT LANDS IN YOUR CUSTOMER&apos;S HAND
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Clear, Branded Bills—Printed or on WhatsApp
          </h2>
          <p className="text-base text-slate-600 font-medium mt-3">
            Hand over a crisp thermal receipt, send an itemized WhatsApp message, or download a formatted GST invoice in seconds.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold flex items-center gap-2 border transition-all ${
                  isActive
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-md"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200">
          {/* Left Mockup Canvas */}
          <div className="lg:col-span-6 flex justify-center">
            {activeTab === "receipt" && (
              <div className="w-full max-w-xs bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-lg font-mono text-xs text-slate-900 space-y-2.5">
                <div className="text-center border-b border-dashed border-slate-300 pb-3">
                  <div className="font-sans font-black text-sm">SRI LAKSHMI STORES</div>
                  <div className="text-[10px] text-slate-500">12, Market Road, Coimbatore 641001</div>
                  <div className="text-[10px] text-slate-500">Ph: +91 98XXX XXXXX</div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Bill: #MY-1043</span>
                  <span>Today, 6:12 PM</span>
                </div>
                <div className="border-y border-dashed border-slate-300 py-2 space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span>Ponni Rice 5kg</span>
                    <span className="font-bold">₹320.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Toor Dal 1kg</span>
                    <span className="font-bold">₹160.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunlite Oil 1L</span>
                    <span className="font-bold">₹135.00</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm font-black">
                  <span>TOTAL (Paid UPI)</span>
                  <span className="text-emerald-700">₹615.00</span>
                </div>
                <div className="text-center pt-2 border-t border-dashed border-slate-300 text-[10px] text-slate-500">
                  <div>Thank you! Visit again 🙏</div>
                  <div className="text-emerald-800 font-sans font-bold mt-1">Billed with MyShop POS</div>
                </div>
              </div>
            )}

            {activeTab === "gst" && (
              <div className="w-full max-w-md bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-lg text-xs text-slate-900 space-y-3">
                <div className="flex justify-between items-start border-b border-slate-200 pb-3">
                  <div>
                    <div className="font-black text-sm">SRI LAKSHMI STORES</div>
                    <div className="text-[11px] text-slate-500">GSTIN: 33ABCDE1234F1Z5</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-black text-[10px]">
                    TAX INVOICE
                  </span>
                </div>
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-200">
                      <th className="text-left pb-1">Item (HSN)</th>
                      <th className="text-center pb-1">Qty</th>
                      <th className="text-right pb-1">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-1.5">Basmati Rice (1006)</td>
                      <td className="text-center">1</td>
                      <td className="text-right font-bold">₹120.00</td>
                    </tr>
                    <tr>
                      <td className="py-1.5">Sunflower Oil (1512)</td>
                      <td className="text-center">1</td>
                      <td className="text-right font-bold">₹165.00</td>
                    </tr>
                    <tr>
                      <td className="py-1.5">Tata Salt (2501)</td>
                      <td className="text-center">2</td>
                      <td className="text-right font-bold">₹56.00</td>
                    </tr>
                  </tbody>
                </table>
                <div className="bg-slate-50 p-3 rounded-xl space-y-1 text-[11px]">
                  <div className="flex justify-between text-slate-600">
                    <span>Taxable Value</span>
                    <span>₹324.76</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>CGST 2.5% + SGST 2.5%</span>
                    <span>₹16.24</span>
                  </div>
                  <div className="flex justify-between font-black text-sm text-slate-900 pt-1 border-t border-slate-200">
                    <span>Grand Total</span>
                    <span className="text-emerald-700">₹341.00</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "whatsapp" && (
              <div className="w-full max-w-sm bg-[#e5ddd5] rounded-2xl p-4 border-2 border-slate-300 shadow-lg space-y-3">
                <div className="bg-[#075e54] text-white px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold">
                  <span>Sri Lakshmi Stores</span>
                  <span className="text-[10px] text-emerald-200">WhatsApp</span>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm text-xs text-slate-800 space-y-1.5 font-mono">
                  <div className="font-sans font-black text-emerald-900">🧾 Digital Bill #MY-1043</div>
                  <div>• 1 × Basmati Rice = ₹120.00</div>
                  <div>• 1 × Sunflower Oil = ₹165.00</div>
                  <div>• 2 × Tata Salt = ₹56.00</div>
                  <div className="font-black pt-1 border-t border-slate-100">
                    Total: ₹341.00 · Paid (UPI)
                  </div>
                  <div className="text-[10px] text-amber-700 font-sans font-bold">
                    Udhaar Balance: ₹540 Pending (1-Tap UPI Pay)
                  </div>
                </div>
              </div>
            )}

            {activeTab === "catalog" && (
              <div className="w-full max-w-sm bg-white rounded-2xl p-5 border-2 border-slate-200 shadow-lg space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="font-black text-sm text-slate-900">Sri Lakshmi Stores</div>
                    <div className="text-[11px] text-emerald-700 font-bold">Open Now · Pickup &amp; Delivery</div>
                  </div>
                  <span className="text-[10px] px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 font-bold text-emerald-800">
                    WhatsApp Order
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { name: "Ponni Rice 5kg", price: "₹320" },
                    { name: "Toor Dal 1kg", price: "₹160" },
                    { name: "Sunlite Oil 1L", price: "₹135" },
                    { name: "Tata Salt 1kg", price: "₹28" },
                  ].map((item) => (
                    <div key={item.name} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50">
                      <div className="font-bold text-slate-900 truncate">{item.name}</div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="font-black text-emerald-700">{item.price}</span>
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                          + Add
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center py-2 rounded-xl bg-[#25D366] text-white text-xs font-black">
                  Send Basket to Store WhatsApp →
                </div>
              </div>
            )}
          </div>

          {/* Right Explanation */}
          <div className="lg:col-span-6 space-y-4">
            {activeTab === "receipt" && (
              <>
                <h3 className="text-2xl font-black text-slate-900">A Thermal Receipt in 1 Second</h3>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  Print cleanly on affordable 58mm (2-inch) and 80mm (3-inch) ESC/POS Bluetooth thermal printers—complete with your shop name, invoice number, itemized discounts, and UPI ID, even offline.
                </p>
                <div className="space-y-2 text-sm font-bold text-slate-700">
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Auto-reconnects on checkout</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Tested on TVS, Everycom, NGX, HOIN printers</div>
                </div>
              </>
            )}

            {activeTab === "gst" && (
              <>
                <h3 className="text-2xl font-black text-slate-900">Tax Breakdown Ready for Buyers</h3>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  Configure HSN codes and GST slabs (0%, 5%, 12%, 18%, 28%) per item once. Generate item-wise CGST/SGST summaries or test our free online invoice generator right in your browser.
                </p>
                <Link
                  href="/tools/invoice-generator"
                  className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800"
                >
                  <span>Try Free Browser GST Invoice Generator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}

            {activeTab === "whatsapp" && (
              <>
                <h3 className="text-2xl font-black text-slate-900">Bills &amp; Polite Udhaar Reminders on WhatsApp</h3>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  Save paper on thermal rolls when customers prefer digital bills. Track every rupee of credit on the customer&apos;s khata and tap once to send their exact pending balance via WhatsApp.
                </p>
              </>
            )}

            {activeTab === "catalog" && (
              <>
                <h3 className="text-2xl font-black text-slate-900">One Shareable Link for Home Delivery Orders</h3>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  Customers browse your live grocery prices on WhatsApp or Instagram, pick their household list for pickup or delivery, and send a neat formatted order directly to your store WhatsApp.
                </p>
              </>
            )}

            <div className="pt-2">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs sm:text-sm shadow"
              >
                <span>Make a Live Sample Bill Now</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
