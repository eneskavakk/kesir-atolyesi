import { expect, test } from '@playwright/test'
import { grade3Lessons, grade3Path } from '../src/content/grade3'

test('sınıf seçimi URL ile korunur ve 3., 4., 5. sınıf dersleri açılır', async ({ page }) => {
  await page.goto('/ogren')
  await expect(page.getByRole('heading', { name: '3. sınıf: Kesirler' })).toBeVisible()
  await expect(page.locator('a[href^="/ogren/3-sinif/"]')).toHaveCount(11)

  for (const grade of [4, 5] as const) {
    await page.getByRole('button', { name: new RegExp(`^${grade}\\. sınıf`) }).click()
    await expect(page.getByRole('heading', { name: `${grade}. sınıf: Kesirler` })).toBeVisible()
    await page.reload()
    await expect(page.getByRole('button', { name: new RegExp(`^${grade}\\. sınıf`) })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator(`a[href^="/ogren/${grade}-sinif/"]`)).toHaveCount(11)
  }
})

for (const lesson of grade3Lessons) {
  test(`${lesson.title}: tahmin, model, iki kontrol ve kayıt`, async ({ page }) => {
    await page.goto(grade3Path(lesson.id))
    await page.getByRole('button', { name: new RegExp(lesson.prediction.options[lesson.prediction.answer].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).click()
    await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
    await page.getByRole('button', { name: 'Şimdi keşfedelim' }).click()
    await expect(page.getByRole('heading', { name: lesson.frames[0].title, exact: true })).toBeVisible()
    for (let i = 1; i < lesson.frames.length; i++) await page.getByRole('button', { name: 'Sonraki sahne' }).click()
    await expect(page.getByRole('heading', { name: lesson.frames.at(-1)!.title, exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Çözümlü örneğe geç' }).click()
    await expect(page.getByRole('heading', { name: lesson.example.title, exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Şimdi ben deneyeyim' }).click()
    await expect(page.getByRole('button', { name: 'Mini kontrole geç' })).toBeDisabled()
    await page.getByRole('button', { name: 'Modelimi kontrol et' }).click()
    await expect(page.getByRole('status')).toContainText('Birlikte tekrar düşünelim')
    if (lesson.activity.visual === 'line') {
      await page.getByRole('button', { name: `${lesson.activity.numerator}/${lesson.activity.denominator} noktası`, exact: true }).click()
    } else if (lesson.activity.denominator === 100) {
      for (let i = 0; i < lesson.activity.numerator; i++) await page.getByRole('button', { name: 'Bir kare seç', exact: true }).click()
    } else {
      for (let i = 0; i < lesson.activity.numerator; i++) await page.getByRole('button', { name: `${i + 1}. ${lesson.activity.visual === 'groups' ? 'grup' : 'parça'}`, exact: true }).press('Enter')
    }
    await page.getByRole('button', { name: 'Modelimi kontrol et' }).click()
    await expect(page.getByRole('status')).toContainText('Modelin doğru!')
    await page.getByRole('button', { name: 'Mini kontrole geç' }).click()
    for (const [i, question] of lesson.questions.entries()) {
      if (i === 0) {
        await page.locator('button[aria-pressed]').nth((question.answer + 1) % question.options.length).click()
        await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
        await expect(page.getByText(question.hint, { exact: false })).toBeVisible()
      }
      await page.locator('button[aria-pressed]').nth(question.answer).click()
      await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
      await page.getByRole('button', { name: 'Devam et', exact: true }).click()
    }
    await expect(page.getByRole('heading', { name: 'Bu keşfi tamamladın!' })).toBeVisible()
    await page.getByRole('link', { name: 'Ders haritasına dön' }).click()
    await page.reload()
    await expect(page.locator(`a[href="${grade3Path(lesson.id)}"]`).filter({ hasText: 'Tamamlandı' })).toBeVisible()
  })
}

test('4. sınıf bileşik kesirler ve 5. sınıf yüzde ders akışı tamamlanır', async ({ page }) => {
  await page.goto('/ogren/4-sinif/4-bilesik-kesirler')
  await page.getByRole('button', { name: /2 pizza$/ }).click()
  await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
  await page.getByRole('button', { name: 'Şimdi keşfedelim' }).click()
  await page.getByRole('button', { name: 'Çözümlü örneğe geç' }).click()
  await page.getByRole('button', { name: 'Şimdi ben deneyeyim' }).click()
  for (let i = 1; i <= 7; i++) {
    await page.getByRole('button', { name: `${i}. parça`, exact: true }).click()
  }
  await page.getByRole('button', { name: 'Modelimi kontrol et' }).click()
  await expect(page.getByRole('status')).toContainText('Modelin doğru!')

  await page.goto('/ogren/5-sinif/5-yuzde-gosterimi')
  await page.getByRole('button', { name: /%25$/ }).click()
  await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
  await page.getByRole('button', { name: 'Şimdi keşfedelim' }).click()
  await page.getByRole('button', { name: 'Çözümlü örneğe geç' }).click()
  await page.getByRole('button', { name: 'Şimdi ben deneyeyim' }).click()
  await page.getByRole('button', { name: 'On kare seç (1 satır)', exact: true }).click()
  await page.getByRole('button', { name: 'On kare seç (1 satır)', exact: true }).click()
  for (let i = 0; i < 5; i++) {
    await page.getByRole('button', { name: 'Bir kare seç', exact: true }).click()
  }
  await page.getByRole('button', { name: 'Modelimi kontrol et' }).click()
  await expect(page.getByRole('status')).toContainText('Modelin doğru!')
})

test('laboratuvarın 3 deney modu ve karşılaştırma terazisi çalışır', async ({ page }) => {
  await page.goto('/laboratuvar')
  await page.getByRole('tab', { name: /Denk kesir/ }).click()
  await expect(page.getByRole('heading', { name: 'Canlı denk kesir kesici' })).toBeVisible()
  await page.getByRole('button', { name: '×3 genişlet' }).click()
  await expect(page.getByText('Genişletilmiş (×3): 3/6')).toBeVisible()

  await page.getByRole('tab', { name: /Yüzlük/ }).click()
  await expect(page.getByRole('heading', { name: 'Yüzlük, ondalık ve yüzde atölyesi' })).toBeVisible()
  await page.getByRole('button', { name: '3/4', exact: true }).click()
  await expect(page.getByText('%75', { exact: true })).toBeVisible()

  await page.goto('/karsilastir')
  await page.getByRole('button', { name: '5. Sınıf' }).click()
  await page.getByRole('button', { name: 'Eşit' }).click()
  await page.getByRole('button', { name: 'Seçimimi kontrol et' }).click()
  await expect(page.getByText('Terazi tam dengede: İki kesir birbirine denk!')).toBeVisible()
})

test('oynatma durur ve azaltılmış hareket aynı sahneleri sunar', async ({ page }) => {
  await page.goto('/ogren/3-sinif/3-sayi-dogrusu')
  await page.locator('button[aria-pressed]').nth(1).click()
  await page.getByRole('button', { name: 'Cevabımı kontrol et' }).click()
  await page.getByRole('button', { name: 'Şimdi keşfedelim' }).click()
  await page.getByRole('button', { name: 'Oynat', exact: true }).click()
  await expect(page.getByText('Sahne 2 / 4')).toBeVisible({ timeout: 6000 })
  await page.getByRole('button', { name: 'Duraklat', exact: true }).click()
  const model = await page.locator('svg[role="img"]').innerHTML()
  await page.waitForTimeout(500)
  expect(await page.locator('svg[role="img"]').innerHTML()).toBe(model)
  await page.getByRole('button', { name: 'Baştan', exact: true }).click()
  await expect(page.getByText('Sahne 1 / 4')).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.getByRole('button', { name: 'Oynat', exact: true })).toHaveCount(0)
  await page.getByRole('button', { name: 'Sonraki sahne' }).click()
  await expect(page.getByText('Sahne 2 / 4')).toBeVisible()
})

test('360, 768 ve 1280 pikselde yatay taşma yok', async ({ page }) => {
  const routes = [
    '/',
    '/ogren',
    '/ogren?sinif=4',
    '/ogren?sinif=5',
    '/ogren/3-sinif/3-yuzde-bir',
    '/ogren/4-sinif/4-bilesik-kesirler',
    '/ogren/5-sinif/5-yuzde-gosterimi',
    '/laboratuvar',
    '/karsilastir',
  ]
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of routes) {
      await page.goto(route)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    }
  }
})
