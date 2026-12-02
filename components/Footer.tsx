import Link from "next/link";
import Image from "next/image";
import { Download, Instagram, ShieldCheck, Heart, Phone, Mail, MessageCircle } from "lucide-react";
import { CITIES_REGISTRY } from "@/data/cities";
import { TOOLS_REGISTRY } from "@/data/tools";
import { TRADES_REGISTRY } from "@/data/trades";
import { COMPETITORS_REGISTRY } from "@/data/competitors";
import { GUIDES_REGISTRY } from "@/data/guides";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center">
                <Image
                  src="/images/app-logo.png"
                  alt="MyShop Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">MyShop POS</span>
            </div>
            <p className="text-sm font-medium text-slate-400 max-w-sm leading-relaxed">
              The 100% offline grocery billing & mobile POS app designed for independent Indian grocers, kiranas, and provision stores. Turn your smartphone into a billing machine.
            </p>

            {/* Direct Support Desk Card */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5 max-w-sm">
              <span className="text-xs font-black uppercase text-white tracking-wider block">
                Direct Merchant Assistance Desk
              </span>
              <div className="space-y-1.5 text-xs">
                <a
                  href="tel:+919488250293"
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Call: <strong className="text-white font-mono">+91 94882 50293</strong></span>
                </a>
                <a
                  href="mailto:sathishg.dev@gmail.com"
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 font-semibold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>sathishg.dev@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/919488250293?text=Hi%20MyShop%20Team%2C%20I%20need%20help%20with%20my%20grocery%20billing%20app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                  <span>WhatsApp Chat (Instant Reply)</span>
                </a>
              </div>
              <p className="text-[10px] text-slate-500 font-medium pt-1 border-t border-slate-800">
                Operational Support: Mon–Sat 9:00 AM – 9:00 PM IST
              </p>
            </div>

            <div className="pt-1">
              <a
                href="https://play.google.com/store/apps/details?id=com.sathishdev.myshop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Google Play Free Download</span>
              </a>
            </div>
          </div>

          {/* Shop Types */}
          <div className="space-y-3">
            <div className="text-xs font-black uppercase text-white tracking-wider">By Shop Type</div>
            <ul className="space-y-2 text-sm font-medium">
              <li><Link href="/maligai-kadai-billing-app" className="text-emerald-400 font-black hover:underline transition-colors flex items-center gap-1"><span>மளிகைக் கடை ஆப் 🛒</span><span className="text-[10px] bg-emerald-900/60 text-emerald-300 border border-emerald-700/50 px-1.5 py-0.2 rounded">தமிழ்</span></Link></li>
              <li><Link href="/kirana-billing-app" className="hover:text-emerald-400 transition-colors">Kirana Store Billing</Link></li>
              {TRADES_REGISTRY.map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}`} className="hover:text-emerald-400 transition-colors">
                    {t.slug.replace(/-billing-(app|software)/, "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} POS
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Free Browser Tools */}
          <div className="space-y-3">
            <div className="text-xs font-black uppercase text-white tracking-wider">Free Shop Tools</div>
            <ul className="space-y-2 text-sm font-medium">
              <li><Link href="/tools" className="text-emerald-400 font-bold hover:underline">All Free Tools →</Link></li>
              {TOOLS_REGISTRY.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="hover:text-emerald-400 transition-colors">
                    {tool.shortTitle}
                  </Link>
                </li>
              ))}
              <li><Link href="/hsn-code" className="hover:text-emerald-400 transition-colors">HSN Code List</Link></li>
            </ul>
          </div>

          {/* Compare, Guides & Trust */}
          <div className="space-y-3">
            <div className="text-xs font-black uppercase text-white tracking-wider">Compare, Guides &amp; Trust</div>
            <ul className="space-y-2 text-sm font-medium">
              {COMPETITORS_REGISTRY.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="hover:text-emerald-400 transition-colors">
                    {c.competitorName === "Top Indian POS Apps" ? "Best Kirana Apps (2026)" : `${c.competitorName} Alternative`}
                  </Link>
                </li>
              ))}
              {GUIDES_REGISTRY.slice(0, 2).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="hover:text-emerald-400 transition-colors">
                    {g.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                </li>
              ))}
              <li><Link href="/hardware" className="hover:text-emerald-400 transition-colors">Printer Guide 🖨️</Link></li>
              <li><Link href="/demo" className="hover:text-emerald-400 transition-colors">Live Web Simulator</Link></li>
              <li><a href="https://www.instagram.com/myshop.billing/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"><Instagram className="w-4 h-4 text-emerald-400" /> @myshop.billing</a></li>
              <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/account-deletion" className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Data Deletion</Link></li>
            </ul>
          </div>

        </div>

        {/* Programmatic City Internal Links */}
        <div className="py-6 border-b border-slate-800 space-y-2">
          <div className="text-[11px] font-black uppercase tracking-wider text-slate-500">
            Billing Software by City
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium">
            {CITIES_REGISTRY.map((city) => (
              <Link
                key={city.slug}
                href={`/billing-software/${city.slug}`}
                className="hover:text-emerald-400 transition-colors"
              >
                {city.city}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="space-y-1">
            <div>
              © {new Date().getFullYear()} MyShop. All rights reserved. Built for retail store owners.
            </div>
            <div>
              Engineered by{" "}
              <a
                href="https://www.sathishdev.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 font-semibold underline decoration-slate-700 transition-colors"
              >
                Sathish G
              </a>{" "}
              •{" "}
              <a
                href="mailto:sathishg.dev@gmail.com"
                className="text-slate-400 hover:text-emerald-400 underline decoration-slate-700 transition-colors"
              >
                sathishg.dev@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="tel:+919488250293" className="hover:text-emerald-400 transition-colors font-mono">
              +91 94882 50293
            </a>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3.5 h-3.5 text-red-500 inline fill-red-500" /> in India
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
