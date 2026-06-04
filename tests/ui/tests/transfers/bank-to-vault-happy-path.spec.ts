test('Transfer happy path moves funds', async ({ page }) => {
  // Step: Navigate to transfers page
  await page.goto(ROUTES.transfers);
  await expect(page.getByRole('heading', { name: 'Transfers' })).toBeVisible();

  // Step: Click "New Transfer" button
  await page.getByRole('button', { name: 'New Transfer' }).click();
  await expect(page.getByRole('heading', { name: 'Create Transfer' })).toBeVisible();

  // Step: Select "Bank to Vault" transfer type
  await page.getByLabel('Transfer Type').click();
  await page.getByRole('option', { name: 'Bank to Vault' }).click();

  // Step: Enter source bank account
  await page.getByLabel('Source Account').fill('1234567890');

  // Step: Enter destination vault
  await page.getByLabel('Destination Vault').fill('VAULT-001');

  // Step: Enter transfer amount
  await page.getByLabel('Amount').fill('1000.00');

  // Step: Enter transfer description
  await page.getByLabel('Description').fill('Test transfer for happy path');

  // Step: Submit the transfer
  await page.getByRole('button', { name: 'Submit Transfer' }).click();

  // Step: Verify success message appears
  await expect(page.getByText('Transfer completed successfully')).toBeVisible();

  // Step: Verify redirect to transfers list
  await expect(page).toHaveURL(ROUTES.transfers);

  // Step: Verify transfer appears in recent transfers list
  await expect(page.getByText('VAULT-001')).toBeVisible();
  await expect(page.getByText('1000.00')).toBeVisible();
});