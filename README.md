# Thanglish to Tamil Translator - Automated Testing Project

## Project Overview
This project contains automated test cases for the Thanglish to Tamil translation system available at [tamil.changathi.com](https://tamil.changathi.com/).

**Student:** [IT23832862]  
**Module:** IT3040 – ITPM  
**Assignment:** Assignment 1 - Option 2

## Test Coverage
- **24+ Positive Functional Tests**: Scenarios where the system correctly converts Thanglish to Tamil
- **10+ Negative Functional Tests**: Scenarios where the system fails or behaves incorrectly
- **1 UI Test**: Testing the user interface behavior (real-time updates)

### Categories Covered
1. Sentence structures (simple, compound, complex)
2. Interrogative and imperative forms
3. Positive and negative sentence forms
4. Daily language usage (greetings, requests, responses)
5. Polite vs informal phrasing
6. Word combinations and phrase patterns
7. Grammatical forms (tenses, negation, pronouns)
8. Input length variations (short, medium, long)
9. Mixed language content (Thanglish + English)
10. Punctuation and numeric formats
11. Formatting (spaces, line breaks)
12. Informal language and slang

## Project Structure
```
thanglish-translator-tests/
├── tests/
│   ├── positive-functional.spec.js    # 24+ positive test cases
│   ├── negative-functional.spec.js    # 10+ negative test cases
│   └── ui-tests.spec.js               # 1 UI test case
├── playwright.config.js               # Playwright configuration
├── package.json                       # Project dependencies
├── README.md                          # This file
└── .gitignore                         # Git ignore file
```

## Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- **Tamil language knowledge** - To verify conversion accuracy

## Installation

### 1. Clone the Repository
```bash
git clone [YOUR_GITHUB_REPO_URL]
cd thanglish-translator-tests
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

## Running Tests

### Run All Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
# Run only positive functional tests
npx playwright test positive-functional.spec.js

# Run only negative functional tests
npx playwright test negative-functional.spec.js

# Run only UI tests
npx playwright test ui-tests.spec.js
```

### Run Tests in Headed Mode (See Browser)
```bash
npx playwright test --headed
```

### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

### Generate HTML Report
```bash
npx playwright test --reporter=html
npx playwright show-report
```

## Test Execution Notes

### Before Running Tests
1. Ensure you have a stable internet connection
2. The website [tamil.changathi.com](https://tamil.changathi.com/) should be accessible
3. Update the CSS selectors in test files if the website structure changes

### Expected Behavior
- **Positive tests** should PASS - system converts correctly
- **Negative tests** should FAIL (documented failures) - system has issues
- **UI tests** verify interface behavior

### Selectors Used
**Important:** Update these selectors based on the actual website structure:
- Input field: `#thanglish-input`
- Output field: `#tamil-output`
- Clear button: `#clear-button`
- Copy button: `#copy-button`
- Swap button: `#swap-button`

To find actual selectors:
1. Visit the website
2. Right-click on elements → Inspect
3. Find the `id` or `class` attributes
4. Update in test files accordingly

## Finding Correct Selectors

### Method 1: Use the Selector Finder Script
```bash
node selector-finder.js
```

### Method 2: Manual Inspection
1. Open https://tamil.changathi.com/ in Chrome
2. Right-click on input box → Inspect
3. Look for `id=""` or `class=""` in the HTML
4. Note the selector
5. Update in all test files

### Common Selector Patterns
- By ID: `#element-id`
- By class: `.class-name`
- By attribute: `[placeholder="Thanglish"]`
- By tag and attribute: `textarea[name="input"]`

## Tamil Unicode Reference

Tamil script uses Unicode range: U+0B80 to U+0BFF

### Common Tamil Characters in Tests:
- நான் (naan) - I
- வீட்டுக்கு (veetuku) - to home
- போறேன் (poren) - going
- எனக்கு (enakku) - to me
- தமிழ் (tamil) - Tamil

## Troubleshooting

### Tests Fail to Run
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npx playwright install
```

### Element Not Found Errors
- Check if website structure has changed
- Update CSS selectors in test files
- Increase wait times if needed

### Browser Not Opening
```bash
# Reinstall browsers
npx playwright install --force
```

### Tamil Characters Not Displaying
- Ensure your system has Tamil fonts installed
- Check browser encoding (should be UTF-8)
- Verify terminal/IDE supports Unicode

## Test Case Examples

### Positive Test Example
```javascript
Input: 'naan veetuku poren'
Expected: 'நான் வீட்டுக்கு போறேன்'
Status: PASS
```

### Negative Test Example
```javascript
Input: 'naanveetukuporen' (no spaces)
Expected: 'நான் வீட்டுக்கு போறேன்'
Actual: 'நான்வீட்டுக்குபோறேன்' (incorrect)
Status: FAIL
```

## Project Deliverables
1. ✅ Playwright test scripts (this repository)
2. ✅ Git repository link (included in submission)
3. ✅ Excel file with test case documentation
4. ✅ README.md with setup instructions

## Documentation
All test cases are documented in the accompanying Excel file following the template format specified in Assignment 1 guidelines.

## Important Notes

### Language Considerations
- All test inputs are in **Thanglish** (Tamil written in English letters)
- All expected outputs are in **Tamil script** (தமிழ்)
- Verify outputs manually if you're fluent in Tamil
- Use online Tamil keyboards to verify complex characters

### Test Case Creation
- Create unique test cases (avoid plagiarism)
- Cover all required categories
- Test different input lengths (S, M, L)
- Include edge cases and common failures

## Contact
For questions or issues, please contact:  
**[Keshaini Yogeswaran]**  
**[it23832862@my.sliit.lk]**  
**[IT23832862]**

## License
This project is created for academic purposes as part of IT3040 – ITPM coursework.

---
**Last Updated:** [30/01/2026]  
**Website Tested:** https://tamil.changathi.com/  
**Option:** Option 2 - Thanglish to Tamil