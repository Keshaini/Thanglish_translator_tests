// tests/positive-functional.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Thanglish to Tamil', () => {
  
  async function getTamilOutput(page, thanglishInput) {
  const inputElement = await page.locator('#transliterateTextarea');
  
  await inputElement.clear();
  await page.waitForTimeout(100);
  
  const words = thanglishInput.split(' ');
  
  for (const word of words) {
    await inputElement.type(word);
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
  }
  
  await page.waitForTimeout(500);
  const tamilText = await inputElement.inputValue();
  return tamilText;
  }

  test.beforeEach(async ({ page }) => {
    // Navigate to the Thanglish translator website
    await page.goto('https://tamil.changathi.com/');
    await page.waitForLoadState('networkidle');
  });

  // Test Case: Pos_Fun_0001 - Simple greeting
  test('Pos_Fun_0001: Convert a short daily greeting phrase', async ({ page }) => {
    const input = 'unakku epdi irukku?';
    const expectedOutput = 'உனக்கு எப்டி இருக்கு?';
    
    // Enter input in the Thanglish field
    await page.locator('#transliterateTextarea').fill(input); // UPDATE SELECTOR
    
    // Wait for real-time conversion
    await page.waitForTimeout(1000);
    
    // Get actual output
    const actualOutput = await getTamilOutput(page);
    
    // Assertion
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0002 - Simple sentence (present tense)
  test('Pos_Fun_0002: Convert simple present tense sentence', async ({ page }) => {
    const input = 'naan veetuku poren';
    const expectedOutput = 'நான் வீட்டுக்கு போறேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0003 - Request form
  test('Pos_Fun_0003: Convert a polite request', async ({ page }) => {
    const input = 'enakku konjam help panna mudiyuma?';
    const expectedOutput = 'எனக்கு கொஞ்சம் ஹெல்ப் பண்ண முடியுமா?';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0004 - Compound sentence
  test('Pos_Fun_0004: Convert compound sentence', async ({ page }) => {
    const input = 'naan veetuku poren, aanaa mazhai peiyuradhu naala ippo poha mudiyaadhu';
    const expectedOutput = 'நான் வீட்டுக்கு போறேன், ஆனா மழை பெய்யுறது நாலா இப்போ போக முடியாது';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0005 - Negative form
  test('Pos_Fun_0005: Convert negative sentence', async ({ page }) => {
    const input = 'naan apdi panna maaten';
    const expectedOutput = 'நான் அப்டி பண்ண மாட்டேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0006 - Imperative (command)
  test('Pos_Fun_0006: Convert imperative command', async ({ page }) => {
    const input = 'seekiram vaa';
    const expectedOutput = 'சீக்கிரம் வா';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0007 - Past tense
  test('Pos_Fun_0007: Convert past tense sentence', async ({ page }) => {
    const input = 'naan nethu veetuku ponen';
    const expectedOutput = 'நான் நேத்து வீட்டுக்கு போனேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0008 - Future tense
  test('Pos_Fun_0008: Convert future tense sentence', async ({ page }) => {
    const input = 'naan naalaikku varen';
    const expectedOutput = 'நான் நாளைக்கு வரேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0009 - Mixed language (English + Thanglish)
  test('Pos_Fun_0009: Convert sentence with English technical terms', async ({ page }) => {
    const input = 'enakku email anuppu';
    const expectedOutput = 'எனக்கு email அனுப்பு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0010 - Plural form
  test('Pos_Fun_0010: Convert plural pronoun sentence', async ({ page }) => {
    const input = 'naanga povom';
    const expectedOutput = 'நாங்க போவோம்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0011 - Interrogative question
  test('Pos_Fun_0011: Convert interrogative question form', async ({ page }) => {
    const input = 'nee eppo vara nenachirukke?';
    const expectedOutput = 'நீ எப்போ வர நெனச்சிருக்கே?';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0012 - Complex sentence with condition
  test('Pos_Fun_0012: Convert complex conditional sentence', async ({ page }) => {
    const input = 'nee vandhaa naan paathukkuren';
    const expectedOutput = 'நீ வந்தா நான் பாத்துக்குறேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0013 - Greeting
  test('Pos_Fun_0013: Convert common Tamil greeting', async ({ page }) => {
    const input = 'vanakkam!';
    const expectedOutput = 'வணக்கம்!';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0014 - Polite request
  test('Pos_Fun_0014: Convert polite request with dayavu', async ({ page }) => {
    const input = 'dayavu seidhu adha konjam paaru';
    const expectedOutput = 'தயவு செய்து அத கொஞ்சம் பாரு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0015 - Informal phrasing
  test('Pos_Fun_0015: Convert informal command', async ({ page }) => {
    const input = 'dei, adha paaru da';
    const expectedOutput = 'டேய், அத பாரு டா';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0016 - Day-to-day expression
  test('Pos_Fun_0016: Convert common daily expression', async ({ page }) => {
    const input = 'enakku thookam varudhu';
    const expectedOutput = 'எனக்கு தூக்கம் வருது';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0017 - Multi-word collocation
  test('Pos_Fun_0017: Convert multi-word expression', async ({ page }) => {
    const input = 'konjam iru';
    const expectedOutput = 'கொஞ்சம் இரு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0018 - Repeated word for emphasis
  test('Pos_Fun_0018: Convert repeated word expression', async ({ page }) => {
    const input = 'sari sari';
    const expectedOutput = 'சரி சரி';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0019 - Negation pattern
  test('Pos_Fun_0019: Convert negation sentence', async ({ page }) => {
    const input = 'enakku adhu veenaam';
    const expectedOutput = 'எனக்கு அது வேணாம்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0020 - Response phrase
  test('Pos_Fun_0020: Convert affirmative response', async ({ page }) => {
    const input = 'sari, naan pannuren';
    const expectedOutput = 'சரி, நான் பண்றேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0021 - Sentence with place name (medium length)
  test('Pos_Fun_0021: Convert sentence with English place name', async ({ page }) => {
    const input = 'Kumar Colombo poga poraana';
    const expectedOutput = 'குமார் Colombo போக போறானா';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0022 - Technical term with Thanglish (medium)
  test('Pos_Fun_0022: Convert sentence with technical terms', async ({ page }) => {
    const input = 'Zoom meeting irukku';
    const expectedOutput = 'Zoom மீட்டிங் இருக்கு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0023 - Currency and numbers
  test('Pos_Fun_0023: Convert sentence with currency', async ({ page }) => {
    const input = 'enakku Rs. 500 kuduu';
    const expectedOutput = 'எனக்கு Rs. 500 குடு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  // Test Case: Pos_Fun_0024 - Punctuation handling
  test('Pos_Fun_0024: Convert sentence with punctuation', async ({ page }) => {
    const input = 'dei macha! super da!!';
    const expectedOutput = 'டேய் மச்சா! சூப்பர் டா!!';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

});