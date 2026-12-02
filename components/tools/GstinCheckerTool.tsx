"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

const STATE_CODES: Record<string, string> = {
  "01": "Jammu & Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh",
  "05": "Uttarakhand", "06": "Haryana", "07": "Delhi", "08": "Rajasthan",
  "09": "Uttar Pradesh", "10": "Bihar", "11": "Sikkim", "12": "Arunachal Pradesh",
  "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura",
  "17": "Meghalaya", "18": "Assam", "19": "West Bengal", "20": "Jharkhand",
  "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh", "24": "Gujarat",
  "26": "Dadra & Nagar Haveli and Daman & Diu", "27": "Maharashtra", "29": "Karnataka",
  "30": "Goa", "31": "Lakshadweep", "32": "Kerala", "33": "Tamil Nadu",
  "34": "Puducherry", "35": "Andaman & Nicobar Islands", "36": "Telangana",
  "37": "Andhra Pradesh", "38": "Ladakh",
};

const MOD36_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function verifyGstinChecksum(gstin: string): boolean {
  if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gstin)) return false;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const code = MOD36_CHARS.indexOf(gstin[i]);
    if (code === -1) return false;
    const factor = i % 2 === 0 ? 1 : 2;
    const product = code * factor;
    sum += Math.floor(product / 36) + (product % 36);
  }
  const checkDigit = MOD36_CHARS[(36 - (sum % 36)) % 36];
  return gstin[14] === checkDigit;
}

/** Validates 15-digit Indian GSTIN syntax, Mod-36 checksum, State Jurisdiction, and PAN. */
export default function GstinCheckerTool() {
  const [gstin, setGstin] = useState("33AAACT2727Q1ZW");
  const normalized = gstin.trim().toUpperCase();
  const stateCode = normalized.slice(0, 2);
  const stateName = STATE_CODES[stateCode] ?? "Unknown State Code";
  const pan = normalized.length >= 12 ? normalized.slice(2, 12) : "—";
  const isValidFormat = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(normalized);
  const isChecksumValid = isValidFormat && verifyGstinChecksum(normalized);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div>
        <label htmlFor="gstin-input" className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
          Enter 15-Digit GSTIN
        </label>
        <input
          id="gstin-input"
          type="text"
          maxLength={15}
          value={gstin}
          onChange={(e) => setGstin(e.target.value.toUpperCase())}
          placeholder="e.g. 33ABCDE1234F1Z5"
          className="w-full max-w-lg px-4 py-3.5 rounded-xl border-2 border-slate-300 font-mono text-lg font-black text-slate-900 uppercase focus:outline-none focus:border-emerald-600"
        />
      </div>

      <div
        className={`p-5 rounded-2xl border-2 flex items-start gap-3 ${
          isChecksumValid
            ? "bg-emerald-50 border-emerald-300 text-emerald-950"
            : "bg-amber-50 border-amber-300 text-amber-950"
        }`}
      >
        {isChecksumValid ? (
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
        ) : (
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0" />
        )}
        <div>
          <div className="font-black text-base">
            {isChecksumValid
              ? "Valid GSTIN Format & Mod-36 Check Digit"
              : normalized.length === 15
              ? "Invalid GSTIN Check Digit or Structure"
              : `Enter all 15 characters (${normalized.length}/15)`}
          </div>
          <p className="text-xs font-medium mt-1 opacity-85">
            {isChecksumValid
              ? `Use ${stateCode === "33" ? "CGST + SGST for intra-state Tamil Nadu billing" : `State code ${stateCode} (${stateName}) vs your store state for CGST/SGST vs IGST.`}`
              : "Check digits 1–2 (state code), 3–12 (PAN), 14th character (must be 'Z'), and 15th checksum character."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold uppercase text-slate-500">State Jurisdiction</div>
          <div className="text-base font-black text-slate-900 mt-1">
            {stateCode || "—"} · {stateName}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold uppercase text-slate-500">Embedded PAN</div>
          <div className="text-base font-mono font-black text-slate-900 mt-1">{pan}</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold uppercase text-slate-500">Entity Registration #</div>
          <div className="text-base font-mono font-black text-slate-900 mt-1">
            {normalized.length >= 13 ? normalized[12] : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
