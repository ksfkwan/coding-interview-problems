/**
 * It returns the index of 'target' in a sorted array,
 * or the index where it would be inserted to keep the array sorted.
 *
 * It assumes 'nums' is sorted in ascending order, ideally with distinct values.
 *
 * With duplicates, it returns the first match it finds,
 * but not necessarily the leftmost occurrence.
 *
 * At the start of each loop, every value before 'start' is less than 'target'
 * and every value after 'end' is greater than 'target',
 * so the answer is between 'start' and 'end' plus one.
 * This is also true at the beginning because nothing is outside the range yet.
 *
 * The time complexity is O(log n) because each loop halves the search range.
 *
 * The space complexity is O(1) because it uses a fixed number of variables.
 *
 * @param {number[]} nums
 * @param {number} target
 * @returns {number}
 */
function searchInsert(nums, target) {
  let start = 0;
  let end = nums.length - 1;

  while (start <= end) {
    const middle = Math.floor((start + end) / 2);
    if (target > nums[middle]) {
      start = middle + 1;
    } else if (target < nums[middle]) {
      end = middle - 1;
    } else {
      return middle;
    }
  }

  return start;
}

// Test cases
console.log(searchInsert([1, 3, 5, 6], 5)); // 2
console.log(searchInsert([1, 3, 5, 6], 2)); // 1
console.log(searchInsert([1, 3, 5, 6], 7)); // 4
console.log(searchInsert([1, 3, 5, 6], 0)); // 0
console.log(searchInsert([], 3)); // 0
console.log(searchInsert([5, 5, 5, 5], 5)); // 1
