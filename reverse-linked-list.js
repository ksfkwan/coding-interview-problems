class ListNode {
  constructor(value = 0, next = null) {
    this.value = value;
    this.next = next;
  }
}

/**
 * Only null is strictly equal to null.
 * Unlike ordinary variables, this is assigned automatically depending on how the function is called.
 * So it should neither be declared nor reassigned, as either attempt results in a syntax error, though its properties can be modified.
 * NaN is the only primitive that is not strictly equal to itself (as Infinity === Infinity). This is because NaN is not a number (and indeterminate), and therefore cannot be compared to any other value, including itself.
 * Whether primitives are shared or copied in memory should not matter since they are immutable and (cannot be modified).
 * Notice that head is never reassigned, and it does not necessarily point to the returned value of the function, though it does when the input is a single node.
 * Listing a parameter in its function signature is its declaration when the function is called.
 * With let and const, you cannot declare the same variable twice in the same scope. However, they do allow shadowing.
 * As linked lists are objects, previous = current takes the reference to the object, rather than creating a new one.
 * Each iteration gets a fresh next which is never reassigned.
 * Both JavaScript and Python conventionally use PascalCase for class names.
 * Use let or const when declaring a new variable, but properties do not require these.
 * Classes do not take parameters directly (as constructors do), while inheritance is supported through extends.
 * An object becoming unreachable makes it eligible for garbage collection, but it does not mean its memory had already been reclaimed.
 * The auxiliary space complexity is O(1) because it does not create new nodes.
 * The time complexity is O(n) because each node is visited once.
 */

class Solution {
  /** 
   * The function reverses a singly linked list in place, or returns null if the input is empty. (Previous is updated before current.)
   * Because the reversal is done in place, a reference to the tail of the input becomes the head of the output, and vice versa.
   *
   * @param {ListNode|null} head
   * @return {ListNode|null}
   */
  reverseList(head) {
    let previous = null;
    let current = head;
    while (current !== null) {
      const next = current.next;
      current.next = previous;

      // Set up previous and current for the next iteration.
      previous = current;
      current = next;
    }
    return previous;
  }
}

/**
 * The function converts a null-terminated linked list to an array.
 * It returns an empty array if the input is null.
 *
 * The auxiliary space complexity is O(n) because the output array stores one element per node.
 * The time complexity is O(n) because each node is visited once.
 *
 * @param {ListNode|null} head - The head of the input linked list, or null if it is empty.
 * @returns {any[]}
 */
function toArray(head) {
  const result = [];
  let current = head;
  while (current !== null) {
    result.push(current.value);
    current = current.next;
  }
  return result;
}

const solution = new Solution();
{
  const head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
  const reversedHead = solution.reverseList(head);
  console.log(toArray(reversedHead)); // [5, 4, 3, 2, 1]
}
