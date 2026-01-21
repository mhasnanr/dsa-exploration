// Input: array of nums and an integer k
// Output: array of k most frequent elements

// brute force
// const topKMostFrequent = (nums, k) => {
//     const freqMap = new Map();
//     for (let num of nums) {
//         freqMap.set(num, (freqMap.get(num) || 0) + 1);
//     }
//     // bucket isinya total number of frequency, knp? krn ga mungkin ada freq lebih dari length array
//     const buckets = Array.from({ length: nums.length + 1 }, () => []);
//     for (let [num, freq] of freqMap.entries()) {
//         // yaudah masukin aja occurrence nya ke bucket sesuai freq
//         buckets[freq].push(num);
//     }
//     const result = [];
//     for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
//         for (let num of buckets[i]) {
//             result.push(num);
//             if (result.length === k) break;
//         }
//     }
//     return result;
// };

// Sorting frequency map
const topKMostFrequent = (nums, k) => {
    const map = new Map();

    for (let num of nums) {
        if (map.has(num)) {
            map.set(num, map.get(num) + 1);
        } else {
            map.set(num, 1);
        }
    }

    const sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);
    return sorted.filter((a, i) => i < k).map((item) => item[0]);
};

console.log(topKMostFrequent([1, 2, 3, 3, 3, 4, 1, 1, 2], 2));

module.exports = { topKMostFrequent };
