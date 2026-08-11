import Link from "next/link";

const KATEGORILER = [
  { ad: "Yazılım & Abonelik", icon: "💻", not: "Hosting, SaaS araçları, tasarım/kod lisansları; aylık abonelikler." },
  { ad: "Ofis & Ekipman", icon: "🧰", not: "Coworking, bilgisayar, ekipman; işin için aldığın her şey." },
  { ad: "Malzeme", icon: "🔧", not: "Hırdavat, tedarikçi, sarf malzemesi." },
  { ad: "Yakıt", icon: "⛽", not: "Opet, Shell, BP; benzin, mazot, LPG fişleri." },
  { ad: "Yemek", icon: "🍽️", not: "İş yemekleri, ofis atıştırmalıkları, müşteri ağırlama." },
  { ad: "Kırtasiye", icon: "🖊️", not: "Ofis, kâğıt, kartuş; küçük ama biriken masraflar." },
  { ad: "Danışmanlık & Eğitim", icon: "🎓", not: "Kurs, sertifika, dış kaynak; mesleki gelişim masrafları." },
  { ad: "Ulaşım", icon: "🚕", not: "Taksi, otopark, uçak, kargo; yoldaki masraflar." },
  { ad: "Diğer", icon: "🧾", not: "Kalıp bulunmayan fişler; hepsi yine de tabloda." },
];

const FEATURES = [
  { t: "Fotoğrafı okur", d: "Buruşuk, soluk, eğik ya da loş ışıkta çekilmiş fiş fark etmez. Yazar kasa fişini de e-arşiv faturasını da okur." },
  { t: "Alanları çıkarır", d: "Tutar, KDV, tarih ve satıcı adı fişin üstünden otomatik okunur. Tek tek yazmakla uğraşmazsın." },
  { t: "Kategoriye ayırır", d: "Yakıt, malzeme, yemek, kırtasiye, ulaşım… Her fiş işine uygun kategoriyle etiketlenir." },
  { t: "Masraf defteri", d: "Bütün fişler tek tabloda, tarihe göre sıralı. Ay boyunca büyüyen, kendini yazan bir defter." },
  { t: "Excel/CSV dışa aktarma", d: "Tek tıkla Excel uyumlu dosya. Ay sonunda muhasebecine dağınık fiş yerine tek tablo gönder." },
  { t: "Fişlerin saklanmaz", d: "Fişin okunduğu an sunucudan silinir. Yalnızca çıkan tablo sende kalır, fotoğraf hiçbir yerde tutulmaz." },
];

const USES = [
  { t: "Serbest çalışan", d: "Freelance gider takibi, elle Excel derdi olmadan. Gelir gider dengeni tek bakışta gör." },
  { t: "Esnaf & usta", d: "Torpidodaki, çekmecedeki fiş yığını yerine tek masraf defteri. Ay sonu muhasebe telaşı biter." },
  { t: "Şoför & kurye", d: "Yakıt, otopark, köprü fişleri günün sonunda değil, çekildiği an deftere düşer." },
  { t: "Mali müşavir", d: "Müvekkilinden dağınık fiş yerine düzenli tablo al. Veri girişi saatlerini geri kazan." },
];

const FAQ = [
  { q: "Buruşuk ya da soluk fişi okur mu?", a: "Çoğunlukla evet. fscan buruşuk, hafif soluk ve eğik çekilmiş fişleri okuyacak şekilde çalışır. Yazı iyice silindiyse okunamayan alanı sana bırakır; tabloda elle düzeltebilirsin." },
  { q: "Fişlerimin fotoğrafı saklanıyor mu?", a: "Hayır. Fiş okunduktan hemen sonra fotoğraf sunucudan silinir. Yalnızca çıkarılan tablo (tutar, KDV, tarih, satıcı, kategori) sende kalır." },
  { q: "Resmi beyan ya da yasal defter yerine geçer mi?", a: "Hayır. fscan muhasebe öncesi bir düzenleyicidir; fişlerini derli toplu bir tabloya çevirir. Resmi beyan, e-fatura ya da yasal defter yerine geçmez. Beyan için mali müşavirinle çalış." },
  { q: "Hangi formatta dışa aktarabilirim?", a: "Excel'in doğrudan açtığı CSV dosyası (noktalı virgül ayraç, Türkçe karakter uyumlu). Excel, Google E-Tablolar ve muhasebe programlarının çoğu sorunsuz okur." },
  { q: "Başlamak için kart gerekiyor mu?", a: "Hayır. İlk 10 fişi kart girmeden tarayabilirsin. Beğenirsen aylık plana geçersin, istediğin an iptal edersin." },
];

/* Fiş fotoğrafı → çıkarılan alanlar görseli. Boş public/demo klasörü olduğu için
   görsel tamamen işaretleme ile kuruldu (kırık <img> yerine). */
function ReceiptToTable({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-4 ${className}`}>
      {/* Fişin fotoğrafı (mock) */}
      <div
        className="mx-auto w-full max-w-[15rem] -rotate-2 rounded-lg bg-[#fffdf7] p-5 font-mono text-[11px] leading-relaxed text-[#3a3a3a] shadow-[0_20px_45px_-25px_rgba(18,40,31,.6)] ring-1 ring-black/5"
      >
        <p className="text-center text-sm font-bold tracking-wide">VERCEL INC.</p>
        <p className="mb-2 text-center text-[10px] text-[#8a8a8a]">Fatura · No: 4471</p>
        <div className="border-t border-dashed border-[#cfcfcf]" />
        <div className="flex justify-between py-1"><span>Pro Plan</span><span className="tabular-nums">400,00</span></div>
        <div className="flex justify-between py-1 text-[#8a8a8a]"><span>KDV %20</span><span className="tabular-nums">80,00</span></div>
        <div className="border-t border-dashed border-[#cfcfcf]" />
        <div className="flex justify-between py-1 font-bold"><span>TOPLAM</span><span className="tabular-nums">480,00</span></div>
        <p className="pt-1 text-[10px] text-[#8a8a8a]">12.07.2026 · 14:32</p>
        <div aria-hidden="true" className="mt-3 h-6 w-full" style={{ background: "repeating-linear-gradient(90deg, #2a2a2a 0 2px, transparent 2px 5px)" }} />
      </div>

      {/* Okuma oku */}
      <div aria-hidden="true" className="flex items-center justify-center gap-2 text-[var(--accent)]">
        <span className="h-px w-8 bg-[var(--accent)]/40" />
        <span className="text-xl">↓</span>
        <span className="text-xs font-semibold uppercase tracking-widest">fscan okudu</span>
        <span className="text-xl">↓</span>
        <span className="h-px w-8 bg-[var(--accent)]/40" />
      </div>

      {/* Çıkarılan alanlar */}
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <p className="font-display font-bold">Deftere eklendi</p>
          <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-[var(--accent)] text-xs font-bold text-white">✓</span>
        </div>
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5"><dt className="text-[var(--muted)]">Tarih</dt><dd className="tabular-nums font-medium">12.07.2026</dd></div>
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5"><dt className="text-[var(--muted)]">Satıcı</dt><dd className="font-medium">Vercel Inc.</dd></div>
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5"><dt className="text-[var(--muted)]">Kategori</dt><dd><span className="rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">Yazılım & Abonelik</span></dd></div>
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-2.5"><dt className="text-[var(--muted)]">Tutar</dt><dd className="tabular-nums font-bold">480,00 TL</dd></div>
          <div className="flex items-center justify-between"><dt className="text-[var(--muted)]">KDV</dt><dd className="tabular-nums font-medium">80,00 TL</dd></div>
        </dl>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <main>
      {/* NAV */}
      <nav className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-2xl font-bold">fscan<span className="text-[var(--accent)]">.</span></span>
          <div className="hidden items-center gap-7 text-sm text-[var(--muted)] md:flex">
            <a href="#nasil" className="transition hover:text-[var(--ink)] focus-visible:text-[var(--ink)]">Nasıl çalışır</a>
            <a href="#kategoriler" className="transition hover:text-[var(--ink)] focus-visible:text-[var(--ink)]">Kategoriler</a>
            <a href="#kimler" className="transition hover:text-[var(--ink)] focus-visible:text-[var(--ink)]">Kimler için</a>
            <a href="#fiyat" className="transition hover:text-[var(--ink)] focus-visible:text-[var(--ink)]">Fiyat</a>
          </div>
          <Link href="/app" className="btn !px-5 !py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Fiş tara</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Serbest çalışanın gider defteri</p>
          <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] text-balance md:text-6xl">Fişi çek, masraf defterin kendini yazsın.</h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">
            Torpidodaki, çekmecedeki fiş yığınına son. Fişini çek; fscan tutarı, KDV'yi, tarihi ve satıcıyı okusun,
            işine göre kategorilesin. Ay sonunda muhasebecine <b className="text-[var(--ink)]">tek Excel</b> gönder.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/app" className="btn focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Ücretsiz dene → 10 fiş hediye</Link>
            <a href="#nasil" className="btn btn-ghost">Nasıl çalışıyor?</a>
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
            <span>✓ Kart gerekmez</span><span>✓ Fişlerin saklanmaz</span><span>✓ Excel/CSV çıktı</span>
          </p>
        </div>
        <ReceiptToTable />
      </section>

      {/* CONTEXT STRIP */}
      <section className="border-y border-[var(--line)] bg-white/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-6 py-5 text-sm font-medium text-[var(--muted)]">
          <span className="text-[11px] uppercase tracking-widest">Kimler kullanıyor</span>
          <span>Serbest çalışan</span><span aria-hidden="true">·</span><span>Esnaf & usta</span><span aria-hidden="true">·</span><span>Şoför & kurye</span><span aria-hidden="true">·</span><span>Mali müşavir</span>
        </div>
      </section>

      {/* SHOWCASE — fiş yığını değil, tek tablo */}
      <section id="ornek" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Örnek</p>
            <h2 className="font-display mt-3 text-4xl font-bold leading-tight text-balance md:text-5xl">Fiş yığını değil, tek tablo.</h2>
            <p className="mt-5 text-lg text-[var(--muted)]">
              fscan bir arşiv değil, bir defter. Her fişi tutar, KDV, tarih, satıcı ve kategori olarak okur;
              hepsini tarihe göre sıralı tek tabloya dizer. Ay sonunda aradığın fiş çekmecede değil,
              tablonun içinde.
            </p>
            <ul className="mt-6 space-y-3">
              {["Tutar ve KDV fişin üstünden okunur", "İşine göre kategoriye ayrılır", "Excel uyumlu tek dosyaya aktarılır"].map((x) => (
                <li key={x} className="flex items-start gap-3 text-[var(--ink)]"><span aria-hidden="true" className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] text-[11px] font-bold text-white">✓</span>{x}</li>
              ))}
            </ul>
          </div>
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
              <span className="font-display font-bold">Masraf defteri · Temmuz</span>
              <span className="rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent)]">6 fiş</span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[var(--muted)]">
                  <th className="px-4 py-2 font-medium">Tarih</th><th className="font-medium">Satıcı</th><th className="font-medium">Kategori</th><th className="pr-4 text-right font-medium">Tutar</th>
                </tr>
              </thead>
              <tbody>
                {[["12.07", "Vercel", "Yazılım & Abonelik", "480,00"],
                  ["12.07", "WeWork", "Ofis & Ekipman", "3.240,50"],
                  ["11.07", "Migros", "Yemek", "412,90"],
                  ["10.07", "Udemy", "Danışmanlık & Eğitim", "415,00"],
                  ["09.07", "BiTaksi", "Ulaşım", "184,00"],
                  ["08.07", "Adobe CC", "Yazılım & Abonelik", "2.100,00"]].map((r) => (
                  <tr key={r[0] + r[1]} className="border-t border-[var(--line)]">
                    <td className="px-4 py-2 tabular-nums">{r[0]}</td>
                    <td>{r[1]}</td>
                    <td><span className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs text-[var(--accent)]">{r[2]}</span></td>
                    <td className="pr-4 text-right font-semibold tabular-nums">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-[var(--line)] px-4 py-3 text-right text-xs text-[var(--muted)]">Toplam KDV: <span className="tabular-nums font-semibold text-[var(--ink)]">1.360,44 TL</span> · Excel'e aktarılmaya hazır</p>
          </div>
        </div>
      </section>

      {/* KATEGORİLER */}
      <section id="kategoriler" className="border-y border-[var(--line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Kategoriler</p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Her fiş, doğru rafa</h2>
            <p className="mt-4 text-lg text-[var(--muted)]">fscan fişi okurken işine göre bir kategori seçer. Ay sonunda nereye ne harcadığını tek bakışta görürsün.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KATEGORILER.map((k) => (
              <div key={k.ad} className="card p-6">
                <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent)]/10 text-2xl">{k.icon}</span>
                <h3 className="font-display mt-4 text-xl font-bold">{k.ad}</h3>
                <p className="mt-2 text-[var(--muted)]">{k.not}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ÖZELLİKLER */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Özellikler</p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Elle yazmakla uğraşmadan, düzenli defter</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div key={f.t} className="card p-7">
              <span className="font-display text-2xl font-bold tabular-nums text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display mt-3 text-xl font-bold">{f.t}</h3>
              <p className="mt-2 text-[var(--muted)]">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NASIL ÇALIŞIR */}
      <section id="nasil" className="border-y border-[var(--line)] bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Nasıl çalışır</p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Üç adım, üç saniye</h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
            {[["1", "Çek", "Fişin fotoğrafını çek ya da yükle. Buruşuk, soluk, eğik fark etmez."],
              ["2", "fscan okusun", "Tutar, KDV, tarih ve satıcı çıkarılır; fiş işine göre kategoriye ayrılır."],
              ["3", "Aktar", "Ay sonunda tek tıkla Excel/CSV indir, muhasebecine gönder, bitti."]].map(([n, t, d]) => (
              <div key={n} className="card p-7">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--accent)] font-display text-lg font-bold text-white">{n}</span>
                <h3 className="font-display mt-4 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[var(--muted)]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KULLANIM ALANLARI */}
      <section id="kimler" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Kimler için</p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Fiş biriktiren herkes için</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USES.map((u) => (
            <div key={u.t} className="card p-7">
              <h3 className="font-display text-xl font-bold">{u.t}</h3>
              <p className="mt-2 text-[var(--muted)]">{u.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KARŞILAŞTIRMA */}
      <section className="border-y border-[var(--line)] bg-white/60">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Karşılaştırma</p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Fiş çilesi yerine fscan</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card p-7">
              <h3 className="font-semibold text-[var(--muted)]">Fiş biriktir + elle Excel</h3>
              <ul className="mt-4 space-y-3 text-[var(--muted)]">
                <li>Torpido, çekmece, poşet dolusu fiş</li>
                <li>Soluk fişin yazısı ay sonu okunmuyor</li>
                <li>Her satırı tek tek Excel'e yazma</li>
                <li>Muhasebeciye dağınık deste teslim</li>
              </ul>
            </div>
            <div className="card border-[var(--accent)] p-7">
              <h3 className="font-semibold text-[var(--accent)]">fscan</h3>
              <ul className="mt-4 space-y-3 text-[var(--ink)]">
                <li>Fişi çektiğin an deftere düşer</li>
                <li>Tutar, KDV, tarih otomatik okunur</li>
                <li>Kategoriye ayrılmış tek tablo</li>
                <li>Ay sonunda tek Excel dosyası</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FİYAT */}
      <section id="fiyat" className="mx-auto max-w-5xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Fiyat</p>
          <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Basit, kartsız başlar</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
          <div className="card p-8">
            <h3 className="font-semibold">Deneme</h3>
            <p className="font-display mt-2 text-4xl font-bold tabular-nums">0 TL</p>
            <ul className="mt-5 space-y-2.5 text-[var(--muted)]">
              <li>✓ 10 fiş tarama</li><li>✓ Kategori + KDV çıkarımı</li><li>✓ Kart gerekmez</li><li className="opacity-60">✗ Excel/CSV dışa aktarma</li>
            </ul>
            <Link href="/app" className="btn btn-ghost mt-6 w-full focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Ücretsiz dene</Link>
          </div>
          <div className="card relative border-[var(--accent)] p-8 shadow-[0_24px_60px_-40px_rgba(14,122,95,.6)]">
            <span className="absolute -top-3 right-6 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">EN SEVİLEN</span>
            <h3 className="font-semibold">Serbest çalışan</h3>
            <p className="font-display mt-2 text-4xl font-bold tabular-nums">300 TL<span className="text-base font-normal text-[var(--muted)]">/ay</span></p>
            <ul className="mt-5 space-y-2.5 text-[var(--ink)]">
              <li>✓ Sınırsız fiş</li><li>✓ Excel/CSV dışa aktarma</li><li>✓ Aylık KDV özeti</li><li>✓ İstediğin an iptal</li>
            </ul>
            <Link href="/app" className="btn mt-6 w-full focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Hemen başla</Link>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="border-t border-[var(--line)] bg-white/60">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">SSS</p>
            <h2 className="font-display mt-3 text-4xl font-bold text-balance md:text-5xl">Sık sorulanlar</h2>
          </div>
          <div className="mt-10 divide-y divide-[var(--line)]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold focus-visible:text-[var(--accent)]">
                  {f.q}
                  <span aria-hidden="true" className="text-[var(--muted)] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[var(--muted)]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SON CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="font-display text-4xl font-bold leading-tight text-balance md:text-6xl">Fiş yığınını<br />bugün bitir.</h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-[var(--muted)]">Kart gerekmez, fişlerin saklanmaz. İlk 10 fiş hediye.</p>
        <Link href="/app" className="btn mx-auto mt-8 !px-8 !py-4 text-base focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Fişini tara →</Link>
      </section>

      <footer className="border-t border-[var(--line)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-[var(--muted)] md:flex-row">
          <span className="font-display text-lg font-bold text-[var(--ink)]">fscan<span className="text-[var(--accent)]">.</span></span>
          <span className="text-center md:text-right">Fişler okunduktan sonra sunucudan silinir · fscan muhasebe öncesi düzenleyicidir, resmi beyan yerine geçmez</span>
        </div>
      </footer>
    </main>
  );
}
