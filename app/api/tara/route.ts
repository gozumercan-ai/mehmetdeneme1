import { NextResponse } from "next/server";

const DEMO = [
  { tarih: "12.07.2026", satici: "Vercel", kategori: "Yazılım & Abonelik", tutar: "480,00 TL", kdv: "80,00 TL" },
  { tarih: "12.07.2026", satici: "WeWork", kategori: "Ofis & Ekipman", tutar: "3.240,50 TL", kdv: "540,08 TL" },
  { tarih: "11.07.2026", satici: "Migros", kategori: "Yemek", tutar: "412,90 TL", kdv: "41,29 TL" },
];

// ANTHROPIC_API_KEY yoksa demo kayıt döner; varsa Claude vision ile fişten alan çıkarır.
export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  const form = await req.formData();
  const fis = form.get("fis") as File | null;

  if (!key || !fis) {
    const k = DEMO[Math.floor(Math.random() * DEMO.length)];
    return NextResponse.json({ demo: true, kayitlar: [k] });
  }

  const b64 = Buffer.from(await fis.arrayBuffer()).toString("base64");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: "claude-haiku-4-5",
      max_tokens: 300,
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: fis.type || "image/jpeg", data: b64 } },
          { type: "text", text: 'Bu fiş/faturadan alanları çıkar. SADECE JSON dön: {"tarih":"GG.AA.YYYY","satici":"...","kategori":"Yazılım & Abonelik|Ofis & Ekipman|Malzeme|Yakıt|Yemek|Kırtasiye|Danışmanlık & Eğitim|Ulaşım|Diğer","tutar":"1.234,56 TL","kdv":"123,45 TL"}' },
        ],
      }],
    }),
  });
  if (!r.ok) return NextResponse.json({ error: `claude hata: ${r.status}` }, { status: 502 });
  const out = await r.json();
  const text = out?.content?.find((b: { type: string }) => b.type === "text")?.text || "{}";
  try {
    const k = JSON.parse(text.replace(/```json|```/g, "").trim());
    return NextResponse.json({ demo: false, kayitlar: [k] });
  } catch {
    return NextResponse.json({ error: "çıkarım okunamadı" }, { status: 502 });
  }
}
