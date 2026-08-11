# fscan — Serbest çalışanın gider defteri

Fiş/fatura fotoğrafını yükle, yapay zeka okusun: tutar, KDV, tarih, satıcı ve kategori otomatik çıkar, tabloya eklenir, ay sonu Excel/CSV olarak inar. Ay sonu fiş biriktirme derdi biter; muhasebeciye tek dosya gider.

## En kolay yol: Claude Code ile kur ve canlıya al

1. Bu klasörde terminal aç ve `claude` yaz (Claude Code kuruluysa; değilse claude.com/code adresinden indir).
2. Şunu söyle: **"Kuruluma başla"** — Claude sana marka adını, renklerini ve logonu sorar, bütün değişiklikleri kendisi yapar.
3. Bittiğinde **"canlıya al"** de — Claude uygulamayı senin adına internete açar (Vercel, ücretsiz katman yeter).

Kod bilmene gerek yok; dosyalara elle dokunmazsın. Manuel kurulum istersen aşağıdaki adımlar da geçerli.

## Sayfalar
- **`/`** — Satış landing sayfası (nasıl çalışır + fiyatlar).
- **`/app`** — Uygulama: fiş yükle → AI okur (tutar/KDV/tarih/satıcı/kategori) → tabloya eklenir → Excel/CSV indir.

## 3 adımda çalıştır
1. `npm install`
2. `npm run dev`
3. Tarayıcıda `http://localhost:3000` (satış) ve `/app`.

## Demo / canlı
Anahtar yoksa uygulama **demo kayıt** döndürür (denemek için yeterli). Gerçek okuma için `.env.local` dosyasına `ANTHROPIC_API_KEY=...` ekle; model `claude-haiku-4-5` (görsel), fiş başına maliyet kuruşlar seviyesinde.

## Nasıl çalışır (teknik)
- Fiş görseli `app/api/tara/route.ts` üzerinden Claude görsel modeline gider; alanlar (tutar, KDV, tarih, satıcı, kategori) çıkarılır. Anahtar yoksa demo kayıt döner.
- Kategori listesi `api/tara` route'unda; kitleye göre (serbest çalışan/esnaf/şoför) landing metni ve kategoriler değiştirilir (bkz. CLAUDE.md).
- Kayıtlar tabloda tutulur; Excel/CSV dışa aktarım client-side üretilir.

## Notlar
- Bu araç muhasebe **öncesi** bir düzenleyicidir; resmi beyan/e-defter yerine geçmez.
- Fiyat sayfada: **0 TL** 10 fiş / **300 TL/ay** sınırsız + Excel.
