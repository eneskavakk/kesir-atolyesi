import type { FoodKind } from '../components/FoodFractionModel'
import type { Fraction } from '../features/fractions/types'

export type ComparisonSide = {
  food: FoodKind
  name: string
  fraction: Fraction
}

export type ComparisonChallenge = {
  id: string
  level: 'same-denominator' | 'different-denominator'
  left: ComparisonSide
  right: ComparisonSide
  hint: string
  explanation: string
}

const side = (food: FoodKind, name: string, numerator: number, denominator: number): ComparisonSide => ({
  food,
  name,
  fraction: { numerator, denominator },
})

export const comparisonChallenges: ComparisonChallenge[] = [
  {
    id: 'pizza-chocolate-quarters', level: 'same-denominator',
    left: side('pizza', 'Pizza', 1, 4), right: side('chocolate', 'Çikolata', 3, 4),
    hint: 'Paydalar aynıysa seçili parça sayılarını karşılaştır.',
    explanation: 'Bütünler dört eş parçalı. 3 parça, 1 parçadan fazla olduğu için 3/4 daha büyüktür.',
  },
  {
    id: 'cake-orange-thirds', level: 'same-denominator',
    left: side('cake', 'Pasta', 2, 3), right: side('orange', 'Portakal', 1, 3),
    hint: 'Her iki nesne de üç eş parçaya ayrılmış. Boyalı parçaları say.',
    explanation: 'Paydalar 3. Pastada 2 parça, portakalda 1 parça seçili; 2/3 daha büyüktür.',
  },
  {
    id: 'orange-pizza-equal-quarters', level: 'same-denominator',
    left: side('orange', 'Portakal', 2, 4), right: side('pizza', 'Pizza', 2, 4),
    hint: 'Nesnelerin şekli değişebilir. Toplam ve seçili parça sayılarına bak.',
    explanation: 'İki modelde de dört eş parçanın ikisi seçili. 2/4 ile 2/4 eşittir.',
  },
  {
    id: 'chocolate-cake-sixths', level: 'same-denominator',
    left: side('chocolate', 'Çikolata', 5, 6), right: side('cake', 'Pasta', 3, 6),
    hint: 'Paydalar 6. Hangi tarafta daha çok parça seçili?',
    explanation: '5 seçili parça, 3 seçili parçadan fazladır; 5/6 daha büyüktür.',
  },
  {
    id: 'pizza-chocolate-equivalent', level: 'different-denominator',
    left: side('pizza', 'Pizza', 1, 2), right: side('chocolate', 'Çikolata', 2, 4),
    hint: 'Parça sayıları farklı olsa da kaplanan miktarlara bak.',
    explanation: 'Bir pizzanın yarısı ile çikolatanın dörtte ikisi aynı miktarı kaplar. 1/2 ile 2/4 eşittir.',
  },
  {
    id: 'cake-orange-halves', level: 'different-denominator',
    left: side('cake', 'Pasta', 1, 3), right: side('orange', 'Portakal', 1, 2),
    hint: 'Aynı sayıda parça seçili. Daha az parçaya bölünen bütünün bir parçası daha büyüktür.',
    explanation: 'Bir yarım, bir üçte birden daha çok yer kaplar; 1/2 daha büyüktür.',
  },
  {
    id: 'chocolate-pizza-mixed', level: 'different-denominator',
    left: side('chocolate', 'Çikolata', 3, 4), right: side('pizza', 'Pizza', 2, 3),
    hint: 'Modellerde kaplanan alanı gözünle karşılaştır. Sol taraf bütünün dörtte üçüne çok yakın.',
    explanation: '3/4, bütünün %75’idir; 2/3 ise yaklaşık %67’sidir. Bu yüzden 3/4 daha büyüktür.',
  },
  {
    id: 'orange-cake-mixed', level: 'different-denominator',
    left: side('orange', 'Portakal', 3, 8), right: side('cake', 'Pasta', 1, 2),
    hint: 'Yarımın sekizde kaç parçaya denk geldiğini düşün.',
    explanation: '1/2, 4/8 ile aynı miktardır. 4/8, 3/8’den büyük olduğu için pasta daha fazladır.',
  },
]

export const grade4Comparisons: ComparisonChallenge[] = [
  {
    id: 'g4-unit-thirds-sixths', level: 'different-denominator',
    left: side('pizza', 'Pizza', 1, 3), right: side('cake', 'Pasta', 1, 6),
    hint: 'Aynı bütün daha az eş parçaya bölününce bir parça nasıl değişir?',
    explanation: 'Birim kesirlerde payda küçükse dilim daha büyüktür: 1/3, 1/6’dan büyüktür.',
  },
  {
    id: 'g4-unit-eighths-quarters', level: 'different-denominator',
    left: side('orange', 'Portakal', 1, 8), right: side('chocolate', 'Çikolata', 1, 4),
    hint: '4 arkadaşa bölünen bütünün bir parçası mı, 8 arkadaşa bölünenin bir parçası mı büyüktür?',
    explanation: '1/4 dilimi 1/8 diliminin iki katıdır; yani 1/4 daha büyüktür.',
  },
  {
    id: 'g4-same-den-eighths', level: 'same-denominator',
    left: side('chocolate', 'Çikolata', 5, 8), right: side('pizza', 'Pizza', 7, 8),
    hint: 'İki modelin de paydası 8. Daha çok seçili parça olanı seç.',
    explanation: 'Paydalar 8 iken 7 parça 5 parçadan fazladır; 7/8 daha büyüktür.',
  },
  {
    id: 'g4-equiv-thirds-sixths', level: 'different-denominator',
    left: side('cake', 'Pasta', 1, 3), right: side('orange', 'Portakal', 2, 6),
    hint: '1/3 parçasını ortadan ikiye böldüğünü hayal et.',
    explanation: '1/3 ile 2/6 aynı alanı kaplayan denk kesirlerdir; ikisi eşittir.',
  },
  {
    id: 'g4-same-den-sixths-equal', level: 'same-denominator',
    left: side('pizza', 'Pizza', 4, 6), right: side('chocolate', 'Çikolata', 4, 6),
    hint: 'Şekil farklı olsa da toplam ve seçili parça sayılarına bak.',
    explanation: 'Her iki modelde de 6 eş parçanın 4’ü seçili: 4/6 = 4/6.',
  },
  {
    id: 'g4-unit-halves-fifths', level: 'different-denominator',
    left: side('orange', 'Portakal', 1, 2), right: side('cake', 'Pasta', 1, 5),
    hint: 'Bir yarım bütünün tam ortasıdır; beşte bir ise daha küçük bir dilimdir.',
    explanation: 'Payda 2 < 5 olduğu için 1/2 birim kesri 1/5’ten büyüktür.',
  },
  {
    id: 'g4-equiv-quarters-eighths', level: 'different-denominator',
    left: side('chocolate', 'Çikolata', 3, 4), right: side('pizza', 'Pizza', 6, 8),
    hint: '3/4 kesrini 2 ile genişletmeyi dene.',
    explanation: '3/4 = 6/8 denk kesirleridir; iki nesnede de aynı miktar seçilidir.',
  },
  {
    id: 'g4-mixed-compare', level: 'different-denominator',
    left: side('cake', 'Pasta', 5, 6), right: side('orange', 'Portakal', 3, 4),
    hint: 'İkisinin de bütüne (1 tam) ne kadar uzaklığı kaldığına bak: 1/6 mı küçük, 1/4 mü?',
    explanation: '5/6’nın bütüne yalnızca 1/6 eksiği vardır; 3/4’ün 1/4 eksiği vardır. 5/6 daha büyüktür.',
  },
]

export const grade5Comparisons: ComparisonChallenge[] = [
  {
    id: 'g5-equiv-twothirds-four-sixths', level: 'different-denominator',
    left: side('pizza', 'Pizza', 2, 3), right: side('cake', 'Pasta', 4, 6),
    hint: '2/3 kesrini 2 ile genişlettiğinde ne elde edersin?',
    explanation: '2/3 = 4/6 genişletme yoluyla elde edilen denk kesirlerdir; ikisi eşittir.',
  },
  {
    id: 'g5-same-num-compare', level: 'different-denominator',
    left: side('chocolate', 'Çikolata', 3, 5), right: side('orange', 'Portakal', 3, 8),
    hint: 'Paylar eşit (3 parça). Daha büyük dilimlere sahip olan hangisidir?',
    explanation: 'Paylar eşitken paydası küçük olan daha büyüktür: 3/5 > 3/8.',
  },
  {
    id: 'g5-half-benchmark-1', level: 'different-denominator',
    left: side('orange', 'Portakal', 3, 8), right: side('pizza', 'Pizza', 3, 5),
    hint: 'Yarımı (1/2) referans al: hangisi yarımdan küçük, hangisi yarımdan büyük?',
    explanation: '3/8 yarımdan küçüktür (4/8 yarım), 3/5 yarımdan büyüktür. 3/5 daha büyüktür.',
  },
  {
    id: 'g5-equiv-three-quarters-nine-twelfths', level: 'different-denominator',
    left: side('cake', 'Pasta', 3, 4), right: side('chocolate', 'Çikolata', 9, 12),
    hint: '9/12 kesrini 3 ile sadeleştirirsen ne bulursun?',
    explanation: '9/12 ÷ 3 = 3/4. İki model de %75’i gösterir ve eşittir.',
  },
  {
    id: 'g5-expand-compare', level: 'different-denominator',
    left: side('pizza', 'Pizza', 5, 6), right: side('orange', 'Portakal', 7, 12),
    hint: '5/6’yı 2 ile genişleterek paydaları 12’de eşitle.',
    explanation: '5/6 = 10/12’dir. 10/12 > 7/12 olduğu için sol taraf daha büyüktür.',
  },
  {
    id: 'g5-same-num-quarters-tenths', level: 'different-denominator',
    left: side('chocolate', 'Çikolata', 2, 10), right: side('cake', 'Pasta', 2, 4),
    hint: '2/10 = 0,20 (%20) iken 2/4 = 0,50 (%50) eder.',
    explanation: '2/4 yarım (%50), 2/10 ise %20’dir; sağdaki pasta daha büyüktür.',
  },
  {
    id: 'g5-equiv-fifth-tenths', level: 'different-denominator',
    left: side('orange', 'Portakal', 2, 5), right: side('chocolate', 'Çikolata', 4, 10),
    hint: '2/5 kesrini 2 ile genişleterek ondalık kesre çevir.',
    explanation: '2/5 = 4/10 = 0,4 (%40). İki gösterim birbirine eşittir.',
  },
  {
    id: 'g5-near-whole-compare', level: 'different-denominator',
    left: side('pizza', 'Pizza', 7, 10), right: side('cake', 'Pasta', 4, 5),
    hint: '4/5 kesrini 2 ile genişlet: 8/10.',
    explanation: '4/5 = 8/10 (%80) ve 7/10 (%70) olduğundan sağdaki pasta daha büyüktür.',
  },
]

export function getComparisonChallenges(grade: 3 | 4 | 5 = 3): ComparisonChallenge[] {
  if (grade === 4) return grade4Comparisons
  if (grade === 5) return grade5Comparisons
  return comparisonChallenges
}
