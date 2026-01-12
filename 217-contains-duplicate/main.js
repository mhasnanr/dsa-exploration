// Input: array nums
// Output: boolean indicating if any value appears at least twice in the array

// 1. brute force
// -> dicek satu satu dari index 0 -> O(n^2)
// kenapa kek gitu karena kita membandingkan tiap elemen dengan elemen yg lain di dalem array

// 2. sorting dulu
// jadi sebelum dilakukan iterasi, disort dulu elemennya, maka proses pencarian bisa lebih cepat
// hasilnya dia bakal O(n log n)

// const containsDuplicate = (...nums) => {
//   const sortedNums = [...nums];
//   sortedNums.sort();

//   console.log(sortedNums);
//   let currentNum;
//   let flag = false;
//   for (let num of sortedNums) {
//     if (currentNum == undefined) {
//       currentNum = num;
//     } else if (num == currentNum) {
//       flag = true;
//     } else {
//       currentNum = num;
//     }
//   }
//   return flag;
// }

// 3. bikin hash set
const containsDuplicate = (...nums) => {
    const numSet = new Set();

    let flag = false;
    for (let num of nums) {
        if (numSet.has(num)) {
            flag = true;
        } else {
            numSet.add(num);
        }
    }

    return flag;
};

console.log(containsDuplicate(1, 2, 3, 1));

module.exports = { containsDuplicate };
