## 🧪 Running Jest Tests

This project uses [Jest](https://jestjs.io/) for test-driven development.

### 📦 Setup

Before running tests, make sure dependencies are installed:

```bash
npm install
```

### ▶️ Run Tests

To execute the test suite, run:

```bash
npm test
```

This command uses the custom script defined in `package.json`:

```json
"scripts": {
  "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
}
```

> ℹ️ Note: The `--experimental-vm-modules` flag is required for Jest to work with ES modules (`type: "module"`).

### 📁 Test Files

Place your test files alongside your source files or in a dedicated `__tests__` folder. Use the `.test.js` or `.spec.js` naming convention.

Example:

```
src/
├── shoppingCart.js
├── shoppingCart.test.js
```

### ✅ Writing Tests

Tests are written using Jest’s `describe` and `test` blocks. Example:

```javascript
describe("shoppingCart", () => {
  test("returns 0 for empty array", () => {
    expect(shoppingCart([])).toBe(0);
  });
});
```

---

Let me know if you’d like to include coverage reporting or CI setup instructions too!
