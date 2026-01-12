const { containsDuplicate } = require("./main");

// Test suite for containsDuplicate function
describe("containsDuplicate", () => {
    test("should return true for an array with duplicates", () => {
        expect(containsDuplicate(1, 2, 3, 1)).toBe(true);
    });

    test("should return false for an array without duplicates", () => {
        expect(containsDuplicate(1, 2, 3, 4)).toBe(false);
    });

    test("should return true for an array with multiple duplicates", () => {
        expect(containsDuplicate(1, 1, 2, 3, 4)).toBe(true);
    });

    test("should return false for an empty array", () => {
        expect(containsDuplicate()).toBe(false);
    });

    test("should return true for an array with all identical elements", () => {
        expect(containsDuplicate(2, 2, 2, 2)).toBe(true);
    });
});
