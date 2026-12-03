# Kesir Atölyesi — Design QA

## Karşılaştırma hedefi

- Kaynak görsel gerçekliği:
  - `/Users/eneskavak/Downloads/Kesir Atölyesi proje posteri.png`
  - `/Users/eneskavak/Downloads/Kesir Atölyesi_ Animasyonlu kesir öğrenimi.png`
- Kaynak piksel ölçüleri: `1024 × 1536` ve `1536 × 1024`.
- Kaynak niteliği: Sekiz ana ürün ekranını ve ortak görsel dili gösteren çok ekranlı sunum panoları.
- Uygulama kanıtları:
  - `artifacts/redesign-home-final-iab.png` — başlangıç, `1280 × 1580`
  - `artifacts/redesign-map-final-iab.png` — öğrenme haritası, `1280 × 895`
  - `artifacts/redesign-lab-final-iab.png` — laboratuvar, `1280 × 1019`
  - `artifacts/redesign-result-iab.png` — sonuç, `1280 × 919`
  - `artifacts/redesign-lab-mobile-iab.png` — mobil laboratuvar, CSS viewport `390 × 844`
- Masaüstü CSS viewport: `1280 × 720`; tam sayfa yakalamaları içerik yüksekliğine göre uzatıldı.
- Yakalama yoğunluğu: In-app Browser çıktısı dosyalarda CSS piksel boyutuna normalize edildi; ayrıca yoğunluk ölçeklemesi uygulanmadı.
- Durum: Yerel ilerleme açık; bir ders tamamlanmış, laboratuvarda `3/4`, sonuç ekranında tamamlanmış 10 soruluk oturum.

## Tam görünüm karşılaştırması

Kaynak panolar ile başlangıç, harita, laboratuvar ve sonuç yakalamaları aynı karşılaştırma girişinde açıldı. Uygulama; kaynakta baskın olan koyu lacivert başlıkları, mor aktif durumları, sıcak kırık beyaz zemini, ince gölgeli beyaz kartları, yuvarlak tipografiyi ve mint/sarı/coral yardımcı renkleri tutarlı biçimde taşıyor. Ekranlar poster panosundaki küçük örneklerin birebir piksel kopyası değil; aynı tasarım sisteminin çalışan, tam genişlikte responsive ürün karşılıklarıdır.

## Odaklı karşılaştırmalar

- Başlangıç: kaynakta kesir modeli ve öğrenci karakteriyle kurulan keşif duygusu; uygulamada matematiksel olarak doğru `3/4` modeli tutan özgün şeffaf maskot, mor CTA ve üç konu kartıyla eşleştirildi.
- Öğrenme haritası: kaynakta `3 + 2` yol düzeni; uygulamada aynı `3 + 2` kart ritmi, ders numarası, tamamlanma işareti ve mor yönlendirme ile korundu.
- Laboratuvar: kaynakta solda kontrol, sağda büyük model; uygulamada aynı düzen, gerçek SVG dilimleri, seçili mor durumlar ve canlı kesir etiketiyle uygulandı.
- Sonuç: kaynakta solda kutlayan öğrenci, sağda büyük skor ve altta konu çubukları; uygulama aynı bilgi sırasını ve görsel ağırlığı kullanıyor.

## Zorunlu yüzey değerlendirmesi

- Fontlar ve tipografi: Baloo 2, kaynak görseldeki yumuşak ve yuvarlak başlık karakterine yakın; Nunito küçük metinlerde okunaklı gövde ailesi sağlıyor. Başlık/gövde ağırlıkları, satır aralıkları ve mobil kırılımlar okunaklı.
- Boşluk ve yerleşim ritmi: 1080 px içerik çerçevesi, 16–20 px kart yarıçapları, kompakt header ve kaynakla uyumlu kart yoğunluğu kullanıldı. Mobil 390 px görünümde yatay taşma yok (`scrollWidth = innerWidth = 390`).
- Renkler ve tokenlar: Lacivert `#0d2a5e`, mor `#7138ef`, mint, sarı ve coral tokenları kaynak paletiyle eşleşiyor. Seçim, ilerleme ve başarı durumları yalnızca renkle anlatılmıyor.
- Görsel kalite ve varlık doğruluğu: Başlangıç ve sonuç maskotları proje için ayrı, yüksek çözünürlüklü ve gerçek alfa kanallı PNG olarak üretildi. Model görselleri dekorasyon değil, matematiksel duruma bağlı SVG bileşenleri olmaya devam ediyor.
- Metin ve içerik: Türkçe metinler 3–4. sınıf düzeyinde kısa, somut ve referansın “Gör • Dene • Anla” yaklaşımıyla uyumlu.
- İkonlar: Tüm UI ikonları tek Lucide ailesinden; özel resim yerine ikon gereken yerlerde tutarlı stroke ağırlığı kullanıldı.
- Etkileşim ve erişilebilirlik: Klavye odağı, 44 px üzeri hedefler, azaltılmış hareket, `aria-live` geri bildirim ve semantik düğmeler korundu.

## Karşılaştırma geçmişi

### İlk geçiş bulguları

- [P1] Eski sıcak-atölye renkleri ve aşırı büyük editorial başlıklar kaynakla uyuşmuyordu.
  - Düzeltme: Baloo 2/Nunito, lacivert–mor token sistemi ve daha kompakt ürün ölçeği uygulandı.
- [P1] Kaynaktaki karakter illüstrasyonları yoktu.
  - Düzeltme: Matematiksel olarak doğru `3/4` tutan kız ve sonuç kutlayan erkek maskot, şeffaf PNG varlıkları olarak üretildi ve yerleştirildi.
- [P2] Laboratuvar düzeninde model ve kontrol sütunları kaynağa göre ters konumdaydı.
  - Düzeltme: Kontroller sola, etkileşimli büyük model sağa alındı; mobilde kontroller üste yığıldı.
- [P2] Değerlendirme ilerlemesi kaynakta 10 nokta iken uygulamada tek çubuktu.
  - Düzeltme: Semantik etiketi korunan 10 noktalı ilerleme göstergesi eklendi.
- [P2] Sonuç ekranında maskot ve konu başarı çubukları eksikti.
  - Düzeltme: Kutlama maskotu, büyük `x/10` skoru ve üç konu çubuğu eklendi.

### Sonraki karşılaştırma

Yukarıdaki düzeltmelerden sonra başlangıç, öğrenme haritası, laboratuvar ve sonuç ekranları yeniden yakalandı. Açık P0/P1/P2 görsel veya kullanılabilirlik farkı kalmadı. Kaynaktaki küçük konfeti işaretlerinin sayısı ve posterin dekoratif dağ/ağaç çizimleri uygulamaya taşınmadı; bunlar temel ürün hiyerarşisini etkilemeyen P3 dekorasyon farkları olarak kabul edildi.

## Tarayıcı doğrulaması

- Ana sayfa → ders → laboratuvar rotaları açıldı.
- Laboratuvarda model `Daire`, payda `6` seçildi ve bir dilim tıklanınca `1/6` özeti doğrulandı.
- Ders akışında tahmin adımı geçildi; üç parça seçildi ve `3/4` açıklama düğmesinin etkinleştiği doğrulandı.
- On soruluk değerlendirme UI üzerinden tamamlandı ve sonuç ekranına geçildi.
- 390 px mobil laboratuvarında yatay taşma olmadığı doğrulandı.
- Tarayıcı konsolunda hata veya uyarı bulunmadı.

## Sonuç

final result: passed

## 2026-11-05 — 3. sınıf ders anlatımı

- Kullanıcının verdiği MEB Matematik 3. Sınıf 1. Kitap (2026), basılı s. 86–106 incelendi; PDF sayfa örnekleri render edilerek model ve örnek bağlamları kontrol edildi.
- Üç kitap başlığı altında 9 ders; tarihli MEB ek kaynağından 1 ayrı keşif. 40 sahne, 10 çözümlü örnek, 10 model etkinliği, 20 çıkış sorusu ve 10 tahmin sorusu.
- Gerçek tarayıcıda 1280 px ders haritası, 768 px menü ve 360 px ders ekranı incelendi. Tablet menüsü 960 px altında iki satıra geçirildi.
- Tip kontrolü, ESLint ve üretim derlemesi başarılı. 25 birim/içerik testi başarılı.
- 38 Playwright senaryosu masaüstü ve mobil projelerde doğrulandı. Son tam turda 34 geçti; dört masaüstü testinde zaman aşımı görüldü ve bu dört test ayrı tekrar çalıştırmada 5,4 saniyede geçti.
- Duraklatma sonrası SVG değişmediği doğrulandı. Canlı sistem azaltılmış hareket değişimi algılanıyor; statik adımlar ve açıklamalar korunuyor.
- Ders tamamlanması yenilemeden sonra haritada korunuyor. Yanlış ilk yanıtın ardından doğru yanıtla ilerleme, klavye seçimi ve 4./5. sınıf bekleme ekranları doğrulandı.
- Mevcut genel değerlendirme soru havuzu korunmuştur; yeni konular ders içindeki iki soruluk kontrollerde ölçülür.
