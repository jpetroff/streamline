import { expect, test } from '@playwright/test';
import { mockViewer } from './viewer-fixture';

test('sidebar help shows the relevant instructions alongside the same sample', async ({ page }) => {
  const fields = { request: { host: 'example.com' } };
  await mockViewer(page, { fields });
  await expect(page.getByRole('table')).toHaveAttribute('aria-busy', 'false');
  const sidebar = page.getByRole('region', { name: 'Column configuration' });
  const panel = page.getByRole('dialog', { name: 'Sample log entry' });
  const columns = sidebar.getByRole('button', { name: 'Sample log entry for columns' });
  const filters = sidebar.getByRole('button', { name: 'Sample log entry for filters' });
  await expect(sidebar).not.toContainText('Enter one field per line');
  await columns.click();
  await expect(panel).toContainText('Enter one field per line');
  await sidebar.getByLabel('Column paths').click();
  await expect(panel).toBeVisible();
  await filters.click();
  await expect(panel).toHaveCount(1);
  await expect(panel).toContainText('All conditions must match');
  await expect(panel.getByRole('region', { name: 'Sample JSON log entry' })).toHaveText(JSON.stringify(fields, null, 2));
  await filters.click();
  await expect(panel).toBeHidden();
  await columns.click();
  await panel.getByRole('button', { name: 'Close sample log entry' }).click();
  await expect(panel).toBeHidden();
  await expect(columns).toBeFocused();
  await sidebar.getByRole('button', { name: 'Import JSON' }).click();
  await expect(page.getByLabel('Filter JSON', { exact: true })).toBeFocused();
  const guidance = page.getByText('Import replaces your draft.', { exact: false });
  await expect(guidance).toBeHidden();
  await page.getByRole('button', { name: 'Import help' }).click();
  await expect(guidance).toBeVisible();
});

test('negative operators validate and submit text and numeric values from the builder', async ({ page }) => {
  const fixture = await mockViewer(page);
  await expect(page.getByRole('table')).toHaveAttribute('aria-busy', 'false');
  await page.keyboard.press('Control+Alt+f');
  await page.getByRole('textbox', { name: 'Field for filter 1' }).fill('severity');
  const operator = page.getByRole('combobox', { name: 'Operator for filter 1' });
  const value = page.getByRole('textbox', { name: 'Value for filter 1' });
  const apply = page.getByRole('region', { name: 'Filters', exact: true }).getByRole('button', { name: 'Apply', exact: true });

  async function choose(label: string) {
    await operator.click();
    await page.getByRole('option', { name: label, exact: true }).click();
  }
  await choose('Does not match regex');
  await expect(value).toHaveAttribute('placeholder', '^error|timeout$');
  await value.fill('[');
  await expect(value).toHaveAttribute('aria-invalid', 'true');
  await expect(apply).toBeDisabled();
  await choose('Does not contain');
  await expect(value).toHaveAttribute('aria-invalid', 'false');

  const cases = [
    { label: 'Does not contain', op: 'not_contains', value: '[' },
    { label: 'Is not equal', op: 'neq', value: 'error' },
    { label: 'Does not match regex', op: 'not_regex', value: '^debug|trace$' },
    { label: 'Not greater than', op: 'not_gt', value: 10.5 },
    { label: 'Not greater or equal', op: 'not_gte', value: 10.5 },
    { label: 'Not less than', op: 'not_lt', value: 10.5 },
    { label: 'Not less or equal', op: 'not_lte', value: 10.5 },
  ];
  for (const { label, ...condition } of cases) {
    await choose(label);
    if (typeof condition.value === 'number') {
      await expect(value).toHaveAttribute('inputmode', 'decimal');
      await value.fill('');
      await expect(apply).toBeDisabled();
    }
    await value.fill(String(condition.value));
    const previous = fixture.specs.length;
    await apply.click();
    await expect.poll(() => fixture.specs.length).toBe(previous + 1);
    expect(fixture.specs.at(-1)?.filter).toEqual([{ field: 'severity', ...condition }]);
    await expect(apply).toBeDisabled();
  }
});
