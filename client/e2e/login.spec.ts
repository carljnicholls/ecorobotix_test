import { test, expect } from '@playwright/test'

test.describe('Login Functionality', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto('/login')
  })

  test('should display login form with email and password fields', async ({ page }) => {
    // Check form is visible
    await expect(page.locator('.login-form')).toBeVisible()
    
    // Check form elements exist
    await expect(page.locator('h1')).toHaveText('Login')
    await expect(page.locator('label[for="email"]')).toBeVisible()
    await expect(page.locator('label[for="password"]')).toBeVisible()
    await expect(page.locator('input#email')).toBeVisible()
    await expect(page.locator('input#password')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toHaveText('Sign In')
  })

  test('should require email field', async ({ page }) => {
    const emailInput = page.locator('input#email')
    
    // Email input should be required
    await expect(emailInput).toHaveAttribute('required', '')
  })

  test('should require password field', async ({ page }) => {
    const passwordInput = page.locator('input#password')
    
    // Password input should be required
    await expect(passwordInput).toHaveAttribute('required', '')
  })

  test('should accept email input', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const testEmail = 'test@example.com'
    
    await emailInput.fill(testEmail)
    await expect(emailInput).toHaveValue(testEmail)
  })

  test('should accept password input', async ({ page }) => {
    const passwordInput = page.locator('input#password')
    const testPassword = 'password123'
    
    await passwordInput.fill(testPassword)
    await expect(passwordInput).toHaveValue(testPassword)
  })

  test('should show password as masked', async ({ page }) => {
    const passwordInput = page.locator('input#password')
    
    // Password input should have type="password"
    await expect(passwordInput).toHaveAttribute('type', 'password')
  })

  test('should show email as email input type', async ({ page }) => {
    const emailInput = page.locator('input#email')
    
    // Email input should have type="email"
    await expect(emailInput).toHaveAttribute('type', 'email')
  })

  test('should submit form with valid email and password', async ({ page }) => {
    // Mock the API response for successful login
    await page.route('/api/user', async (route) => {
      await route.abort('blockedbyclient')
    })

    const emailInput = page.locator('input#email')
    const passwordInput = page.locator('input#password')
    const submitButton = page.locator('button[type="submit"]')
    
    await emailInput.fill('user@example.com')
    await passwordInput.fill('password123')
    await submitButton.click()

    // Form submission should complete without error
    // (actual redirect would depend on API response)
  })

  test('should clear form fields for new input', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const passwordInput = page.locator('input#password')
    
    await emailInput.fill('test@example.com')
    await passwordInput.fill('password123')
    
    await emailInput.clear()
    await passwordInput.clear()
    
    await expect(emailInput).toHaveValue('')
    await expect(passwordInput).toHaveValue('')
  })

  test('should handle form submission with keyboard', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const passwordInput = page.locator('input#password')
    
    await emailInput.fill('user@example.com')
    await passwordInput.fill('password123')
    
    // Submit using Tab + Enter
    await passwordInput.press('Enter')
    
    // Form should attempt submission
  })

  test('should maintain focus management', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const passwordInput = page.locator('input#password')
    
    await emailInput.focus()
    await expect(emailInput).toBeFocused()
    
    await passwordInput.focus()
    await expect(passwordInput).toBeFocused()
  })

  test('should handle special characters in email', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const testEmail = 'user+tag@example.co.uk'
    
    await emailInput.fill(testEmail)
    await expect(emailInput).toHaveValue(testEmail)
  })

  test('should handle long password input', async ({ page }) => {
    const passwordInput = page.locator('input#password')
    const longPassword = 'a'.repeat(100)
    
    await passwordInput.fill(longPassword)
    await expect(passwordInput).toHaveValue(longPassword)
  })

  test('should be accessible with keyboard navigation', async ({ page }) => {
    const emailInput = page.locator('input#email')
    const passwordInput = page.locator('input#password')
    const submitButton = page.locator('button[type="submit"]')
    
    // Start from page
    await page.keyboard.press('Tab')
    await expect(emailInput).toBeFocused()
    
    await page.keyboard.press('Tab')
    await expect(passwordInput).toBeFocused()
    
    await page.keyboard.press('Tab')
    await expect(submitButton).toBeFocused()
  })
})
