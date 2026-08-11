# fscan — kişiselleştirme rehberi
Sırayla sor ve uygula: 1) Marka adı (vars. fscan) → layout+nav+CTA. 2) Renk (vars. #0e7a5f) → globals --accent. 3) Hedef kitle (vars. serbest çalışan; alternatif: esnaf/usta, şoför) → landing metinleri + kategoriler (api/tara route'taki kategori listesi). 4) Fiyat (vars. 300 TL/ay).
Kurallar: em dash yok; fiyat "300 TL" biçiminde; tasarım sistemini koru (tek aksan).


## Logo ekleme (kişiselleştirmenin parçası, marka adından hemen sonra sor)

"Logon var mı? Dosyayı (png/jpg/svg) bu klasöre bırakman yeterli, ben yerleştiririm."
- Dosya verirse: `public/logo.png` olarak kopyala. Sol menüde/üst barda marka adının yanına koy (yükseklik ~28px, köşeleri hafif yuvarlat); landing sayfasındaki marka adının yanına da ekle.
- Aynı görseli `app/icon.png` olarak da kaydet; Next.js bunu otomatik favicon yapar.
- Logo yoksa: "Sorun değil, marka adının baş harfinden şık bir rozet zaten var; logon hazır olunca dosyayı bırakman yeterli" de.
- Logoyu yerleştirdikten sonra kullanıcıya ekranda nasıl göründüğünü kontrol ettir.
