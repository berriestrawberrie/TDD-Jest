import formatDate from "./formatDate.js";

describe("formatDate", () => {
  test("Test1: should return an empty string for null or undefined input", () => {
    expect(formatDate(null)).toBe("");
    expect(formatDate(undefined)).toBe("");
  });
  test("Test2: should correctly format a given Date object to MM/DD/YYYY one day earlier", () => {
    const inputDate = new Date("2025-11-06");
    const expectedOutput = "11/06/2025";
    expect(formatDate(inputDate)).toBe(expectedOutput);
  });

  test("Test3: should correctly format a different Date object to ensure the logic is generic", () => {
    const inputDate = new Date("2030-01-01");
    const expectedOutput = "01/01/2030";
    expect(formatDate(inputDate)).toBe(expectedOutput);
  });
});
