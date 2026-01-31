// tests/negative-functional.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Negative Functional Tests - Thanglish to Tamil', () => {
  
  async function getTamilOutput(page) {
  const outputElement = await page.locator('#transliterateTextarea');
  
  // Wait a bit more for conversion to happen
  await page.waitForTimeout(2000);
  
  // Get the INPUT VALUE (not textContent)
  const value = await outputElement.inputValue();
  
  return value;
  }

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.waitForLoadState('networkidle');
  });

  // Test Case: Neg_Fun_0001 - Joined words without spaces
  test('Neg_Fun_0001: Joined words cause incorrect conversion', async ({ page }) => {
    const input = 'naanveetukuporen'; // No spaces
    const expectedOutput = 'நான் வீட்டுக்கு போறேன்'; // Should separate words
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    // This should FAIL - document the actual incorrect output
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0002 - Complex slang expression
  test('Neg_Fun_0002: Slang with mixed expressions fails conversion', async ({ page }) => {
    const input = 'aamaanga da, adha correct aa pannu da bro';
    const expectedOutput = 'ஆமாங்க டா, அத கரெக்ட் ஆ பண்ணு டா ப்ரோ';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    // Expected to fail due to slang complexity
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0003 - Excessive punctuation
  test('Neg_Fun_0003: Multiple punctuation marks cause issues', async ({ page }) => {
    const input = 'unakku epdi irukku???!!!';
    const expectedOutput = 'உனக்கு எப்டி இருக்கு???!!!';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0004 - Long paragraph input
  test('Neg_Fun_0004: Very long paragraph causes conversion errors', async ({ page }) => {
    const input = 'innaiku kaalai elundhu velai ku ready aagi kilambunen. aanaa bus late vandhadhu naala office ku late aagiduchu. boss konjam kovamaa irundhaar, aanaa naan traffic paththi solliten. aprom lunch break la friends oda saaptu pesitu vandhen. evening meeting romba busy aa pochu. veetuku vandhadhum tired aa irundhudhu. dinner saaptu TV paathutu thoongunen.';
    const expectedOutput = 'இன்னைக்கு காலை எழுந்து வேலைக்கு ரெடி ஆகி கிளம்புனேன். ஆனா பஸ் லேட் வந்ததுனாலா ஆஃபீஸ்க்கு லேட் ஆகிடுச்சு. பாஸ் கொஞ்சம் கோவமா இருந்தார், ஆனா நான் ட்ராஃபிக் பத்தி சொல்லிட்டேன். அப்ரம் லஞ்ச் ப்ரேக்ல ஃப்ரெண்ட்ஸ் ஓட சாப்ட்டு பேசிட்டு வந்தேன். ஈவ்னிங் மீட்டிங் ரொம்ப பிஸி ஆ போச்சு. வீட்டுக்கு வந்ததும் டயர்ட் ஆ இருந்துது. டின்னர் சாப்ட்டு டிவி பாத்துட்டு தூங்குனேன்.';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(2000); // Longer wait for processing
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0005 - Multiple line breaks
  test('Neg_Fun_0005: Multiple line breaks disrupt conversion', async ({ page }) => {
    const input = 'naan veetuku poren\n\n\nnee varuvaiyaa ennodave?';
    const expectedOutput = 'நான் வீட்டுக்கு போறேன்\n\n\nநீ வருவையா என்னோடவே?';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0006 - Excessive spaces between words
  test('Neg_Fun_0006: Excessive spaces cause formatting issues', async ({ page }) => {
    const input = 'naan     veetuku     poren';
    const expectedOutput = 'நான் வீட்டுக்கு போறேன்'; // Should normalize spaces
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    // May fail to normalize spaces properly
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0007 - Ambiguous abbreviations and slang
  test('Neg_Fun_0007: Chat-style abbreviations fail conversion', async ({ page }) => {
    const input = 'plz send the doc ASAP via msg bro';
    const expectedOutput = 'தயவுசெய்து டாகுமெண்ட் உடனே மெஸேஜ் மூலமா அனுப்பு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0008 - Repeated emphasis words with typos
  test('Neg_Fun_0008: Repeated words with variations fail', async ({ page }) => {
    const input = 'seekiram seekiram konjam konjam';
    const expectedOutput = 'சீக்கிரம் சீக்கிரம் கொஞ்சம் கொஞ்சம்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0009 - Mixed special characters
  test('Neg_Fun_0009: Special characters disrupt conversion', async ({ page }) => {
    const input = 'enakku Rs. 5000 @ 10% discount oda kuduu';
    const expectedOutput = 'எனக்கு Rs. 5000 @ 10% டிஸ்கவுண்ட் ஓட குடு';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

  // Test Case: Neg_Fun_0010 - Complex nested sentence structure
  test('Neg_Fun_0010: Complex nested structure causes errors', async ({ page }) => {
    const input = 'nee vandhaa naan paathukkuren, aanaa mazhai vandhaa naanga vara mudiyaadhu nu nenachirundhen';
    const expectedOutput = 'நீ வந்தா நான் பாத்துக்குறேன், ஆனா மழை வந்தா நாங்க வர முடியாதுனு நெனச்சிருந்தேன்';
    
    await page.locator('#transliterateTextarea').fill(input);
    await page.waitForTimeout(1000);
    
    const actualOutput = await getTamilOutput(page);
    
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log('Actual (incorrect) output:', actualOutput);
  });

});