# Kesir Atölyesi

Kesir Atölyesi, 8–10 yaş grubundaki öğrencilerin bir bütünün eş parçalarını, pay–payda ilişkisini ve basit kesirleri etkileşimli SVG modelleriyle keşfetmesi için hazırlanmış Türkçe bir eğitim uygulamasıdır.

## Kurulum

Gereksinim: Node.js 20.19+ veya 22.12+.

```bash
npm install
npm run dev
```

Uygulama varsayılan olarak `http://127.0.0.1:4173` adresinde açılır.

## Komutlar

- `npm run dev`: geliştirme sunucusu
- `npm run build`: tip kontrolü ve üretim derlemesi
- `npm run typecheck`: TypeScript denetimi
- `npm run lint`: ESLint denetimi
- `npm test`: Vitest birim testleri
- `npm run test:e2e`: Playwright tarayıcı testleri

Playwright ilk kez çalıştırılacaksa Chromium kurulumu gerekebilir:

```bash
npx playwright install chromium
```

## Demo akışı

Ders anlatımı dört öğrenci kontrollü adımdan oluşur: günlük hayat hikâyesi, kavramı görme, etkileşimli deneme ve iki soruluk mini kontrol. Ekranlar otomatik ilerlemez.

1. Ana sayfadan **Öğrenmeye başla** seçilir.
2. “Pay: Kaç parça seçildi?” dersinde bütün dört eş parçaya ayrılır.
3. Üç pizza dilimi sürüklenerek veya dokunarak tabağa taşınır; `3/4` oluşturulur ve açıklama görülür.
4. İki çıkış sorusu tamamlanır.
5. Laboratuvarda pizza, pasta, portakal veya çikolata seçilir; pay ve payda değiştirilerek yeni kesirler denenir.
6. Alıştırmaların ardından 10 soruluk mini değerlendirme tamamlanır.
7. Karşılaştırma modülünde farklı gerçek nesnelerdeki kesirlerden büyük veya eşit olan seçilir.

İlerleme yalnızca `kesir-atolyesi:v1` anahtarıyla tarayıcıda saklanır. Kişisel bilgi, haricî izleme veya reklam kullanılmaz.

## Sınıflara göre ders anlatımı

`/ogren` ekranı 3., 4. ve 5. sınıf seçeneklerinin tamamını aktif olarak sunar; seçim `?sinif=4` veya `?sinif=5` gibi URL parametresinde korunur.

### 3. Sınıf (`/ogren/3-sinif/:topicId`)
Paylaşılan **MEB Matematik 3. Sınıf, 1. Kitap (2026), ISBN 978-975-11-9897-6** temel alınır (s. 86–106):
- Bütün, Yarım ve Çeyreğin Kesir Gösterimi (s. 86–91)
- Bir Bütünü Oluşturan Eş Parçalar (s. 92–96)
- Pay ve Payda Arasındaki İlişki (s. 97–106)
- Ek keşif: Bir çokluğun birim kesri (`M.3.1.6.5`)

### 4. Sınıf (`/ogren/4-sinif/:topicId`)
**MEB İlkokul 4. Sınıf Matematik (M.4.1.6.1–4, M.4.1.7.1–2) & TYMM (MAT.4.1.6–10)** kazanımlarıyla uyumlu 10 ders:
- Birim kesir ve sayı doğrusunda sıçrama modeli
- Basit kesirler, bileşik kesirler (`multi-whole`), tam sayılı kesirler ve dönüşüm
- Birim kesirleri ve paydaları eşit üç kesri karşılaştırma/sıralama, denk modeller (`MAT.4.1.7`)
- Bir çokluğun basit kesir kadarını ve kesir kadarı verilen çokluğun tamamını bulma
- Paydaları eşit kesirlerle toplama, çıkarma ve günlük yaşam problemleri

### 5. Sınıf (`/ogren/5-sinif/:topicId`)
**Türkiye Yüzyılı Maarif Modeli Ortaokul Matematik 5. Sınıf — Sayılar ve Nicelikler (2) (MAT.5.1.3, MAT.5.1.4)** & MEB `M.5.1.3–4` ile uyumlu 8 ana ders + 2 ek keşif:
- Birim kesirden türetme, bileşik–tam sayılı dönüşümler ve doğal sayı ile bileşik kesir karşılaştırma
- Genişletme ve sadeleştirme ile denk kesirler (`equivalence`)
- Yüzlük kart ve şerit üzerinde kesir, ondalık gösterim ve yüzde (`%`) köprüsü (`decimal-percent`) ile farklı gösterimleri sıralama
- Ek keşif: Kesir kadarı verilen çokluğun tamamını bulma ve paydası birbirinin katı kesirlerle toplama-çıkarma

## Etkileşimli Laboratuvar ve Canlı Kesir Terazisi

- `/laboratuvar`: **Kesir Mutfağı** (2. tepsi anahtarıyla bileşik kesir desteği), **Denk Kesir Kesici & İnteraktif Kesir Duvarı**, **Yüzlük/Ondalık/Yüzde Atölyesi** ve her modun altında dinamik **Neden Böyle? Matematiksel Kanıt Özeti**.
- `/karsilastir`: 3., 4. ve 5. sınıf seviyeleriyle yay animasyonlu canlı **SVG Kesir Terazisi**.
- `/alistirmalar` ve `/degerlendirme`: 3., 4. ve 5. sınıflara özel doğrulanmış soru havuzları.

İçerik `src/content/` (`grade3.ts`, `grade4.ts`, `grade5.ts`, `curriculum.ts`, `comparisons.ts`, `questions.ts`), sahne motoru `src/features/course/`, laboratuvar modları `src/features/lab/`, ders ekranı `src/pages/CourseLessonPage.tsx` içindedir. Resmî MEB onayı iddia edilmez.
