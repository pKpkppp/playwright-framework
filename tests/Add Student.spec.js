import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://setuosuat.easysys.co.uk/login');
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');
  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.getByRole('link', { name: '🎓 Student' }).click();
  await page.getByRole('link', { name: '+ Add Student' }).click();
  await page.getByRole('textbox', { name: 'e.g. John' }).click();
  await page.getByRole('textbox', { name: 'e.g. John' }).fill('Test ');
  await page.getByRole('textbox', { name: 'e.g. Doe' }).click();
  await page.getByRole('textbox', { name: 'e.g. Doe' }).fill('Student ');
  await page.getByRole('textbox', { name: 'student@example.com' }).click();
  await page.getByRole('textbox', { name: 'student@example.com' }).fill('teststudent3455@gmaill.com');
  await page.getByRole('textbox', { name: 'Minimum 6 characters' }).click();
  await page.getByRole('textbox', { name: 'Minimum 6 characters' }).fill('studenrt567@');
  await page.getByRole('button', { name: 'Create Student' }).click();
  await page.getByRole('link', { name: 'TS Test Student' }).click();
  await page.getByRole('link', { name: '← Back' }).click();
  await page.getByRole('link', { name: '🗑' }).first().click();
});
