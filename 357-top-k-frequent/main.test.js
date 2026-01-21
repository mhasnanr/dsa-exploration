const { topKMostFrequent } = require("./main");

describe("topKMostFrequent", () => {
    test("returns top 2 frequent elements", () => {
        expect(topKMostFrequent([1, 2, 3, 3, 3, 4, 1, 1, 2], 2)).toEqual([
            1, 3,
        ]);
    });

    test("returns top 1 frequent element", () => {
        expect(topKMostFrequent([5, 5, 6, 7, 5, 6], 1)).toEqual([5]);
    });

    test("returns all elements when k equals unique count", () => {
        expect(topKMostFrequent([1, 2, 3], 3)).toEqual([1, 2, 3]);
    });

    test("returns empty array for empty input", () => {
        expect(topKMostFrequent([], 2)).toEqual([]);
    });

    test("returns correct for k greater than unique count", () => {
        expect(topKMostFrequent([1, 2], 5)).toEqual([1, 2]);
    });
});
