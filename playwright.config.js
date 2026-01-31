// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

/**
 * Configuration for Playwright Test - Thanglish to Tamil Translator
 * Documentation: https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  // Test directory
  testDir: './tests',
  
  // Maximum time one test can run (30 seconds)
  timeout: 30 * 1000,
  
  // Test execution settings
  fullyParallel: false, // Run tests one by one for stability
  forbidOnly: !!process.env.CI, // Fail if test.only is left in code in CI
  retries: process.env.CI ? 2 : 0, // Retry failed tests in CI
  workers: 1, // Run tests sequentially (important for this assignment)
  
  // Reporter configuration
  reporter: [
    ['html'], // HTML report
    ['list'], // Console output
    ['json', { outputFile: 'test-results.json' }] // JSON output
  ],
  
  // Shared settings for all projects
  use: {
    // Base URL for navigation
    baseURL: 'https://tamil.changathi.com/',
    
    // Collect trace on first retry
    trace: 'on-first-retry',
    
    // Screenshot on failure
    screenshot: 'only-on-failure',
    
    // Video on failure
    video: 'retain-on-failure',
    
    // Action timeout
    actionTimeout: 10 * 1000,
    
    // Navigation timeout
    navigationTimeout: 30 * 1000,
    
    // Set locale to support Tamil
    locale: 'ta-IN',
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Ensure Tamil fonts are rendered properly
        viewport: { width: 1280, height: 720 },
      },
    },

    // Uncomment if you want to test on Firefox
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // Uncomment if you want to test on WebKit (Safari)
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  // Output folder for test artifacts
  outputDir: 'test-results/',
});