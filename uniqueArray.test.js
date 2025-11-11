import uniqueArray from "./uniqueArray.js";

describe("uniqueArray", () => {
  test("Test1: should return the original array if it contains no duplicates", () => {
    const input = [1, 2, 3];
    const result = uniqueArray(input);
    expect(result).toEqual([1, 2, 3]);
  });
  test("Test2: should return an array with only unique values when duplicates are present", () => {
    const input = [1, 1, 2, 3, 2];
    const result = uniqueArray(input);
    expect(result).toEqual([1, 2, 3]);
  });
  test("Test3: should handle and remove multiple sequential duplicates", () => {
    const input = [5, 5, 5];
    const result = uniqueArray(input);
    expect(result).toEqual([5]);
  });
});
