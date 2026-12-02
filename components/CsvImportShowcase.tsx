import { FileSpreadsheet, Download, CheckCircle2, UploadCloud } from "lucide-react";

const SAMPLE_ROWS = [
  { name: "Ponni Boiled Rice 5kg", category: "Grains", mrp: "₹350", price: "₹320", stock: "40" },
  { name: "Tata Salt Iodized 1kg", category: "Spices", mrp: "₹28", price: "₹26", stock: "85" },
  { name: "Gold Winner Sunflower Oil 1L", category: "Oils", mrp: "₹155", price: "₹142", stock: "32" },
  { name: "Parle-G Gold Biscuits 1kg", category: "Snacks", mrp: "₹130", price: "₹120", stock: "24" },
];

/** Showcases zero-retyping CSV/Excel migration alongside a downloadable sample CSV file. */
export default function CsvImportShowcase() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs uppercase tracking-wider border border-emerald-300">
              NO RETYPING • START BILLING SAME DAY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bring the Products You Already Sell
            </h2>
            <p className="text-base text-slate-600 font-medium leading-relaxed">
              Already have your inventory in Vyapar, an Excel sheet, or a distributor bill? Import your CSV/XLSX catalog into MyShop in one tap—columns auto-validate before saving.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-black text-slate-900">CSV &amp; Excel (.xlsx)</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                  Included Free — auto column check
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-black text-slate-900">WhatsApp Concierge Help</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                  Send your bill photo to +91 94882 50293
                </div>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="/samples/myshop-sample-products.csv"
                download="myshop-sample-products.csv"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm shadow transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Sample Products CSV</span>
              </a>
            </div>
          </div>

          {/* Preview Card */}
          <div className="lg:col-span-6">
            <div className="bg-slate-50 rounded-3xl border-2 border-slate-200 p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900">myshop-sample-products.csv</div>
                    <div className="text-[11px] text-slate-500 font-medium">4 rows · columns auto-matched</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 4 Ready · 0 Errors
                </span>
              </div>

              <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-600 font-black uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">MRP</th>
                      <th className="p-3">Price</th>
                      <th className="p-3 text-right">Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
                    {SAMPLE_ROWS.map((row) => (
                      <tr key={row.name}>
                        <td className="p-3 font-bold text-slate-900">{row.name}</td>
                        <td className="p-3 text-slate-500">{row.category}</td>
                        <td className="p-3 text-slate-500 line-through">{row.mrp}</td>
                        <td className="p-3 text-emerald-700 font-black">{row.price}</td>
                        <td className="p-3 text-right font-mono">{row.stock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>Preview mode: validated before saving to SQLite</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                  <UploadCloud className="w-3.5 h-3.5" /> Bulk Import Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
