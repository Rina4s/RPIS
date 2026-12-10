import { test, expect } from '@playwright/test';

test('Создание и удаление записи ПО', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Один раз подписываемся на все окна confirm
  page.on('dialog', dialog => dialog.accept());

  // --- 1. ОЧИСТКА БАЗЫ ПЕРЕД ТЕСТОМ ---
  const deleteButtons = page.locator('button:has-text("Удалить")');
  while (await deleteButtons.count() > 0) {
    await deleteButtons.first().click();
    // Ждем, пока таблица реально обновится (количество кнопок уменьшится)
    await expect(deleteButtons).toHaveCount(await deleteButtons.count() - 1);
  }

  // --- 2. ЗАПОЛНЕНИЕ ФОРМЫ ---
  await page.fill('input[placeholder="Название ПО"]', 'Playwright Test');
  await page.fill('input[placeholder="URL (http://...)"]', 'http://playwright.com');
  await page.fill('input[placeholder="IP адрес"]', '10.0.0.1');
  await page.fill('input[placeholder="Порты (через запятую: 80, 443)"]', '80, 443');

  // --- 3. СОХРАНЕНИЕ ---
  await page.click('button[type="submit"]');

  // --- 4. ПРОВЕРКА ПОЯВЛЕНИЯ ---
  const row = page.locator('tr:has-text("Playwright Test")');
  await expect(row).toHaveCount(1); // Убеждаемся, что запись ровно одна

  // --- 5. УДАЛЕНИЕ ---
  await row.locator('button:has-text("Удалить")').click();

  // --- 6. ПРОВЕРКА ИСЧЕЗНОВЕНИЯ ---
  // Ждем, пока строка с таким текстом ПОЛНОСТЬЮ исчезнет из DOM
  await expect(page.locator('tr:has-text("Playwright Test")')).toHaveCount(0, { timeout: 10000 });
});