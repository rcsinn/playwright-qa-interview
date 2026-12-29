# Section 3: Playwright Hands-on Coding Assessment

**Duration:** 20 Minutes  
**Maximum Marks:** 40

Candidate Name: __________________________

Date: __________________

## Instructions

- Use Playwright with TypeScript.
- Implement your solution in `tests/hands-on.spec.ts`.
- Use appropriate locators and assertions.
- Avoid unnecessary fixed waits.
- Write independent and maintainable tests.
- Explain your implementation when asked.

---

## Task 1: Automate Login Workflow (15 Marks)

**Application:** https://www.saucedemo.com/

Use the following test credentials:

| Field | Value |
|---|---|
| Username | standard_user |
| Password | secret_sauce |

### Requirements

1. Navigate to the application.
2. Enter the username and password.
3. Click the Login button.
4. Verify successful login.
5. Verify that the Products heading is visible.
6. Verify that the inventory page has loaded.

**Evaluation:**
- Navigation and interaction: 4 marks
- Locator strategy: 4 marks
- Login validation: 4 marks
- Assertions and code quality: 3 marks

---

## Task 2: Dynamic Product Selection (15 Marks)

Continue using the SauceDemo application.

### Requirements

1. Locate the product named `Sauce Labs Backpack`.
2. Find its corresponding Add to cart button.
3. Click only the Add to cart button belonging to this product.
4. Verify that the cart badge displays `1`.
5. Open the shopping cart.
6. Verify that Sauce Labs Backpack appears in the cart.

**Evaluation:**
- Product identification: 4 marks
- Product-specific locator: 5 marks
- Cart interaction: 3 marks
- Assertions: 3 marks

---

## Task 3: API and UI Validation (10 Marks)

Use the following public API:

`https://jsonplaceholder.typicode.com/posts/1`

### Requirements

1. Use Playwright's `request` fixture to send a GET request.
2. Verify that the response status is 200.
3. Read the JSON response.
4. Verify that `userId` equals `1`.
5. Verify that `id` equals `1`.
6. Verify that the response contains a non-empty title.
7. Explain how you would verify that the title returned by the API is correctly displayed in a web application's UI.

**Evaluation:**
- API request and response handling: 3 marks
- Status and data validation: 4 marks
- UI integration explanation: 3 marks

---

## Submission Requirements

Create the following file:

`tests/hands-on.spec.ts`

Include all three tasks in the same test file.

Your code should be executable using:

```bash
npx playwright test tests/hands-on.spec.ts
```

## Final Marks

| Section | Marks |
|---|---:|
| Task 1: Login Workflow | 15 |
| Task 2: Dynamic Product Selection | 15 |
| Task 3: API and UI Validation | 10 |
| **Total** | **40** |

---

**End of Hands-on Assessment**