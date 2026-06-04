// Step 1: Log in as an admin user
// Step 2: Navigate to the Transfers page
// Step 3: Select "Bank to Vault" transfer type
// Step 4: Select the same account for both source and destination
// Step 5: Enter a valid transfer amount
// Step 6: Click the Submit button
// Step 7: Verify that an error message is displayed indicating the transfer cannot be completed to the same account
test('Transfer to the same account is rejected', async ({ page }) => {
  // Step 1: Log in as an admin user
  await page.goto(ROUTES.LOGIN);
  await page.getByLabel('Username').fill(ADMIN_CREDENTIALS.username);
  await page.getByLabel('Password').fill(ADMIN_CREDENTIALS.password);
  await page.getByRole('button', { name: 'Login' }).click();
  
  // Step 2: Navigate to the Transfers page
  await page.goto(ROUTES.TRANSFERS);
  await expect(page).toHaveURL(ROUTES.TRANSFERS);
  
  // Step 3: Select "Bank to Vault" transfer type
  await page.getByRole('button', { name: 'Bank to Vault' }).click();
  
  // Step 4: Select the same account for both source and destination
  const accountSelect = page.getByLabel('Source Account');
  await accountSelect.click();
  const firstAccount = page.getByRole('option').first();
  const accountText = await firstAccount.textContent();
  await firstAccount.click();
  
  const destinationSelect = page.getByLabel('Destination Account');
  await destinationSelect.click();
  await page.getByRole('option', { name: accountText }).click();
  
  // Step 5: Enter a valid transfer amount
  await page.getByLabel('Amount').fill('100.00');
  
  // Step 6: Click the Submit button
  await page.getByRole('button', { name: 'Submit' }).click();
  
  // Step 7: Verify that an error message is displayed
  const errorMessage = page.getByText(/cannot transfer to the same account|source and destination must be different/i);
  await expect(errorMessage).toBeVisible();
});