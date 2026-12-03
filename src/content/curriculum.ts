import { coreGrade3Lessons, courseSections, courseSources, grade3Lessons, grade3Path, type CourseLesson } from './grade3'
import { grade4Lessons, grade4Path, grade4Sections, grade4Sources } from './grade4'
import { grade5Lessons, grade5Path, grade5Sections, grade5Sources } from './grade5'

export type GradeLevel = 3 | 4 | 5

export type GradeCourseInfo = {
  grade: GradeLevel
  slug: string
  badge: string
  title: string
  heroSummary: string
  sections: Array<{ title: string; pages: string; description: string }>
  lessons: CourseLesson[]
  coreLessons: CourseLesson[]
  pathFor: (id: string) => string
  sourceNotes: string[]
  sourceLink: { label: string; url: string }
}

export const curriculumByGrade: Record<GradeLevel, GradeCourseInfo> = {
  3: {
    grade: 3,
    slug: '3-sinif',
    badge: 'Kitabındaki konu sırasıyla',
    title: '3. sınıf: Kesirler',
    heroSummary: 'Bir ekmeği paylaşmaktan yüz parçalı yapboza… Her yeni fikir, senin tamamlayacağın bir keşif.',
    sections: courseSections,
    lessons: grade3Lessons,
    coreLessons: coreGrade3Lessons,
    pathFor: grade3Path,
    sourceNotes: [
      courseSources.book,
      'Üç ana başlık ve dokuz ders bu kitabın kesir bölümüne göre düzenlendi. Metinler ve matematik modelleri uygulama için hazırlandı; örnek durumlar kitaptan uyarlandı.',
    ],
    sourceLink: { label: 'MEB: 3. sınıf, Sayılar ve Nicelikler (2)', url: courseSources.current },
  },
  4: {
    grade: 4,
    slug: '4-sinif',
    badge: 'MEB 4. sınıf kazanımlarıyla uyumlu',
    title: '4. sınıf: Kesirler',
    heroSummary: 'Basit, bileşik ve tam sayılı kesirlerden denk modellere, çoklukların kesir kadarından toplama-çıkarmaya uzanan 10 adım.',
    sections: grade4Sections,
    lessons: grade4Lessons,
    coreLessons: grade4Lessons,
    pathFor: grade4Path,
    sourceNotes: [
      grade4Sources.curriculum,
      grade4Sources.tymm,
      'Tüm dersler MEB 4. sınıf kesir kazanımlarına göre özgün etkileşimli SVG modelleriyle hazırlanmıştır.',
    ],
    sourceLink: { label: 'MEB TYMM: İlkokul Matematik Öğretim Programı', url: grade4Sources.tymmUrl },
  },
  5: {
    grade: 5,
    slug: '5-sinif',
    badge: 'Maarif Modeli 5. sınıf temasıyla uyumlu',
    title: '5. sınıf: Kesirler',
    heroSummary: 'Birim kesir temeli, genişletme-sadeleştirme, ondalık ve yüzde (%) köprüsü ile farklı gösterimleri sıralama.',
    sections: grade5Sections,
    lessons: grade5Lessons,
    coreLessons: grade5Lessons.filter((lesson) => lesson.section < 3),
    pathFor: grade5Path,
    sourceNotes: [
      grade5Sources.tymm,
      grade5Sources.curriculum,
      'İlk üç bölüm Maarif Modeli Sayılar ve Nicelikler (2) kapsamını, son bölüm ise çokluğun tamamı ve payda eşitleme ek keşiflerini içerir.',
    ],
    sourceLink: { label: 'MEB TYMM: Ortaokul Matematik 5. Sınıf', url: grade5Sources.tymmUrl },
  },
}

export function getCourseByGrade(grade: GradeLevel): GradeCourseInfo {
  return curriculumByGrade[grade]
}

export function getCourseBySlug(slug?: string): GradeCourseInfo | undefined {
  if (slug === '3-sinif') return curriculumByGrade[3]
  if (slug === '4-sinif') return curriculumByGrade[4]
  if (slug === '5-sinif') return curriculumByGrade[5]
  return undefined
}
