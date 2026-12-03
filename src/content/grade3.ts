import type { ExitQuestion } from './lessons'

export type VisualKind =
  | 'circle'
  | 'bar'
  | 'line'
  | 'grid'
  | 'groups'
  | 'multi-whole'
  | 'equivalence'
  | 'operation'
  | 'decimal-percent'
  | 'compare-bars'

export type CourseFrame = {
  title: string
  text: string
  denominator: number
  numerator: number
  visual: VisualKind
  wholes?: number
  secondaryNumerator?: number
  secondaryDenominator?: number
  operator?: '+' | '-'
  totalItems?: number
  compareList?: Array<{ numerator: number; denominator: number; label?: string }>
}

export type CourseLesson = {
  id: string; section: number; title: string; description: string; pages: string; minutes: number
  prediction: ExitQuestion; frames: CourseFrame[]; memory: string; misconception: string
  contrast?: { title: string; equal: string; unequal: string }
  example: { title: string; steps: string[]; frame: CourseFrame }
  activity: {
    prompt: string
    denominator: number
    numerator: number
    visual: VisualKind
    hint: string
    wholes?: number
    secondaryNumerator?: number
    secondaryDenominator?: number
    operator?: '+' | '-'
    totalItems?: number
  }
  questions: [ExitQuestion, ExitQuestion]
}
const q = (prompt: string, options: string[], answer: number, hint: string, explanation: string): ExitQuestion => ({ prompt, options, answer, hint, explanation })
const frame = (title: string, text: string, denominator: number, numerator: number, visual: VisualKind = 'bar'): CourseFrame => ({ title, text, denominator, numerator, visual })
export const courseSections = [
  { title: 'Bütün, Yarım ve Çeyreğin Kesir Gösterimi', pages: '86–91', description: 'Günlük nesnelerden kesir gösterimine ilk adım.' },
  { title: 'Bir Bütünü Oluşturan Eş Parçalar', pages: '92–96', description: 'Eş parçaları tanı, birim kesri keşfet.' },
  { title: 'Pay ve Payda Arasındaki İlişki', pages: '97–106', description: 'Kesri oluştur, oku ve farklı modellerle göster.' },
  { title: 'Ek keşif: Bir çokluğun birim kesri', pages: '', description: 'Nesneleri eş gruplara ayırarak öğrendiklerini pekiştir.' },
]
export const grade3Lessons: CourseLesson[] = [
  {
    id: '3-butun-yarim-ceyrek', section: 0, title: 'Bütün, yarım ve çeyrek', description: 'Bir kahvaltı tabağında üç farklı kesri keşfet.', pages: '86–91', minutes: 5,
    prediction: q('Bir ekmek dört eş parçaya ayrılırsa bir parçasına ne denir?', ['Bütün', 'Yarım', 'Çeyrek'], 2, 'Yarım için iki eş parça gerekir.', 'Dört eş parçanın her biri çeyrektir.'),
    frames: [
      frame('Önce bütünü belirle', 'Bir ekmeğin tamamını bir bütün kabul edelim. Tamamı elimizdeyse 1/1, yani birde bir gösteririz.', 1, 1),
      frame('İki eş parçaya ayır', 'Aynı ekmeği iki eş parçaya böldük. Bütün hâlâ aynı ekmek; yalnızca parçaların sayısı değişti.', 2, 2),
      frame('Bir parçayı al: yarım', 'İki eş parçanın biri 1/2’dir. “İkide bir” diye okunur. İki yarım bir bütünü oluşturur.', 2, 1),
      frame('Dört eş parçadan biri: çeyrek', 'Aynı bütünü dört eş parçaya bölüp birini alırsak 1/4 olur. “Dörtte bir” diye okunur. Dört çeyrek bir bütündür.', 4, 1),
    ],
    memory: 'Bir bütün = 2 yarım = 4 çeyrek. Yarımda 2, çeyrekte 4 eş parça düşün.',
    misconception: 'Her küçük parça çeyrek değildir. Çeyrek diyebilmek için bütün dört EŞ parçaya ayrılmalıdır.',
    example: { title: 'Kahvaltıda ne kadar var?', steps: ['Bir yumurtanın tamamı tabakta: 1/1, bir bütün.', 'Domates iki eş parçaya bölündü; bir parçası tabakta: 1/2, yarım.', 'Ekmek dört eş parçaya bölündü; bir parçası tabakta: 1/4, çeyrek.'], frame: frame('Çeyrek ekmek', 'Dört eş parçadan biri seçili: 1/4.', 4, 1) },
    activity: { prompt: 'Bu yuvarlak ekmeğin bir çeyreğini seç.', denominator: 4, numerator: 1, visual: 'circle', hint: 'Çeyrek, dört eş parçadan yalnızca biridir.' },
    questions: [q('Yarımın kesir gösterimi hangisidir?', ['1/4', '1/2', '1/1'], 1, 'Yarımda bütün iki eş parçaya ayrılır.', '1/2, iki eş parçanın birini gösterir.'), q('Bir bütün kaç çeyrekten oluşur?', ['2', '3', '4'], 2, 'Dört eş parçanın hepsini birleştirdiğini düşün.', 'Dört çeyrek birleşince bir bütün olur.')],
  },
  {
    id: '3-es-parcalar', section: 1,
    contrast: { title: 'Dört parça her zaman dörtte bir mi?', equal: '✓ Eş parçalar: seçilen parça 1/4.', unequal: 'Eş olmayan parçalar: seçilen parçaya 1/4 diyemeyiz.' }, title: 'Eş parçalar ve birim kesir', description: 'Bir parçanın neden birim kesir olduğunu gör.', pages: '92–96', minutes: 5,
    prediction: q('Altı eş dilime ayrılan bir karpuzun tek dilimi hangi kesirdir?', ['1/6', '6/1', '2/6'], 0, 'Bir dilim seçiliyor; toplam altı eş dilim var.', 'Altı eş dilimin bir tanesi 1/6’dır; bu birim kesirdir.'),
    frames: [frame('Bütün değişmedi', 'Bir karpuzun tamamı bizim bütünümüz. Kesri söylemeden önce hangi bütünden söz ettiğimizi belirleriz.', 1, 1, 'circle'), frame('Altı eş dilim', 'Karpuzu altı eş dilime ayırdık. Her dilimin büyüklüğü aynıdır. Yalnızca altı parça olması yetmez; eş olmaları da gerekir.', 6, 6, 'circle'), frame('Bir dilim, birim kesir', 'Altı dilimden birini seçtik. 1/6, “altıda bir”dir. Payı 1 olan bu kesir, bütünün birim kesridir.', 6, 1, 'circle'), frame('Her parçanın adı aynı', 'Dikdörtgeni altı eş parçaya böldüğümüzde de her bir parça 1/6’dır. Altı tane 1/6 bütünü yeniden oluşturur.', 6, 1)],
    memory: 'Birim kesir = eş parçalardan BİR tanesi. Payı her zaman 1’dir.',
    misconception: 'İki büyük ve iki küçük parça, dört çeyrek oluşturmaz. Eş olmayan parçalara aynı birim kesir adını veremeyiz.',
    example: { title: 'Kâğıdı katlayalım', steps: ['Bir kâğıdı beş eş bölmeye ayır.', 'Yalnızca bir bölmeyi boya.', 'Boyalı bölme 1/5’tir. Boyasız bölmelerin her biri de bütünün 1/5’idir.'], frame: frame('Beşte bir', 'Bütün beş eş parçalı; bir parçası boyalı.', 5, 1) },
    activity: { prompt: 'Altı eş parçalı modelde birim kesri oluştur.', denominator: 6, numerator: 1, visual: 'bar', hint: 'Birim kesir için yalnızca bir eş parça seç.' },
    questions: [q('Hangisi birim kesirdir?', ['3/5', '1/5', '2/5'], 1, 'Birim kesrin payı 1 olur.', '1/5, beş eş parçadan yalnızca biridir.'), q('Bir şekil dört farklı büyüklükte parçaya ayrıldı. Her parça 1/4 müdür?', ['Evet, dört parça var.', 'Hayır, parçalar eş olmalı.', 'Renkleri aynıysa evet.'], 1, 'Parça sayısı kadar eş büyüklük de önemli.', 'Dörtte birler, aynı bütünün dört eş parçası olmalıdır.')],
  },
  {
    id: '3-birim-sayi-dogrusu', section: 1, title: 'Birim kesir sayı doğrusunda', description: 'Sıfırdan başlayıp bir eş aralık ilerle.', pages: '95–96', minutes: 4,
    prediction: q('0 ile 1 arası dört eş aralığa bölündü. İlk adım hangi kesre ulaşır?', ['1/4', '4/4', '1/2'], 0, 'Bir eş aralık ilerledin.', 'Her aralık bütünün dörtte biridir; ilk durak 1/4’tür.'),
    frames: [frame('Bu kez bütün bir uzunluk', 'Sayı doğrusu iki yönde uzar. Burada yalnızca 0 ile 1 arasını büyütüyoruz. Bu aralık bir bütündür.', 1, 1, 'line'), frame('Çizgileri değil, aralıkları say', '0 ile 1 arasını dört eş aralığa ayırdık. Uçlarla birlikte beş işaret görsen de dört aralık vardır.', 4, 0, 'line'), frame('Sıfırdan bir adım', '0’dan sağa doğru bir eş aralık ilerle. Ulaştığın nokta 1/4’tür. Her adımın uzunluğu dörtte birdir.', 4, 1, 'line'), frame('Altı eş aralık olsaydı', 'Aynı 0–1 aralığını altı eş parçaya ayırırsak ilk durak 1/6 olur. Birim kesri toplam eş aralık sayısı belirler.', 6, 1, 'line')],
    memory: '0’dan başla. Eş ARALIKLARI say. Bir aralık ilerlersen birim kesre ulaşırsın.',
    misconception: 'Paydayı bulmak için çizgileri sayma. Dört eş aralığın sınırlarında beş çizgi bulunur.',
    example: { title: 'Üç eş adımlı yol', steps: ['0 ile 1 arasını üç eş aralığa ayır.', '0’dan sonraki ilk işareti bul.', 'Bir aralık ilerlediğin için bu nokta 1/3’tür.'], frame: frame('İlk durak', '0 ile 1 arası üç eş aralık; ilk nokta 1/3.', 3, 1, 'line') },
    activity: { prompt: '0 ile 1 arasındaki altı eş aralıkta 1/6 noktasını seç.', denominator: 6, numerator: 1, visual: 'line', hint: '0’dan sonraki ilk noktayı seç; işaretleri değil aralıkları say.' },
    questions: [q('0 ile 1 arası beş eş aralığa bölündü. Bir aralığın uzunluğu nedir?', ['1/4', '1/5', '5/5'], 1, 'Toplam beş eş aralık var.', 'Bir aralık, bütün uzunluğun 1/5’idir.'), q('0 ile 1 arasında dört eş aralık varsa uçlarla birlikte kaç sınır işareti vardır?', ['4', '5', '3'], 1, 'Başlangıç işaretini de unutma.', 'Dört aralığın beş sınır işareti vardır. Payda yine 4’tür.')],
  },
  {
    id: '3-pay-payda', section: 2, title: 'Pay, payda ve kesir çizgisi', description: 'Toplam eş parçaları ve seçilenleri ayırt et.', pages: '97–101', minutes: 5,
    prediction: q('Altı eş parçalı kekten iki parça alınırsa hangi kesir oluşur?', ['6/2', '2/6', '2/4'], 1, 'Üste alınan, alta toplam eş parça sayısını yaz.', 'İki seçili parça payı, altı toplam eş parça paydayı verir: 2/6.'),
    frames: [frame('Altı eş parça hazır', 'Kek altı eş parçaya bölünmüş. Kesir çizgisinin altına toplam eş parça sayısı olan 6 yazılır. Bu sayı paydayı gösterir.', 6, 0), frame('İlk parçayı seç', 'Bir parçayı seçtik. Kesir çizgisinin üstündeki sayı paydır. Seçilen bir parça olduğu için pay 1’dir.', 6, 1), frame('İkinci parçayı da seç', 'Artık iki parça seçili: pay 2 oldu. Kek hâlâ altı eş parçalı: payda 6 olarak kaldı. Kesrimiz 2/6.', 6, 2), frame('Pay ile payda birlikte anlatır', 'Üç parça seçersek 3/6 olur. Çizginin üstü seçilenleri, altı bütünün tüm eş parçalarını sayar.', 6, 3)],
    memory: 'Pay üstte: seçilenler. Payda altta: toplam eş parçalar. Arada kesir çizgisi var.',
    misconception: 'Payda, boyasız kalan parça sayısı değildir. Boyalı ve boyasız bütün eş parçaları birlikte sayarız.',
    example: { title: 'İki tabak, aynı tepsi', steps: ['Kek altı, börek sekiz eş parçalı olsun.', 'Kekten iki parça alan kişinin payı 2, paydası 6: 2/6.', 'Börekten üç parça alan kişinin payı 3, paydası 8: 3/8.'], frame: frame('Sekizde üç börek', 'Sekiz eş parçanın üçü seçili: 3/8.', 8, 3) },
    activity: { prompt: 'Altı eş parçalı kekte 2/6 oluştur.', denominator: 6, numerator: 2, visual: 'bar', hint: 'Toplam altı parça zaten hazır. İki tanesini seç.' },
    questions: [q('3/8 kesrinin payı kaçtır?', ['8', '5', '3'], 2, 'Pay, kesir çizgisinin üstündedir.', 'Pay 3’tür; seçilen üç parçayı sayar.'), q('Sekiz eş parçanın üçü boyalı. Payda neden 5 değil 8?', ['Bütün eş parçaları sayar.', 'Sadece boyasızları sayar.', 'Büyük sayı hep paydadır.'], 0, 'Payda boyalı parçaları da içerir.', 'Payda bütünün toplam eş parça sayısıdır: 3 boyalı + 5 boyasız = 8 parça.')],
  },
  {
    id: '3-kesir-modelle', section: 2, title: 'Kesri farklı modellerle oluştur', description: 'Üçte ikiyi bir şeritte ve bir dairede göster.', pages: '98–101', minutes: 4,
    prediction: q('Üç eş parçanın ikisi seçiliyse bir bütünün tamamı seçilmiş midir?', ['Evet', 'Hayır, bir parça eksik', 'Şekle göre değişir'], 1, 'Toplam üç parçanın kaçı seçili?', 'İki parça seçili, biri seçili değil. 2/3 bir bütünden küçüktür.'),
    frames: [frame('Üç eş parça', 'Bir bütün şeridi üç eş parçaya bölelim. Her parçanın birim kesri 1/3’tür.', 3, 0), frame('İkisini seç', 'Üç eş parçanın ikisini seçtik: 2/3. Seçilmeyen bir parça kaldığı için bir bütün henüz oluşmadı.', 3, 2), frame('Şekli değiştir', 'Daire de üç eş parçaya ayrılabilir. İkisini seçtiğimizde kesir yine 2/3 olur.', 3, 2, 'circle'), frame('Bütüne tamamla', 'Üç eş parçanın tamamını seçersek 3/3, yani bir bütün olur. 2/3’te ise pay paydadan küçüktür.', 3, 3, 'circle')],
    memory: 'Pay paydadan küçükse bütünün bir kısmı seçilmiştir. Şekil değişse de parça ilişkisi aynı kalabilir.',
    misconception: 'İki modelde aynı kesrin olması, nesnelerin gerçek boyutlarının aynı olması demek değildir. Büyük bir pizzanın yarısı daha çok yiyecek olabilir.',
    example: { title: 'Sekizde beşi modelle', steps: ['Önce bütünü sekiz eş parçaya ayır: payda 8.', 'Bu parçalardan beşini seç: pay 5.', '5/8 oluşur. Üç parça seçilmediği için bir bütünden küçüktür.'], frame: frame('Sekizde beş', 'Sekiz eş parçanın beşi seçili.', 8, 5, 'circle') },
    activity: { prompt: 'Dairede 2/3 oluştur.', denominator: 3, numerator: 2, visual: 'circle', hint: 'Üç eş parçadan ikisini seç.' },
    questions: [q('Altı eş parçanın beşi boyalıysa kesir hangisidir?', ['1/6', '6/5', '5/6'], 2, 'Pay boyalı parça sayısıdır.', 'Beş boyalı parça ve altı toplam eş parça: 5/6.'), q('4/6 neden bir bütünden küçüktür?', ['İki parça seçilmemiştir.', 'Dikdörtgen olduğu için.', 'Paydası çift olduğu için.'], 0, 'Tam bir bütün için altı parçanın hepsi gerekir.', 'Altı eş parçanın dördü seçilidir; ikisi eksik olduğu için bir bütünden küçüktür.')],
  },
  {
    id: '3-sayi-dogrusu', section: 2, title: 'Kesirleri sayı doğrusunda göster', description: 'Dört eş aralıkta üç adımla dörtte üçe ulaş.', pages: '98–99', minutes: 5,
    prediction: q('3/4 için 0 ile 1 arasını kaç eş aralığa bölmeliyiz?', ['3', '4', '7'], 1, 'Eş aralık sayısını payda söyler.', 'Payda 4 olduğu için dört eş aralık gerekir.'),
    frames: [frame('Önce aralıkları hazırla', '0 ile 1 arası bir bütündür. 3/4 için burayı dört eş aralığa böl. Başlangıcımız 0.', 4, 0, 'line'), frame('Bir adım: 1/4', '0’dan sağa bir aralık ilerledik. İlk durağımız 1/4. Boyalı uzunluk bütünün dörtte biridir.', 4, 1, 'line'), frame('İki adım: 2/4', 'İki eş aralık ilerleyince 2/4’e ulaşırız. Her aralık aynı uzunluktadır.', 4, 2, 'line'), frame('Üç adım: 3/4', 'Üç aralık ilerledik ve 3/4 noktasına geldik. Bir aralık daha ilerlersek 4/4, yani 1 olur.', 4, 3, 'line')],
    memory: 'Payda yolu eş aralıklara böler. Pay, 0’dan kaç aralık ilerleyeceğini söyler.',
    misconception: '0 noktasını ilk adım sayma. Birinci adım, 0’dan sonraki işarete kadar olan aralıktır.',
    example: { title: 'Kitaptaki üçte iki modeli', steps: ['0 ile 1 arasını üç eş aralığa ayır.', '0’dan sağa iki aralık ilerle.', 'Ulaştığın nokta 2/3’tür. Şeritteki iki boyalı parça aynı kesri gösterir.'], frame: frame('Üçte iki', 'Üç eş aralığın ikisi boyunca ilerledik.', 3, 2, 'line') },
    activity: { prompt: 'Sayı doğrusunda 3/4 noktasını seç.', denominator: 4, numerator: 3, visual: 'line', hint: '0’dan üç eş aralık ilerle.' },
    questions: [q('5/8’i göstermek için ne yaparız?', ['Beşe bölüp sekiz adım ilerleriz.', 'Sekize bölüp beş adım ilerleriz.', 'Sekize bölüp bir adım ilerleriz.'], 1, 'Payda bölmeyi, pay ilerlemeyi belirler.', 'Sekiz eş aralıkta 0’dan beş aralık ilerleyince 5/8 olur.'), q('Dört eş aralıklı 0–1 yolunda 1 noktasının kesir gösterimi nedir?', ['1/4', '3/4', '4/4'], 2, 'Yolun tamamı için dört aralığın hepsi gerekir.', '4/4 bir bütündür ve sayı doğrusunda 1 noktasındadır.')],
  },
  {
    id: '3-onda-bir', section: 2, title: 'On eş parça: onda bir', description: 'Dolap kapaklarından onda birlik bir model kur.', pages: '102, 104', minutes: 4,
    prediction: q('On eş kapaktan biri boyanırsa birim kesir hangisidir?', ['1/10', '10/1', '3/10'], 0, 'On eş parçanın yalnızca biri boyalı.', 'Bir kapak, on eş kapaktan oluşan bütünün 1/10’udur.'),
    frames: [frame('On eş kapak, bir model', 'Yan yana duran on eş dolap kapağını birlikte bir bütün model kabul edelim. Paydamız 10.', 10, 0, 'grid'), frame('Bir kapak boyandı', 'Bir kapağı boyadık: 1/10. “Onda bir” diye okunur. Birim kesrin payı 1’dir.', 10, 1, 'grid'), frame('Üç kapak boyandı', 'Üç kapak boyalıysa boyalı kısmın kesri 3/10’dur. Fakat her bir kapağın birim kesri yine 1/10’dur.', 10, 3, 'grid'), frame('Sayı doğrusunda onda bir', '0 ile 1 arası on eş aralığa ayrılır. İlk aralığın sonunda 1/10 bulunur.', 10, 1, 'line')],
    memory: '10 eş parçanın BİRİ: 1/10. Üçü boyalı olsa da birim kesir 1/10 olarak kalır.',
    misconception: 'Boyalı kısmın kesriyle birim kesri karıştırma: 3/10 üç parçadır, 1/10 tek parçadır.',
    example: { title: 'Bahçede bir bölme', steps: ['Bahçe on eş bölmeye ayrıldı.', 'Bir bölmeye tohum ekildi.', 'Ekili alan bahçenin 1/10’u; her bölmenin birim kesri de 1/10’dur.'], frame: frame('Onda bir bahçe', 'On eş bölmeden biri seçili.', 10, 1, 'grid') },
    activity: { prompt: 'On eş kapaktan üçünü seçerek 3/10 oluştur.', denominator: 10, numerator: 3, visual: 'grid', hint: 'Üç kutu seç. Her kutu 1/10, üçünün birlikte gösterdiği kesir 3/10.' },
    questions: [q('7/10 kesrinin birim kesri hangisidir?', ['7/10', '1/7', '1/10'], 2, 'Bir parçanın kesrini arıyoruz; pay 1 olmalı.', 'On eş parçanın her biri 1/10’dur.'), q('0 ile 1 arası on eş aralıklıysa ilk durak hangisidir?', ['1/10', '10/10', '1/100'], 0, 'Bir aralık, on eş aralıktan biridir.', 'İlk durak 1/10, yani onda birdir.')],
  },
  {
    id: '3-yuzde-bir', section: 2, title: 'Yüz eş parça: yüzde bir', description: 'Yüz parçalı yapbozda bir parçanın yerini bul.', pages: '102–104', minutes: 5,
    prediction: q('100 eş parçalı yapbozun tek parçası hangi kesirdir?', ['1/10', '1/100', '100/1'], 1, 'Toplam parça sayısı yüz.', 'Yüz eş parçanın biri 1/100’dür; “yüzde bir” okunur.'),
    frames: [frame('Yüz parçalı bir bütün', 'On satırın her birinde on eş kare var: toplam 100 kare. Tüm kareli alanı bir bütün kabul ederiz.', 100, 0, 'grid'), frame('Bir parça yerleştir', 'Yalnızca bir kareyi seçtik. Bu kare bütünün 1/100’üdür. “Yüzde bir” diye okunur.', 100, 1, 'grid'), frame('Üç parça yerleştir', 'Üç kareyi seçersek 3/100 olur. Birim kesir değişmez; her küçük kare yine 1/100’dür.', 100, 3, 'grid'), frame('Bir satırın tamamı', 'Bir satırda on kare vardır. Bir satırın tamamı 10/100’dür; tek bir kareyle aynı şey değildir.', 100, 10, 'grid')],
    memory: '100 eş parçanın biri 1/100. Payda bütün kareleri, pay seçtiğin kareleri sayar.',
    misconception: 'On satır var diye payda 10 olmaz. Bütün 100 küçük eş kareye bölündüyse payda 100’dür.',
    example: { title: 'Yüz parçalı baklava tepsisi', steps: ['Tepside 100 eş parça baklava var.', 'Bir misafire üç parça ayrıldı: 3/100.', 'Tek bir baklavanın bütün tepsiye göre birim kesri 1/100’dür.'], frame: frame('Yüzde üç', 'Yüz eş parçanın üçü seçili; birim kesri 1/100.', 100, 3, 'grid') },
    activity: { prompt: 'Yüz parçalı modelde 3/100 oluştur.', denominator: 100, numerator: 3, visual: 'grid', hint: 'Yalnızca üç küçük kare seç. Her biri 1/100’dür.' },
    questions: [q('100 eş kareli modelin birim kesri hangisidir?', ['1/10', '1/100', '10/100'], 1, 'Tek bir küçük kareyi düşün.', 'Tek bir eş kare, bütünün 1/100’üdür.'), q('100 eş parçadan 5’i seçildiyse boyalı kısmın kesri nedir?', ['5/100', '1/5', '100/5'], 0, 'Seçilen sayı üstte, toplam sayı altta.', 'Pay 5, payda 100 olduğu için kesir 5/100’dür.')],
  },
  {
    id: '3-kesir-okuma', section: 2, title: 'Kesirleri oku ve yaz', description: 'Model, kesir ve okunuş arasında bağlantı kur.', pages: '100–106', minutes: 4,
    prediction: q('3/7 nasıl okunur?', ['Üçte yedi', 'Yedide üç', 'Yedide bir'], 1, 'Önce paydayı, sonra payı söyle.', 'Yedi eş parçanın üçü: yedide üç.'),
    frames: [frame('Önce toplam eş parçayı bul', 'Şeritte yedi eş parça var. Kesir okurken ilk olarak “yedide” deriz; payda bize bunu söyler.', 7, 0), frame('Sonra seçilenleri say', 'Üç parça seçili. “Yedide üç” deriz ve 3/7 yazarız. Pay üstte 3, payda altta 7.', 7, 3), frame('Birim kesrini de oku', 'Bu modelin tek bir eş parçası 1/7’dir. “Yedide bir” diye okunur. 3/7 ile 1/7 aynı miktarı göstermez.', 7, 1), frame('Sözcükten modele geç', '“Onda dört” dendiğinde on eş parçalı bir bütün hazırlarız ve dördünü seçeriz: 4/10.', 10, 4, 'grid')],
    memory: 'Okurken: önce payda, sonra pay. “Sekizde beş” yazarken 5 üstte, 8 altta.',
    misconception: '3/7, “üçte yedi” değildir. Okunuşta önce bütündeki eş parça sayısını söyleriz.',
    example: { title: 'Kesir dedektifi', steps: ['“Dokuzda iki” ifadesinde toplam eş parça sayısı 9’dur.', 'Seçilen parça sayısı 2’dir; gösterimi 2/9 olur.', 'Bu kesrin birim kesri 1/9’dur ve “dokuzda bir” okunur.'], frame: frame('Dokuzda iki', 'Dokuz eş parçanın ikisi seçili.', 9, 2) },
    activity: { prompt: '“Yedide dört” ifadesine uygun modeli oluştur.', denominator: 7, numerator: 4, visual: 'bar', hint: 'Yedi eş parçanın dördünü seç; kesir 4/7 olmalı.' },
    questions: [q('“Sekizde beş” nasıl yazılır?', ['8/5', '5/8', '1/8'], 1, 'Sekiz toplam, beş seçilen parça.', 'Pay 5 ve payda 8: 5/8.'), q('4/10’un okunuşu ve birim kesri hangisidir?', ['Dörtte on; 1/4', 'Onda dört; 1/10', 'Onda bir; 4/10'], 1, 'Önce paydayı söyle; birim kesirde tek parça seç.', '4/10 “onda dört”tür. Her eş parça 1/10’dur.')],
  },
  {
    id: '3-coklugun-birim-kesri', section: 3, title: 'Bir çokluğun birim kesri', description: 'On iki elmayı eş gruplara paylaştır.', pages: '', minutes: 5,
    prediction: q('12 elma dört eş gruba ayrılırsa bir grupta kaç elma olur?', ['4', '3', '6'], 1, 'Her gruba eşit sayıda elma dağıt.', '12 elma dört eş grupta üçer elma olur.'),
    frames: [frame('Bütünümüz bir elma topluluğu', 'Bu kez tek bir elmayı kesmiyoruz. On iki elmanın tamamını bir bütün topluluk kabul ediyoruz.', 1, 1, 'groups'), frame('Dört eş gruba ayır', 'Elmaları dört gruba eşit dağıtıyoruz. Her grupta üç elma var. Bütün topluluk hâlâ 12 elma.', 4, 0, 'groups'), frame('Bir grubu seç', 'Dört eş gruptan birini seçtik. Bu grup topluluğun 1/4’üdür ve içinde üç elma vardır.', 4, 1, 'groups'), frame('Modelden işleme', 'Önce eş grupları gördük. Şimdi 12 ÷ 4 = 3 diyebiliriz. 12 elmanın dörtte biri 3 elmadır.', 4, 1, 'groups')],
    memory: 'Önce eş gruplar oluştur. Bir grubun içindeki nesneleri say. Bulduğun sayı, çokluğun birim kesir kadarıdır.',
    misconception: '12 elmanın 1/4’ü bir elma değildir. Burada bütün 12 elma, birim kesir ise üç elmalı bir gruptur.',
    example: { title: 'On iki kalemin üçte biri', steps: ['12 kalemi üç eş gruba dağıt.', 'Her grupta dört kalem bulunur.', 'Bir grup bütün kalemlerin 1/3’üdür. 12 ÷ 3 = 4 kalem.'], frame: frame('Üçte bir topluluk', 'On iki nesne üç eş grupta; bir grupta dört nesne.', 3, 1, 'groups') },
    activity: { prompt: '12 elmanın dörtte birini göstermek için bir grubu seç.', denominator: 4, numerator: 1, visual: 'groups', hint: 'Dört gruptan yalnızca birini seç. Seçtiğin grupta üç elma var.' },
    questions: [q('12 elmanın 1/4’ü kaç elmadır?', ['1', '3', '4'], 1, '12 elmayı dört eş gruba dağıt.', '12 ÷ 4 = 3; bir grupta üç elma vardır.'), q('12 kalemin 1/3’ü kaç kalemdir?', ['3', '6', '4'], 2, '12 kalemi üç eş gruba ayır.', '12 ÷ 3 = 4; kalemlerin üçte biri dört kalemdir.')],
  },
]
export const coreGrade3Lessons = grade3Lessons.filter((lesson) => lesson.section < 3)
export const grade3Path = (id: string) => `/ogren/3-sinif/${id}`
export const courseSources = {
  book: 'MEB İlkokul Matematik 3. Sınıf, 1. Kitap; 2026, ISBN 978-975-11-9897-6, basılı sayfalar 86–106 (PDF 87–107).',
  current: 'https://tymm.meb.gov.tr/ilkokul-matematik-dersi/unite/254',
  supplement: 'https://mufredat.meb.gov.tr/Dosyalar/TTKB/%C4%B0lkokul/3/Matematik/matematik_3.pdf',
}
