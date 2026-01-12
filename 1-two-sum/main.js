// Input: array of integers nums and interger target
// Output: indices of two numbers -> only one solution

// Brute force
// cek semua dari index 0 + index 1 sama ga, and so on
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
