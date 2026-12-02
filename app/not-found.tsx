import Link from "next/link";
import { ArrowLeft, Wrench, Download } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/constants";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-lg text-center space-y-5">
        <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs uppercase">
          404 • Page Not Found
        </div>
        <h1 className="text-3xl font-black text-slate-900">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-sm text-slate-600 font-medium">
          Explore our free Kirana billing app, interactive web POS simulator, or free browser tools below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-3 rounded-xl bg-slate-900 text-white text-xs font-black inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/tools"
            className="px-5 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-black inline-flex items-center gap-1.5"
          >
            <Wrench className="w-4 h-4" />
            <span>Free Tools</span>
          </Link>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-emerald-700 text-white text-xs font-black inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Get App</span>
          </a>
        </div>
      </div>
    </div>
  );
}
