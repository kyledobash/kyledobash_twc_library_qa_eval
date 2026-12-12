const { test, expect } = require('@playwright/test');

// auth regression only setup for general users currently, librarian tests will be
// implemented later when librarian functionality is more stable
const generalUserEmail = process.env.GENERAL_USER_EMAIL;
const generalUserPassword = process.env.GENERAL_USER_PASSWORD;

// check to ensure .env is set up correctly with general user creds
test.skip(
  !generalUserEmail || !generalUserPassword,
  'Set GENERAL_USER_EMAIL and GENERAL_USER_PASSWORD in .env before running authentication tests.',
);


async function login(
  page,
  // default params for general user, this will need removed
  // when librarian tests are implemented in future
  userEmail = generalUserEmail,
  userPassword = generalUserPassword,
) {
  await page.goto('/');
  await page.getByPlaceholder('Email').fill(userEmail);
  await page.getByPlaceholder('Password').fill(userPassword);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
}

test.describe('Authentication', () => {
  test('TC-AUTH-01: General User can log in', async ({ page }) => {
    await login(page);
    // check based on heading, search form and filter dropdown,
    // to avoid a 'fail' if there is no test book data
    await expect(page.getByRole('heading', { name: 'Available Books', exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Search')).toBeVisible();
    await expect(page.getByRole('combobox')).toBeVisible();
  });

  test('TC-AUTH-02: invalid password is rejected', async ({ page }) => {
    await login(page, generalUserEmail, `${generalUserPassword}-invalid`);

    await expect(page.getByText('Login failed. Please check your credentials.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  });

  // this may fail in the future if the My Rentals link is removed from
  // the header for logged out users
  test('TC-AUTH-03: logged-out user cannot access My Rentals', async ({ page }) => {
    await login(page);
    await page.getByRole('button', { name: 'Logout', exact: true }).click();

    await page.getByRole('link', { name: 'My Rentals', exact: true }).click();
    await expect(page).toHaveURL(/\/rentals/);
    await expect(page.getByRole('heading', { name: 'My Rented Books', exact: true })).toBeVisible();
    await expect(page.getByText('HTTP error! status: 401', { exact: true })).toBeVisible();
  });
});
