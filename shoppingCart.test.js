import shoppingCart from "./shoppingCart.js";

describe("shoppingCart", () => {
  test("Test1: should return 0 for an empty array input", () => {
    const result = shoppingCart([]);
    expect(result).toBe(0);
  });
  test("Test2: should correctly sum the price of a single item", () => {
    const items = [{ price: 10, quantity: 1 }];
    const result = shoppingCart(items);
    expect(result).toBe(10);
  });
  test("Test3: should correctly sum the total for multiple items", () => {
    const items = [
      { price: 5, quantity: 2 },
      { price: 10, quantity: 1 },
    ];
    const result = shoppingCart(items);
    expect(result).toBe(20);
  });
});
