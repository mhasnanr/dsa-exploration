// Input: array of integers nums and interger target
// Output: indices of two numbers -> only one solution

// Brute force
// cek semua dari index 0 + index 1 sama ga, and so on
// apply two loops
// const twoSum = (nums, target) => {
//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i + 1; j < nums.length; j++) {
//             if (nums[i] + nums[j] === target) {
//                 return [i, j];
//             }
//         }
//     }
//     return [];
// };

// Sorting + Two pointers
// const twoSum = (nums, target) => {
//     const numsWithIndex = nums.map((num, index) => ({ num, index }));
//     numsWithIndex.sort((a, b) => a.num - b.num);
//     let left = 0;
//     let right = numsWithIndex.length - 1;
//     while (left < right) {
//         const sum = numsWithIndex[left].num + numsWithIndex[right].num;
//         if (sum === target) {
//             return [numsWithIndex[left].index, numsWithIndex[right].index];
//         } else if (sum < target) {
//             left++;
//         } else {
//             right--;
//         }
//     }
//     return [];
// };

// Sorted + Binary Search
// const twoSum = (nums, target) => {
//     const numsWithIndex = nums.map((num, index) => ({ num, index }));
//     numsWithIndex.sort((a, b) => a.num - b.num);
//     for (let i = 0; i < numsWithIndex.length; i++) {
//         const complement = target - numsWithIndex[i].num;
//         let left = i + 1;
//         let right = numsWithIndex.length - 1;
//         while (left <= right) {
//             const mid = Math.floor((left + right) / 2);
//             if (numsWithIndex[mid].num === complement) {
//                 return [numsWithIndex[i].index, numsWithIndex[mid].index];
//             } else if (numsWithIndex[mid].num < complement) {
//                 left = mid + 1;
//             } else {
//                 right = mid - 1;
//             }
//         }
//     }
//     return [];
// };

// Hash Map
const twoSum = (nums, target) => {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        } else {
            map.set(nums[i], i);
        }
    }

    return [];
};

console.log(twoSum([1, 2, 3, 4], 9));

module.exports = { twoSum };
