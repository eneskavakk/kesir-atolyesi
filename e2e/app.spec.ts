import { expect, test } from '@playwright/test'

test('ana sayfadan 3/4 dersine ve laboratuvara gidilir', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Kesirleri keşfet/ })).toBeVisible()
  await page.goto('/ders/pay-kac-parca-secildi')
  await expect(page.getByRole('heading', { name: 'Pay: Kaç parça seçildi?' })).toBeVisible()
  await page.goto('/laboratuvar')
  await expect(page.getByRole('heading', { name: 'Kesir laboratuvarı' })).toBeVisible()
  await expect(page.getByText('3 parça; kesir 3/4', { exact: false })).toBeVisible()
})

test('3/4 dersi dört anlaşılır adımda etkinliğe ilerler', async ({ page }) => {
  await page.goto('/ders/pay-kac-parca-secildi')
  await expect(page.getByRole('heading', { name: 'Pizza tabağını hazırlayalım' })).toBeVisible()
  await page.getByRole('button', { name: /Nesneyi eş parçalara böl/ }).click()
  await expect(page.getByRole('heading', { name: 'Pay seçilenleri sayar' })).toBeVisible()
  await page.getByRole('button', { name: /Şimdi ben deneyeyim/ }).click()
  await page.getByRole('button', { name: /1\. pizza dilimi, tabağa taşı/ }).click()
  await page.getByRole('button', { name: /2\. pizza dilimi, tabağa taşı/ }).click()
  await page.getByRole('button', { name: /3\. pizza dilimi, tabağa taşı/ }).click()
  await page.getByRole('button', { name: /Mini kontrole geç/ }).click()
  await expect(page.getByRole('heading', { name: '3/4 kesrinde pay kaçtır?' })).toBeVisible()
})

test('geçersiz ders kimliği anlaşılır geri dönüş verir', async ({ page }) => {
  await page.goto('/ders/bilinmeyen')
  await expect(page.getByRole('heading', { name: 'Bu atölye masası boş.' })).toBeVisible()
})

test('kesir mutfağında nesne seçilip dokunarak 3/4 oluşturulur', async ({ page }) => {
  await page.goto('/laboratuvar')
  await page.getByRole('button', { name: /Çikolata/ }).click()
  await page.getByRole('button', { name: /1\. çikolata parçası, tabağa taşı/ }).click()
  await page.getByRole('button', { name: /2\. çikolata parçası, tabağa taşı/ }).click()
  await page.getByRole('button', { name: /3\. çikolata parçası, tabağa taşı/ }).click()
  await expect(page.getByLabel('Hedef tabak. 3/4 tamamlandı.')).toBeVisible()
})

test('karşılaştırma modülünde büyük kesir seçilir ve açıklama görülür', async ({ page }) => {
  await page.goto('/karsilastir')
  await expect(page.getByRole('heading', { name: 'Hangisi daha büyük?' })).toBeVisible()
  await page.getByRole('button', { name: /Sağ nesne/ }).click()
  await page.getByRole('button', { name: 'Seçimimi kontrol et' }).click()
  await expect(page.getByRole('status')).toContainText('Doğru karşılaştırdın.')
  await expect(page.getByRole('status')).toContainText('3/4 daha büyüktür')
})

test('yarım kalan değerlendirme yenilemeden sonra sürer', async ({ page }) => {
  await page.goto('/degerlendirme')
  await page.getByRole('button', { name: /10 soruya başla/ }).click()
  await expect(page.getByText('Soru 1 / 10')).toBeVisible()

  const type = await page.locator('section').filter({ has: page.locator('#question-title') }).locator('div').first().textContent()
  if (type?.includes('Kesri oluştur')) {
    await page.getByRole('button', { name: /1\..*parçası/ }).click()
  } else if (type?.includes('Modeli oku')) {
    await page.locator('button').filter({ has: page.locator('[aria-label*="bölü"]') }).first().click()
  } else {
    await page.getByRole('button', { name: 'Soldaki daha büyük' }).click()
  }
  await page.getByRole('button', { name: 'Kontrol et' }).click()
  const solution = page.getByRole('button', { name: /Çözümü gör/ })
  if (await solution.isVisible()) await solution.click()
  await page.getByRole('button', { name: 'Sonraki soru' }).click()
  await expect(page.getByText('Soru 2 / 10')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Soru 2 / 10')).toBeVisible()
})
