// Input: string s and string t
// Output: return true if t is an anagram of s, and false otherwise

// Brute force
// compare character di a, ada ga di b
// same => remove both

// Sorting dulu
// const validAnagram = (a, b) => {
//     if (a.length != b.length) return false;

//     const newA = a.split("").sort().join("");
//     const newB = b.split("").sort().join("");

//     if (newA === newB) return true;
//     return false;
// };

// Hashmap or Array
// Array => only 26 chars => initialize with zeros
const validAnagram = (a, b) => {
    if (a.length != b.length) return false;

    const alphabets = Array.from({ length: 26 }, () => 0);

    for (let i = 0; i < a.length; i++) {
        const indexA = a[i].charCodeAt(0) - "a".charCodeAt(0);
        const indexB = b[i].charCodeAt(0) - "a".charCodeAt(0);
        alphabets[indexA]++;
        alphabets[indexB]--;
    }

    for (let count of alphabets) {
        if (count != 0) {
            return false;
        }
    }

    return true;
};

module.exports = { validAnagram };
