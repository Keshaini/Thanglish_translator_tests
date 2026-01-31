// tests/ui-tests.spec.js
const { test, expect } = require('@playwright/test');

test.describe('UI Tests - Thanglish to Tamil Translator', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.waitForLoadState('networkidle');
  });

  // Test Case: Pos_UI_0001 - Real-time output update
  test('Pos_UI_0001: Tamil output updates automatically in real-time', async ({ page }) => {
    const inputSelector = '#transliterateTextarea'; // Update based on actual website
    const outputSelector = '#transliterateTextarea'; // Update based on actual website
    
    const testInput = 'naan veetuku poren';
    
    // Initially output should be empty
    let outputText = await page.locator(outputSelector).textContent();
    expect(outputText.trim()).toBe('');
    
    // Type character by character to test real-time update
    for (const char of testInput) {
      await page.locator(inputSelector).type(char, { delay: 100 });
      await page.waitForTimeout(200); // Wait for update
    }
    
    // Check that output has been updated
    outputText = await page.locator(outputSelector).textContent();
    expect(outputText.trim()).not.toBe('');
    
    // Verify the output is in Tamil (contains Tamil Unicode characters)
    // Tamil Unicode range: \u0B80-\u0BFF
    const hasTamilCharacters = /[\u0B80-\u0BFF]/.test(outputText);
    expect(hasTamilCharacters).toBe(true);
    
    console.log('Real-time output:', outputText);
  });

  // Alternative UI Test: Neg_UI_0001 - Clear button functionality
  test('Neg_UI_0001: Clear button does not properly reset output', async ({ page }) => {
    const inputSelector = '#transliterateTextarea';
    const outputSelector = '#transliterateTextarea';
    const clearButtonSelector = '#clear-button'; // Update based on actual website
    
    // Enter some text
    await page.locator(inputSelector).fill('naan veetuku poren');
    await page.waitForTimeout(1000);
    
    // Verify output exists
    let outputText = await page.locator(outputSelector).textContent();
    expect(outputText.trim()).not.toBe('');
    
    // Click clear button
    await page.locator(clearButtonSelector).click();
    await page.waitForTimeout(500);
    
    // Check if output is cleared (this might fail if UI doesn't clear properly)
    const inputAfterClear = await page.locator(inputSelector).inputValue();
    const outputAfterClear = await page.locator(outputSelector).textContent();
    
    // Document if clear doesn't work as expected
    console.log('Input after clear:', inputAfterClear);
    console.log('Output after clear:', outputAfterClear);
    
    expect(inputAfterClear).toBe('');
    expect(outputAfterClear.trim()).toBe('');
  });

  // Alternative: Test copy functionality
  test('Pos_UI_0002: Copy button copies Tamil output correctly', async ({ page }) => {
    const inputSelector = '#transliterateTextarea';
    const outputSelector = '#transliterateTextarea';
    const copyButtonSelector = '#copy-button'; // Update based on actual website
    
    // Enter text
    await page.locator(inputSelector).fill('naan veetuku poren');
    await page.waitForTimeout(1000);
    
    // Get output text
    const outputText = await page.locator(outputSelector).inputValue();
    
    // Click copy button
    await page.locator(copyButtonSelector).click();
    await page.waitForTimeout(500);
    
    // Grant clipboard permissions (for Chromium)
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    
    // Verify clipboard content
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    
    expect(clipboardText.trim()).toBe(outputText.trim());
    console.log('Copied text:', clipboardText);
  });

  // Alternative: Test swap/reverse button (if available)
  test('Pos_UI_0003: Swap button reverses input/output languages', async ({ page }) => {
    const inputSelector = '#transliterateTextarea';
    const outputSelector = '#transliterateTextarea';
    const swapButtonSelector = '#swap-button'; // Update based on actual website
    
    // Enter Thanglish text
    const thanglishInput = 'naan veetuku poren';
    await page.locator(inputSelector).fill(thanglishInput);
    await page.waitForTimeout(1000);
    
    // Get Tamil output
    const tamilOutput = await page.locator(outputSelector).textContent();
    
    // Click swap button (if exists)
    try {
      await page.locator(swapButtonSelector).click();
      await page.waitForTimeout(500);
      
      // After swap, the Tamil should be in input and Thanglish in output
      const newInput = await page.locator(inputSelector).inputValue();
      
      // Verify swap happened
      expect(newInput.trim()).toBe(tamilOutput.trim());
      console.log('Swap successful - Input now contains:', newInput);
    } catch (error) {
      console.log('Swap button not found or not working');
      throw error;
    }
  });

});