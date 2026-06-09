test('transfer happy path moves funds', async ({ page }) => {
  // Step: Log in as admin user
  await page.goto('/login');
  await page.getByLabel('Username').fill('admin');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  // Step: Navigate to transfers page
  await page.getByRole('link', { name: 'Transfers' }).click();
  await expect(page).toHaveURL(/\/transfers/);

  // Step: Initiate new transfer from bank to vault
  await page.getByRole('button', { name: 'New Transfer' }).click();
  await page.getByLabel('From Account').selectOption('Bank Account');
  await page.getByLabel('To Account').selectOption('Vault Account');
  
  // Step: Enter transfer amount
  await page.getByLabel('Amount').fill('1000.00');
  
  // Step: Add transfer description
  await page.getByLabel('Description').fill('Moving funds to vault');
  
  // Step: Submit transfer request
  await page.getByRole('button', { name: 'Submit Transfer' }).click();
  
  // Step: Verify success message appears
  await expect(page.getByText('Transfer submitted successfully')).toBeVisible();
  
  // Step: Verify transfer appears in transaction history
  await page.getByRole('link', { name: 'Transaction History' }).click();
  await expect(page.getByText('Moving funds to vault')).toBeVisible();
  await expect(page.getByText('1000.00')).toBeVisible();
  
  // Step: Verify account balances updated correctly
  await page.getByRole('link', { name: 'Accounts' }).click();
  await expect(page.getByRole('row', { name: /Bank Account/ })).toContainText('-1000.00');
  await expect(page.getByRole('row', { name: /Vault Account/ })).toContainText('+1000.00');
});