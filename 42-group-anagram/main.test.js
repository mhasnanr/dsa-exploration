const { groupAnagrams } = require("./main");

describe("groupAnagrams", () => {
    test("should group anagrams correctly - basic case", () => {
        const input = ["eat", "tea", "tan", "ate", "nat", "bat"];
        const result = groupAnagrams(input);

        // Sort arrays for comparison since order doesn't matter
        const sortedResult = result.map((group) => group.sort()).sort();
        const expected = [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
            .map((group) => group.sort())
            .sort();

        expect(sortedResult).toEqual(expected);
    });

    test("should handle empty array", () => {
        const input = [];
        const result = groupAnagrams(input);
        expect(result).toEqual([]);
    });

    test("should handle single string", () => {
        const input = ["a"];
        const result = groupAnagrams(input);
        expect(result).toEqual([["a"]]);
    });

    test("should handle all same anagrams", () => {
        const input = ["abc", "bca", "cab"];
        const result = groupAnagrams(input);
        const sortedResult = result[0].sort();

        expect(result.length).toBe(1);
        expect(sortedResult).toEqual(["abc", "bca", "cab"]);
    });

    test("should handle no anagrams", () => {
        const input = ["a", "b", "c"];
        const result = groupAnagrams(input);

        expect(result.length).toBe(3);
        expect(result.flat().sort()).toEqual(["a", "b", "c"]);
    });

    test("should handle empty strings", () => {
        const input = ["", ""];
        const result = groupAnagrams(input);

        expect(result).toEqual([["", ""]]);
    });

    test("should handle strings with repeated characters", () => {
        const input = ["aab", "aba", "baa", "abc"];
        const result = groupAnagrams(input);

        const sortedResult = result.map((group) => group.sort()).sort();
        const expected = [["aab", "aba", "baa"], ["abc"]]
            .map((group) => group.sort())
            .sort();

        expect(sortedResult).toEqual(expected);
    });

    test("should handle longer strings", () => {
        const input = ["listen", "silent", "enlist", "hello"];
        const result = groupAnagrams(input);

        const sortedResult = result.map((group) => group.sort()).sort();
        const expected = [["enlist", "listen", "silent"], ["hello"]]
            .map((group) => group.sort())
            .sort();

        expect(sortedResult).toEqual(expected);
    });
});
