cat > candidate/debugging-assessment.md <<'EOF'
# Section 2: Playwright Debugging Assessment

**Duration:** 20 Minutes  
**Maximum Marks:** 30

Candidate Name: __________________________

Date: __________________

## Instructions

- Analyze each code snippet carefully.
- Identify the problem.
- Explain why the problem occurs.
- Suggest or write the corrected code.
- Each scenario carries 6 marks.

---

## Q1. Locator and Syntax Error (6 Marks)

Analyze the following code:

```typescript
import { test, expect } from '@playwright/test';

test('Verify login button', async ({ page }) => {
  await page.goto('https://example.com');

  const loginButton = page.getByRole('button', {
    name: 'Login'
  }

  await loginButton.click();
});