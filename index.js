// 2-masala
// function rotateArray(arr, k) {
//   let cut = arr.splice(0, k);
//   return arr.concat(cut);
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2)); 

// 3-masala
// function twoSum(arr, target) {
//   let map = new Map();
//   for (let i = 0; i < arr.length; i++) {
//     let diff = target - arr[i];
//     if (map.has(diff)) {
//       return [map.get(diff), i];
//     }
//     map.set(arr[i], i);
//   }
// }

// console.log(twoSum([2, 7, 11, 15], 9)); 

// 4-masala
//  function hasPairWithSum(arr, n) {
//   let set = new Set();
//   for (let num of arr) {
//     if (set.has(n - num)) return true;
//     set.add(num);
//   }
//   return false;
// }

// console.log(hasPairWithSum([2, 4, 1], 7)); 
// console.log(hasPairWithSum([2, 4, 2], 7)); 

// 5-masala
// function arrayDifference(arr1, arr2) {
//   let set1 = new Set(arr1);
//   let set2 = new Set(arr2);

//   let diff = [];

//   for (let val of arr1) if (!set2.has(val)) diff.push(val);
//   for (let val of arr2) if (!set1.has(val)) diff.push(val);

//   return diff;
// }

// console.log(arrayDifference([2, 4, 1], [2, 3, 8])); 

// 6-masala
// function mostFrequentElement(arr) {
//     let counts = {};
//     let maxCount = 0;
//     let result = null;

//     for (let num of arr) {
//         counts[num] = (counts[num] || 0) + 1;

//         if (counts[num] > maxCount) {
//             maxCount = counts[num];
//             result = num;
//         }
//     }

//     return result;
// }

// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1])); 

// 7-masala
// function incrementDigits(str) {
//     let result = "";

//     for (let char of str) {
//         if (char >= '0' && char <= '9') {
//             result += (+char + 1) % 10;
//         } else {
//             result += char;
//         }
//     }

//     return result;
// }

// console.log(incrementDigits("abc123"));

// 8-masala
// function longestIncreasingSubarray(arr) {
//     let maxLen = 1;
//     let currentLen = 1;

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > arr[i - 1]) {
//             currentLen++;
//             if (currentLen > maxLen) {
//                 maxLen = currentLen;
//             }
//         } else {
//             currentLen = 1;
//         }
//     }

//     return maxLen;
// }

// console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6])); 

// 9-masala
// function countOccurrences(arr) {
//     let counts = {};

//     for (let num of arr) {
//         counts[num] = (counts[num] || 0) + 1;
//     }

//     return counts;
// }

// console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));

// 10-masala
// function matrixSum(matrix) {
//     let sum = 0;

//     for (let row of matrix) {
//         for (let num of row) {
//             sum += num;
//         }
//     }

//     return sum;
// }

// console.log(matrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
