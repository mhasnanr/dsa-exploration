// Input: array of strings, group anagrams together
// Output: array of arrays, each containing anagrams

// Brute force
// const groupAnagrams = (strs) => {
//     const result = [];
//     const visited = Array.from({ length: strs.length }, () => false);
//     for (let i = 0; i < strs.length; i++) {
//         if (visited[i]) continue;
//         const group = [strs[i]];
//         visited[i] = true;
//         for (let j = i + 1; j < strs.length; j++) {
//             if (areAnagrams(strs[i], strs[j]) && !visited[j]) {
//                 group.push(strs[j]);
//                 visited[j] = true;
//             }
//         }
//         result.push(group);
//     }
//     return result;
// };
// const areAnagrams = (a, b) => {
//     if (a.length != b.length) return false;
//     const charCount = {};
//     for (let char of a) {
//         charCount[char] = (charCount[char] || 0) + 1;
//     }
//     for (let char of b) {
//         if (!charCount[char]) return false;
//         charCount[char]--;
//     }
//     return true;
// };

// Sorting each string
// const groupAnagrams = (strs) => {
//     const result = [];
//     const newStrs = [];

//     for (let str of strs) {
//         const newStr = str.split("").sort().join("");
//         newStrs.push(newStr);
//     }

//     const visited = Array.from({ length: strs.length }, () => false);
//     for (let i = 0; i < newStrs.length; i++) {
//         if (visited[i]) continue;
//         const group = [strs[i]];
//         visited[i] = true;
//         for (let j = i + 1; j < newStrs.length; j++) {
//             if (newStrs[i] === newStrs[j] && !visited[j]) {
//                 group.push(strs[j]);
//                 visited[j] = true;
//             }
//         }
//         result.push(group);
//     }

//     return result;
// };

// Hashmap, idenya adalah ngubah jadi array 26 karakter, dijadikan string then jadi key
const groupAnagrams = (strs) => {
    if (strs.length == 0) return [];

    const map = new Map();

    for (let str of strs) {
        const alphabets = Array.from({ length: 26 }, () => 0);
        for (let char of str) {
            const index = char.charCodeAt(0) - "a".charCodeAt(0);
            alphabets[index]++;
        }
        const key = alphabets.join("");
        if (map.has(key)) {
            map.set(key, [...map.get(key), str]);
        } else {
            map.set(key, [str]);
        }
    }

    return [...map.values()];
};

module.exports = { groupAnagrams };
