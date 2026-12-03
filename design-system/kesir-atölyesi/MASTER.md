# Kesir Atölyesi — Görsel Sistem

Bu dosya, 8 Ekim 2026 tarihinde sağlanan iki Kesir Atölyesi proje posteri referans alınarak güncellenmiştir.

## Yön

- 3–4. sınıf öğrencileri için neşeli, temiz, yuvarlak ve güven veren eğitim ürünü.
- Sıcak kırık beyaz zemin; beyaz, ince çizgili ve yumuşak gölgeli kartlar.
- Büyük fakat kompakt yerleşime oturan lacivert yuvarlak başlıklar.
- Ana etkileşim rengi mor; mint, sarı ve coral destek renkleri.
- Kesir modelleri her zaman matematiksel veriden üretilen SVG olmalıdır.

## Tokenlar

| Rol | Değer |
|---|---|
| Başlık / lacivert | `#0d2a5e` |
| Mor / ana eylem | `#7138ef` |
| Açık mor | `#f1eaff` |
| Mint | `#68dfc0` |
| Sarı | `#ffc43d` |
| Coral | `#ff7887` |
| Zemin | `#fffdf8` |
| Çizgi | `#dde5ef` |
| Gövde metni | `#58708c` |

## Tipografi

- Başlık: Baloo 2, 700–800.
- Gövde ve UI: Nunito, 400–800.
- Başlık satır aralığı yaklaşık `0.9–1.05`; gövde satır aralığı `1.45–1.6`.

## Bileşenler

- Ana buton: mor yüzey, beyaz metin, 12 px radius, hafif mor gölge.
- İkincil buton: beyaz yüzey, açık mor kenarlık, mor metin.
- Kart: beyaz yüzey, 16–20 px radius, 1 px açık çizgi, düşük yoğunluklu lacivert gölge.
- Aktif menü: mor metin ve 3 px alt çizgi.
- Seçili kesir parçası: mor; boş parça: açık gri; ikisi de lacivert kontur.
- Başarı: mint/yeşil; ipucu: açık sarı; yeniden çalışma: açık coral.

## Responsive

- Masaüstü içerik çerçevesi en fazla 1080 px.
- 820 px altında iki sütunlu çalışma alanları tek sütuna iner.
- 580 px altında ders kartları tek sütun olur.
- Dokunma hedefleri en az 44 px; 390 px görünümde yatay taşma olmamalıdır.

## Varlıklar

- `/public/assets/mascot-girl-fraction.png`: başlangıç maskotu, doğru 3/4 modeli.
- `/public/assets/mascot-boy-success.png`: sonuç maskotu.
- UI ikonları Lucide ailesinden seçilir; yeni emoji veya özel CSS ikon çizimi yapılmaz.
