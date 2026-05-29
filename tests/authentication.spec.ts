import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should allow login with valid credentials', async ({ page }) => {
    await loginPage.login(
      'standard_user',
      'secret_sauce');
  
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('[data-test="title"]'))
      .toContainText('Products');
  });

  test('should display an error for a locked user', async () => {
    await loginPage.login(
      'locked_out_user',
      'secret_sauce'
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Sorry, this user has been locked out.'
    );
  });

  test('should display an error for an invalid username', async () => {
    await loginPage.login(
      'random_user',
      'secret_sauce'
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

  test('should display an error for an invalid password', async () => {
    await loginPage.login(
      'standard_user',
      'wrong_password'
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

  test('should require a username', async ({ page }) => {
    await loginPage.login(
      '',
      'secret_sauce'
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Username is required'
    );
  });

  test('should require a password', async ({ page }) => {
    await loginPage.login(
      'standard_user',
      ''
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Password is required'
    );
  });

  test('should require credentials when both fields are empty', async () => {
    await loginPage.login(
      '',
      ''
    );
  
    await loginPage.verifyErrorMessage(
      'Epic sadface: Username is required'
    );
  });
});


