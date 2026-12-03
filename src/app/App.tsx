import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { AppShell } from '../components/AppShell'
import { AssessmentPage } from '../pages/AssessmentPage'
import { ComparisonPage } from '../pages/ComparisonPage'
import { HomePage } from '../pages/HomePage'
import { LabPage } from '../pages/LabPage'
import { LearnPage } from '../pages/LearnPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { PracticePage } from '../pages/PracticePage'
import { ResultPage } from '../pages/ResultPage'
import { SettingsPage } from '../pages/SettingsPage'
import { ProgressProvider } from './ProgressContext'

const CourseLessonPage = lazy(() => import('../pages/CourseLessonPage').then((module) => ({ default: module.CourseLessonPage })))
const LessonPage = lazy(() => import('../pages/LessonPage').then((module) => ({ default: module.LessonPage })))

export function App() {
  return <BrowserRouter><ProgressProvider><Routes><Route element={<AppShell />}>
    <Route index element={<HomePage />} />
    <Route path="ogren" element={<LearnPage />} />
    <Route path="ogren/:gradeSlug/:topicId" element={<Suspense fallback={<p role="status">Ders hazırlanıyor…</p>}><CourseLessonPage /></Suspense>} />
    <Route path="ders/:lessonId" element={<Suspense fallback={<p role="status">Ders hazırlanıyor…</p>}><LessonPage /></Suspense>} />
    <Route path="laboratuvar" element={<LabPage />} />
    <Route path="karsilastir" element={<ComparisonPage />} />
    <Route path="alistirmalar" element={<PracticePage />} />
    <Route path="degerlendirme" element={<AssessmentPage />} />
    <Route path="sonuc" element={<ResultPage />} />
    <Route path="ayarlar" element={<SettingsPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes></ProgressProvider></BrowserRouter>
}
