// selector-finder.js

const { chromium } = require('playwright');

(async () => {
  console.log('🔍 Starting Thanglish to Tamil Selector Finder...\n');
  
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    // Navigate to the website
    console.log('📍 Navigating to tamil.changathi.com...');
    await page.goto('https://tamil.changathi.com/');
    await page.waitForLoadState('networkidle');
    console.log('✅ Page loaded successfully\n');
    
    // Wait a bit for the page to fully render
    await page.waitForTimeout(2000);
    
    console.log('🔎 Analyzing page elements...\n');
    console.log('=' .repeat(60));
    
    // Find input field (Thanglish)
    console.log('\n📝 LOOKING FOR THANGLISH INPUT FIELD:');
    const inputSelectors = [
      'input[type="text"]',
      'textarea',
      '[placeholder*="Thanglish"]',
      '[placeholder*="thanglish"]',
      '[placeholder*="English"]',
      '#thanglish',
      '#input',
      '.input',
      '[name*="thanglish"]',
      '[id*="thanglish"]',
      '[id*="input"]',
      '[id*="source"]'
    ];
    
    for (const selector of inputSelectors) {
      try {
        const element = await page.locator(selector).first();
        if (await element.count() > 0) {
          const id = await element.getAttribute('id');
          const className = await element.getAttribute('class');
          const placeholder = await element.getAttribute('placeholder');
          const name = await element.getAttribute('name');
          
          console.log(`  ✓ Found with selector: "${selector}"`);
          if (id) console.log(`    ID: "${id}"`);
          if (className) console.log(`    Class: "${className}"`);
          if (placeholder) console.log(`    Placeholder: "${placeholder}"`);
          if (name) console.log(`    Name: "${name}"`);
          console.log('');
        }
      } catch (e) {
        // Skip
      }
    }
    
    // Find output field (Tamil)
    console.log('📤 LOOKING FOR TAMIL OUTPUT FIELD:');
    const outputSelectors = [
      'textarea[readonly]',
      '[placeholder*="Tamil"]',
      '[placeholder*="tamil"]',
      '[placeholder*="தமிழ்"]',
      '#tamil',
      '#output',
      '.output',
      '[name*="tamil"]',
      '[id*="tamil"]',
      '[id*="output"]',
      '[id*="target"]',
      'div[contenteditable]'
    ];
    
    for (const selector of outputSelectors) {
      try {
        const element = await page.locator(selector).first();
        if (await element.count() > 0) {
          const id = await element.getAttribute('id');
          const className = await element.getAttribute('class');
          const placeholder = await element.getAttribute('placeholder');
          const name = await element.getAttribute('name');
          
          console.log(`  ✓ Found with selector: "${selector}"`);
          if (id) console.log(`    ID: "${id}"`);
          if (className) console.log(`    Class: "${className}"`);
          if (placeholder) console.log(`    Placeholder: "${placeholder}"`);
          if (name) console.log(`    Name: "${name}"`);
          console.log('');
        }
      } catch (e) {
        // Skip
      }
    }
    
    // Find buttons
    console.log('🔘 LOOKING FOR BUTTONS:');
    const buttons = await page.locator('button').all();
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      const id = await button.getAttribute('id');
      const className = await button.getAttribute('class');
      const title = await button.getAttribute('title');
      
      console.log(`  Button ${i + 1}:`);
      if (text) console.log(`    Text: "${text.trim()}"`);
      if (id) console.log(`    ID: "${id}"`);
      if (className) console.log(`    Class: "${className}"`);
      if (title) console.log(`    Title: "${title}"`);
      console.log('');
    }
    
    // Also check for icon buttons (copy, clear, swap)
    console.log('🔘 LOOKING FOR ICON/SVG BUTTONS:');
    const svgButtons = await page.locator('button svg, button i, [role="button"]').all();
    for (let i = 0; i < svgButtons.length; i++) {
      const parent = svgButtons[i].locator('..');
      const id = await parent.getAttribute('id');
      const className = await parent.getAttribute('class');
      const title = await parent.getAttribute('title');
      const ariaLabel = await parent.getAttribute('aria-label');
      
      console.log(`  Icon Button ${i + 1}:`);
      if (id) console.log(`    ID: "${id}"`);
      if (className) console.log(`    Class: "${className}"`);
      if (title) console.log(`    Title: "${title}"`);
      if (ariaLabel) console.log(`    Aria-label: "${ariaLabel}"`);
      console.log('');
    }
    
    console.log('=' .repeat(60));
    console.log('\n✨ RECOMMENDED SELECTORS TO USE IN YOUR TESTS:\n');
    
    // Test with actual input
    console.log('🧪 Testing with actual Thanglish input: "naan veetuku poren"\n');
    
    // Try to find and fill input
    const possibleInputs = await page.locator('input, textarea').all();
    for (let i = 0; i < possibleInputs.length; i++) {
      try {
        const input = possibleInputs[i];
        const isReadonly = await input.getAttribute('readonly');
        if (!isReadonly) {
          await input.fill('naan veetuku poren');
          await page.waitForTimeout(1500);
          
          const id = await input.getAttribute('id');
          const className = await input.getAttribute('class');
          
          console.log(`✅ Input Field Found and Tested:`);
          if (id) console.log(`   Use selector: #${id}`);
          else if (className) {
            const firstClass = className.split(' ')[0];
            console.log(`   Use selector: .${firstClass}`);
          }
          
          // Check for output
          const allTextareas = await page.locator('textarea, [contenteditable], .output').all();
          for (const output of allTextareas) {
            const outputText = await output.textContent();
            if (outputText && outputText.trim() && outputText !== 'naan veetuku poren') {
              const outputId = await output.getAttribute('id');
              const outputClass = await output.getAttribute('class');
              
              console.log(`\n✅ Output Field Found and Tested:`);
              console.log(`   Tamil Output: "${outputText.trim()}"`);
              if (outputId) console.log(`   Use selector: #${outputId}`);
              else if (outputClass) {
                const firstClass = outputClass.split(' ')[0];
                console.log(`   Use selector: .${firstClass}`);
              }
              break;
            }
          }
          break;
        }
      } catch (e) {
        continue;
      }
    }
    
    console.log('\n💡 TIP: Update these selectors in your test files!');
    console.log('📝 Browser will stay open for 15 seconds so you can inspect manually...\n');
    
    await page.waitForTimeout(15000);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await browser.close();
    console.log('\n✅ Done! You can now update your test files with the correct selectors.');
  }
})();