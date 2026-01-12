const { validAnagram } = require("./main");

// Test suite for validAnagram function
describe("validAnagram", () => {
    test("should return true for valid anagrams", () => {
        expect(validAnagram("anagram", "nagaram")).toBe(true);
    });

    test("should return false for non-anagrams", () => {
        expect(validAnagram("rat", "car")).toBe(false);
    });

    test("should return false for strings with different lengths", () => {
        expect(validAnagram("catt", "tac")).toBe(false);
    });

    test("should return true for empty strings", () => {
        expect(validAnagram("", "")).toBe(true);
    });

    test("should return true for single character anagrams", () => {
        expect(validAnagram("a", "a")).toBe(true);
    });

    test("should return false for single character non-anagrams", () => {
        expect(validAnagram("a", "b")).toBe(false);
    });

    test("should return true for anagrams with repeated characters", () => {
        expect(validAnagram("aabbcc", "abcabc")).toBe(true);
    });

    test("should return false for strings with same characters but different counts", () => {
        expect(validAnagram("aab", "abb")).toBe(false);
    });

    test("should be case-sensitive", () => {
        expect(validAnagram("Listen", "Silent")).toBe(false);
    });
});
