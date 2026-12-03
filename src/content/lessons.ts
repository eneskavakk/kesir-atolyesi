export type ExitQuestion = {
  prompt: string
  options: string[]
  answer: number
  hint: string
  explanation: string
}

export type Lesson = {
  id: string
  number: number
  title: string
  shortTitle: string
  eyebrow: string
  description: string
  goal: string
  interactivePrompt: string
  targetNumerator: number
  denominator: number
  compareNumerator?: number
  model: 'rectangle' | 'circle'
  exitQuestions: [ExitQuestion, ExitQuestion]
}

export const lessons: Lesson[] = [
  {
    id: 'butun-ve-es-parcalar', number: 1, title: 'Bütün ve eş parçalar', shortTitle: 'Eş parçalar', eyebrow: 'Önce bütünü tanı',
    description: 'Bir kesri gösterebilmek için bütünü eş büyüklükte parçalara ayırırız.', goal: 'Eş parçalanmış modeli fark et.',
    interactivePrompt: 'Eş parçalı modeli seç.', targetNumerator: 1, denominator: 4, model: 'rectangle',
    exitQuestions: [
      { prompt: 'Hangi bölünme geçerli bir kesir modeli olur?', options: ['Eş parçalar', 'Farklı büyüklükte parçalar', 'Üst üste parçalar'], answer: 0, hint: 'Parçaların büyüklüklerini karşılaştır.', explanation: 'Kesir modelinde bütün eş büyüklükte parçalara ayrılır.' },
      { prompt: 'Eş olmayan dört parçadan biri neden 1/4 değildir?', options: ['Parça renkli değil', 'Parçalar eş değil', 'Şekil dikdörtgen'], answer: 1, hint: 'Dörtte birlerin her biri aynı büyüklükte olmalı.', explanation: 'Payda yalnızca parça sayısını değil, eş parça sayısını söyler.' },
    ],
  },
  {
    id: 'payda-kac-es-parca', number: 2, title: 'Payda: Kaç eş parça?', shortTitle: 'Payda', eyebrow: 'Böl ve say',
    description: 'Payda, bütünün kaç eş parçaya bölündüğünü söyler.', goal: 'Paydanın toplam eş parça sayısı olduğunu keşfet.',
    interactivePrompt: 'Bütünü 4 eş parçaya ayır.', targetNumerator: 1, denominator: 4, model: 'rectangle',
    exitQuestions: [
      { prompt: 'Dört eş parçaya bölünen bütünün paydası kaçtır?', options: ['1', '3', '4'], answer: 2, hint: 'Toplam eş parçaları say.', explanation: 'Toplam 4 eş parça olduğu için payda 4’tür.' },
      { prompt: 'Payda bize neyi söyler?', options: ['Seçilen parçayı', 'Toplam eş parça sayısını', 'Şeklin rengini'], answer: 1, hint: 'Kesir çizgisinin altındaki sayı bütünü anlatır.', explanation: 'Payda, bütünün kaç eş parçaya ayrıldığını söyler.' },
    ],
  },
  {
    id: 'pay-kac-parca-secildi', number: 3, title: 'Pay: Kaç parça seçildi?', shortTitle: 'Pay', eyebrow: 'Seç ve oluştur',
    description: 'Pay, eş parçalardan kaç tanesini seçtiğimizi söyler.', goal: 'Dört eş parçadan üçünü seçip 3/4 oluştur.',
    interactivePrompt: '4 pizza diliminin 3’ünü tabağa taşı.', targetNumerator: 3, denominator: 4, model: 'rectangle',
    exitQuestions: [
      { prompt: '3/4 kesrinde pay kaçtır?', options: ['3', '4', '7'], answer: 0, hint: 'Kesir çizgisinin üstündeki sayıya bak.', explanation: 'Üç parça seçildiği için pay 3’tür.' },
      { prompt: 'Pay bize neyi söyler?', options: ['Toplam eş parçayı', 'Seçilen parça sayısını', 'Bütünün şeklini'], answer: 1, hint: 'Boyadığın parçaları say.', explanation: 'Pay, seçtiğimiz ya da boyadığımız parça sayısıdır.' },
    ],
  },
  {
    id: 'farkli-modeller', number: 4, title: 'Aynı kesir, farklı modeller', shortTitle: 'Farklı modeller', eyebrow: 'Şekil değişebilir',
    description: 'Bir yarım; dairede de dikdörtgende de bütünün iki eş parçasından biridir.', goal: 'Aynı kesri farklı şekillerde tanı.',
    interactivePrompt: 'Her iki modelde de bir parçayı seç.', targetNumerator: 1, denominator: 2, model: 'circle',
    exitQuestions: [
      { prompt: 'Şekil değişince yarım olma durumu değişir mi?', options: ['Evet', 'Hayır', 'Yalnızca dairede'], answer: 1, hint: 'Toplam ve seçilen eş parça sayısına bak.', explanation: 'Model değişse de iki eş parçadan biri her zaman 1/2’dir.' },
      { prompt: 'Hangisi 1/2 gösterir?', options: ['3 parçadan 1’i', '2 eş parçadan 1’i', '4 parçadan 1’i'], answer: 1, hint: 'Paydası 2 olan seçeneği bul.', explanation: '1/2, iki eş parçadan birinin seçilmesidir.' },
    ],
  },
  {
    id: 'es-paydalari-karsilastir', number: 5, title: 'Eş paydalı kesirleri karşılaştır', shortTitle: 'Karşılaştır', eyebrow: 'Hangisi daha fazla?',
    description: 'Bütünler ve paydalar aynıysa daha çok seçili parçası olan kesir daha büyüktür.', goal: '1/4 ile 3/4’ü model üzerinde karşılaştır.',
    interactivePrompt: 'Daha büyük olan 3/4 modelini oluştur.', targetNumerator: 3, denominator: 4, compareNumerator: 1, model: 'rectangle',
    exitQuestions: [
      { prompt: 'Aynı bütünde hangisi daha büyüktür?', options: ['1/4', '3/4', 'Eşittir'], answer: 1, hint: 'Boyalı eş parçaları say.', explanation: '3 seçili parça, 1 seçili parçadan daha fazladır.' },
      { prompt: '3/4 neden 1/4’ten büyüktür?', options: ['Paydası küçük', 'Daha çok eş parça seçili', 'Rengi daha koyu'], answer: 1, hint: 'Paydalar zaten aynı; paylara bak.', explanation: 'Aynı büyüklükteki bütünlerde 3 parça, 1 parçadan fazladır.' },
    ],
  },
]

export function getLesson(id?: string) {
  return lessons.find((lesson) => lesson.id === id)
}
