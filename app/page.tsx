import Image from "next/image";
import Link from "next/link";
import { Download, Sparkles, ArrowRight, Star, Calculator, Wrench } from "lucide-react";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import FeaturesGrid from "@/components/FeaturesGrid";
import OfflineSimulator from "@/components/OfflineSimulator";
import CustomerOutputsShowcase from "@/components/CustomerOutputsShowcase";
import ShopVerticalTabs from "@/components/ShopVerticalTabs";
import CsvImportShowcase from "@/components/CsvImportShowcase";
import PricingTiers from "@/components/PricingTiers";
import CostCalculator from "@/components/CostCalculator";
import PrinterSpotlight from "@/components/PrinterSpotlight";
import FaqSection from "@/components/FaqSection";
import { PLAY_STORE_URL, SUPPORT_WHATSAPP_URL } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 1b. Capability Trust Marquee */}
      <TrustMarquee />

      {/* 2. Trust & Social Proof Bar */}
      <section className="bg-slate-900 border-y border-slate-800 py-6 sm:py-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-black text-emerald-400">100%</div>
              <div className="text-[11px] sm:text-sm font-bold text-slate-300 uppercase tracking-wider">
                Offline Resilience
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium">No Wi-Fi or data required</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-black text-emerald-400">₹0</div>
              <div className="text-[11px] sm:text-sm font-bold text-slate-300 uppercase tracking-wider">
                Hardware Investment
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium">Use any Android phone</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-black text-emerald-400">3 Sec</div>
              <div className="text-[11px] sm:text-sm font-bold text-slate-300 uppercase tracking-wider">
                Fast Checkout
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium">Peak rush crowd handler</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl font-black text-emerald-400 flex items-center justify-center gap-1">
                <span>4.8</span>
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400 inline" />
              </div>
              <div className="text-[11px] sm:text-sm font-bold text-slate-300 uppercase tracking-wider">
                Merchant Rating
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium">Verified grocery owners</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Deep Dive */}
      <FeaturesGrid />

      {/* 3b. Interactive Offline SQLite & Outbox Simulator */}
      <OfflineSimulator />

      {/* 3c. What Lands in Your Customer's Hand (Receipt, GST, WhatsApp, Online Store) */}
      <CustomerOutputsShowcase />

      {/* 3d. Shop Vertical Tabs (Kirana, Supermarket, Bakery, Fruits/Veg, Pharmacy) */}
      <ShopVerticalTabs />

      {/* 3e. CSV/Excel Zero-Retyping Import Preview */}
      <CsvImportShowcase />

      {/* 4. Transparent Pricing Tiers & Hardware Cost Comparison */}
      <PricingTiers />
      <section id="pricing">
        <CostCalculator />
      </section>

      {/* 5. Bluetooth Printer Compatibility Spotlight */}
      <PrinterSpotlight />

      {/* 5b. Free Shopkeeper Browser Tools Banner */}
      <section className="py-16 bg-emerald-50 border-y border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-emerald-900 font-black text-xs uppercase tracking-wider border border-emerald-300">
              <Wrench className="w-3.5 h-3.5 text-emerald-600" /> FREE SHOPKEEPER TOOLS
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Free GST, UPI QR, Kirana Bill &amp; Barcode Tools in Your Browser
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              No sign-up required. Generate printable counter UPI QR standees, GST tax invoices, HSN lookups, and A4 barcode sticker sheets instantly.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/tools/upi-qr-code-generator"
              className="px-5 py-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold text-xs sm:text-sm shadow-sm"
            >
              UPI QR Standee Maker
            </Link>
            <Link
              href="/tools/kirana-bill-format"
              className="px-5 py-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold text-xs sm:text-sm shadow-sm"
            >
              Kirana Bill Maker
            </Link>
            <Link
              href="/tools"
              className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm shadow-md inline-flex items-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              <span>Explore All 8 Free Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <FaqSection />

      {/* 6b. Merchant Story Callout */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-xs font-black uppercase tracking-wider text-emerald-700">
              BUILT WITH REAL KIRANA OWNERS
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Using MyShop at your shop counter? Share your store story!
            </h3>
            <p className="text-sm text-slate-600 font-medium">
              Send us a quick photo of your counter or Bluetooth printer setup and get featured with free Pro onboarding assistance.
            </p>
          </div>
          <a
            href={SUPPORT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs sm:text-sm shadow shrink-0"
          >
            Share on WhatsApp →
          </a>
        </div>
      </section>

      {/* 7. Final High-Impact Conversion CTA */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-8 text-center lg:text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-extrabold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> Ready for your store today
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Stop Writing Paper Bills. <br />
                <span className="text-emerald-400">Start Billing on Your Phone in 2 Minutes!</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-medium">
                Join thousands of modern kirana, grocery, and provision shop owners across India who save ₹34,000+ and speed up customer billing with MyShop.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a
                  href="https://play.google.com/store/apps/details?id=com.sathishdev.myshop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base shadow-xl flex items-center justify-center gap-3 transition-all hover:scale-105"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Free on Google Play</span>
                </a>
                <Link
                  href="/demo"
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-base flex items-center justify-center gap-2 transition-all"
                >
                  <span>Try Web POS Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Desktop QR Code Block */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="p-6 rounded-3xl bg-white text-slate-900 shadow-2xl text-center max-w-xs w-full">
                <div className="w-44 h-44 mx-auto relative bg-slate-50 p-2 rounded-2xl border border-slate-200">
                  <Image
                    src="/images/playstore-qr.png"
                    alt="Scan to download MyShop on Android"
                    width={180}
                    height={180}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-xs font-black uppercase text-slate-500 tracking-wider">
                    Scan With Phone Camera
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 mt-1">
                    Instant Play Store Direct Link
                  </p>
                  <p className="text-[11px] text-emerald-700 font-bold mt-1">
                    100% Free • No Subscription
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Sticky Mobile Bottom Install Bar */}
      <aside aria-label="Quick mobile app install" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/app-logo.png"
              alt="MyShop"
              width={36}
              height={36}
              className="rounded-xl shadow"
            />
            <div>
              <p className="text-xs font-black text-white leading-tight">MyShop POS</p>
              <p className="text-[10px] text-emerald-400 font-bold">100% Free on Play Store</p>
            </div>
          </div>
          <a
            href="https://play.google.com/store/apps/details?id=com.sathishdev.myshop"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install App</span>
          </a>
        </div>
      </aside>
    </>
  );
}

