"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Download, Printer, QrCode, CheckCircle2 } from "lucide-react";

/** Client-side UPI QR & Counter Standee Generator using NPCI upi://pay links. */
export default function UpiQrTool() {
  const [upiId, setUpiId] = useState("srilakshmistores@oksbi");
  const [shopName, setShopName] = useState("Sri Lakshmi Maligai Store");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("Counter Payment");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [qrReady, setQrReady] = useState(false);

  const upiUri = (() => {
    const params = new URLSearchParams();
    params.set("pa", upiId.trim() || "shop@upi");
    params.set("pn", shopName.trim() || "MyShop Store");
    if (amount.trim() && parseFloat(amount) > 0) {
      params.set("am", parseFloat(amount).toFixed(2));
    }
    if (note.trim()) {
      params.set("tn", note.trim());
    }
    params.set("cu", "INR");
    return `upi://pay?${params.toString()}`;
  })();

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(
      canvasRef.current,
      upiUri,
      {
        width: 240,
        margin: 2,
        color: { dark: "#0f172a", light: "#ffffff" },
      },
      (err) => {
        setQrReady(!err);
      }
    );
  }, [upiUri]);

  const downloadStandeePng = () => {
    const qrCanvas = canvasRef.current;
    if (!qrCanvas) return;

    const standee = document.createElement("canvas");
    standee.width = 640;
    standee.height = 860;
    const ctx = standee.getContext("2d");
    if (!ctx) return;

    // Standee background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, standee.width, standee.height);

    // Emerald Header Banner
    ctx.fillStyle = "#006c49";
    ctx.fillRect(0, 0, standee.width, 160);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 34px system-ui, sans-serif";
    ctx.fillText(shopName.trim() || "My Shop", standee.width / 2, 80);

    ctx.fillStyle = "#a7f3d0";
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.fillText("SCAN & PAY WITH ANY UPI APP", standee.width / 2, 124);

    // Draw QR code centered
    ctx.drawImage(qrCanvas, 130, 210, 380, 380);

    // Amount badge if fixed
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 24px monospace";
    ctx.fillText(upiId.trim() || "shop@upi", standee.width / 2, 645);

    if (amount.trim() && parseFloat(amount) > 0) {
      ctx.fillStyle = "#047857";
      ctx.font = "bold 30px system-ui, sans-serif";
      ctx.fillText(`Fixed Amount: ₹${parseFloat(amount).toFixed(2)}`, standee.width / 2, 695);
    } else {
      ctx.fillStyle = "#475569";
      ctx.font = "600 20px system-ui, sans-serif";
      ctx.fillText("GPay • PhonePe • Paytm • BHIM", standee.width / 2, 695);
    }

    // Footer Attribution
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 770, standee.width, 90);
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Standee created free with MyShop POS • myshop.sathishdev.in", standee.width / 2, 822);

    const link = document.createElement("a");
    link.download = `${(shopName || "myshop").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-upi-standee.png`;
    link.href = standee.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Input Form */}
      <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5 print:hidden">
        <div className="flex items-center gap-2 text-base font-black text-slate-900">
          <QrCode className="w-5 h-5 text-emerald-600" />
          <span>Enter Shop UPI Details</span>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="upi-vpa-id" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Your UPI ID (VPA) *
            </label>
            <input
              id="upi-vpa-id"
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="e.g. yourname@oksbi or 9876543210@ybl"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label htmlFor="upi-shop-name" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
              Shop / Payee Name
            </label>
            <input
              id="upi-shop-name"
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder="e.g. Sri Lakshmi Maligai"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="upi-fixed-amount" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Fixed Amount ₹ (Optional)
              </label>
              <input
                id="upi-fixed-amount"
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Leave blank for open QR"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label htmlFor="upi-payment-note" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                Payment Note (Optional)
              </label>
              <input
                id="upi-payment-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Bill #104"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            disabled={!qrReady}
            onClick={downloadStandeePng}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download Counter Standee (PNG)</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="py-3.5 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-sm flex items-center justify-center gap-2 border border-slate-300"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Right Printable Standee Preview */}
      <div className="lg:col-span-6 flex justify-center">
        <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden border-2 border-slate-200 shadow-2xl text-center">
          <div className="bg-[#006c49] text-white p-6 space-y-1">
            <h2 className="text-xl font-black tracking-tight">{shopName.trim() || "My Shop"}</h2>
            <p className="text-xs font-extrabold text-emerald-200 uppercase tracking-wider">
              Scan &amp; Pay With Any UPI App
            </p>
          </div>

          <div className="p-6 flex flex-col items-center space-y-4">
            <div className="p-3 rounded-2xl border-2 border-slate-100 bg-white shadow-inner">
              <canvas ref={canvasRef} className="block" />
            </div>

            <div className="space-y-1">
              <div className="text-sm font-mono font-black text-slate-900">{upiId.trim() || "shop@upi"}</div>
              {amount.trim() && parseFloat(amount) > 0 ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Pay ₹{parseFloat(amount).toFixed(2)}</span>
                </div>
              ) : (
                <div className="text-xs font-bold text-slate-500">
                  Google Pay • PhonePe • Paytm • BHIM
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-100 px-4 py-3 text-[11px] font-bold text-slate-600 border-t border-slate-200">
            Free Counter Standee by <span className="text-emerald-800 font-black">MyShop POS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
