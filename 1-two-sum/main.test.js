const { twoSum } = require("./main");

// Test suite for twoSum function
describe("twoSum", () => {
    test("should return indices [0, 1] for basic case", () => {
        expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
    });

    test("should return indices [1, 2] when sum is in the middle", () => {
        expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
    });

    test("should return indices [0, 1] for array with two elements", () => {
        expect(twoSum([3, 3], 6)).toEqual([0, 1]);
    });

    test("should return correct indices when target is negative", () => {
        expect(twoSum([-1, -2, -3, -4], -6)).toEqual([1, 3]);
    });

    test("should handle array with negative and positive numbers", () => {
        expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
    });

    test("should return empty array when no solution exists", () => {
        expect(twoSum([1, 2, 3], 10)).toEqual([]);
    });

    test("should handle large numbers", () => {
        expect(twoSum([1000, 2000, 3000], 5000)).toEqual([1, 2]);
    });

    test("should work with zero as target", () => {
        expect(twoSum([0, 4, 3, 0], 0)).toEqual([0, 3]);
    });

    test("should handle array with duplicate numbers", () => {
        expect(twoSum([5, 5, 10, 1], 10)).toEqual([0, 1]);
    });
});
