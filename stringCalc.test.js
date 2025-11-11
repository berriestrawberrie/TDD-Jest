import stringCalc from "./stringCalc.js";

describe("stringCalculator", () => {
  test("Test1:should return 0 for an empty string input", () => {
    const result = stringCalc("");
    expect(result).toBe(0);
  });
  test("Test2: should return the number itself for a single number input", () => {
    const result = stringCalc("5");
    expect(result).toBe(5);
  });
  test("should return the sum of two numbers separated by a comma", () => {
    const result = stringCalc("1,2");
    expect(result).toBe(3);
  });
});
