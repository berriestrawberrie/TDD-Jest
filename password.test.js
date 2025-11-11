import password from "./password.js";

describe("Check Password", () => {
  test("Test1: should return false if the password is less than 8 characters long", () => {
    expect(password("short")).toBe(false);
  });
  test("Test2: should return false if the password does not contain at least one number", () => {
    expect(password("Password")).toBe(false);
  });
  test("Test3: should return true if the password is 8+ characters and contains at least one number", () => {
    expect(password("Secure123")).toBe(true);
  });
});
