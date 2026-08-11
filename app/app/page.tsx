"use client";

import { useState } from "react";
import Link from "next/link";

type Kayit = { tarih: string; satici: string; kategori: string; tutar: string; kdv: string };

export default function App() {
  const [busy, setBusy] = useState(false);
  const [rows, setRows] = useState<Kayit[]>([]);
  const [demo, setDemo] = useState(false);

  async function handleFile(f?: File) {
    setBusy(true);
    const body = new FormData();
    if (f) body.append("fis", f);
    const r = await fetch("/api/tara", { method: "POST", body });
    const d = await r.json();
    setDemo(!!d.demo);
    setRows((p) => [...(d.kayitlar || []), ...p]);
    setBusy(false);
  }

  function csv() {
    const h = "Tarih;Satıcı;Kategori;Tutar;KDV\n";
    const b = rows.map((r) => [r.tarih, r.satici, r.kategori, r.tutar, r.kdv].join(";")).join("\n");
    const blob = new Blob(["﻿" + h + b], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "fscan-masraflar.csv";
    a.click();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <nav className="mb-8 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl font-bold">
          fscan<span className="text-[var(--accent)]">.</span>
        </Link>
        <span className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-xs text-[var(--muted)]">
          Deneme: 10 fiş hakkın var
        </span>
      </nav>

      {busy ? (
        <div className="card grid place-items-center gap-4 p-14 text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--line)] border-t-[var(--accent)]" />
          <p className="font-display text-xl font-bold">Fiş okunuyor…</p>
          <p className="text-sm text-[var(--muted)]">Tutar, KDV, tarih ve kategori çıkarılıyor</p>
        </div>
      ) : (
        <label className="card grid cursor-pointer place-items-center gap-3 border-2 border-dashed !border-[var(--accent)]/40 p-10 text-center transition hover:!border-[var(--accent)]">
          <span className="text-4xl">🧾</span>
          <span className="font-display text-xl font-bold">Fişi buraya bırak ya da çek</span>
          <span className="btn mt-1 !py-2.5 text-sm">Fiş Seç</span>
          <input type="file" accept="image/*" capture="environment" className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])} />
        </label>
      )}

      {demo && (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Demo mod: örnek fiş verisiyle gösteriliyor. Gerçek okuma için <code>ANTHROPIC_API_KEY</code> ekleyin (README).
        </p>
      )}

      {rows.length > 0 && (
        <div className="card mt-6 overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <span className="font-display font-bold">Masraf defteri · {rows.length} fiş</span>
            <button onClick={csv} className="btn !py-2 text-sm">Excel/CSV indir</button>
          </div>
          <table className="w-full text-sm">
            <thead><tr className="text-left text-[var(--muted)]"><th className="px-4 py-2">Tarih</th><th>Satıcı</th><th>Kategori</th><th className="text-right">Tutar</th><th className="pr-4 text-right">KDV</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  <td className="px-4 py-2">{r.tarih}</td><td>{r.satici}</td>
                  <td><span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs text-[var(--accent)]">{r.kategori}</span></td>
                  <td className="text-right font-semibold">{r.tutar}</td><td className="pr-4 text-right">{r.kdv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
