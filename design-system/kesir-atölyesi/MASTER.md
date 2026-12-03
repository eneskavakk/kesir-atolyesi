# Kesir Atölyesi — Görsel Sistem (Fiziksel Montessori & Bilim Atölyesi)

## Yön

- 3, 4 ve 5. sınıf öğrencileri ve akademik değerlendirme için fiziksel, dokunsal (tactile) Montessori ahşap-seramik-pirinç matematik atölyesi.
- AI-mor (`#7138ef`) şablon estetiği tamamen terk edilmiştir.
- Sıcak huş ağacı/kağıt atölye zemini (`#f6f4ee`), **Double-Bezel (Doppelrand)** tepsi çerçeveleri (`#eae4d7` dış yuva + `#ffffff` iç çekirdek).
- Fiziksel 3B mekanik basma hissi veren kiremit/tangelo (`#e85d2a`) ana eylem tuşları; kobalt mavi (`#1d5bd6`) ve botanik zümrüt (`#138a63`) matematiksel parça kodlaması.
- Kesir modelleri her zaman matematiksel veriden üretilen çok katmanlı, pahlı (beveled) ve gölgeli kesin SVG bileşenleridir.

## Tokenlar

| Rol | Değer |
|---|---|
| Derin Mürekkep / Lacivert | `#0f2439` |
| Ana Eylem (Tangelo / Kiremit) | `#e85d2a` (alt dudak `#b23d12`) |
| Birincil Kesir Parçası (Kobalt) | `#1d5bd6` (alt dudak `#123e99`) |
| Denklik / Doğrulama (Zümrüt) | `#138a63` |
| Tam Bütün / Yıldız (Kehribar) | `#f2a918` |
| Atölye Zemini | `#f6f4ee` |
| Doppelrand Çerçeve | `#eae4d7` / `#d7cfbe` |
| İkincil Metin | `#475b70` |

## Bileşen Mimarisi

- **Yüzen Ada Menüsü (Floating Pill Dock):** Üstten ayrık, yuvarlatılmış kapsül menü ve yay fiziğiyle kayan aktif sekme göstergesi.
- **Double-Bezel Tezgâh Kartları:** Dış ahşap/taş yuva içinde yükseltilmiş beyaz çalışma yüzeyi.
- **Fiziksel 3B Tuşlar:** `999px` tam hap form, 4px alt kenar dudağı ve `:active` durumunda mekanik aşağı basılma.
- **Saha Modelleri:** Radyal ayrılan dilimler (exploded wedges), sıvı ölçü beheri, lazer hizalamalı kesir duvarı ve hareketli kefeli pirinç terazi.
