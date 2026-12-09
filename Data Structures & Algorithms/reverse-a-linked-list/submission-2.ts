

class Solution {
  /**
   * @param {ListNode} head
   * @return {ListNode}
   */
  reverseList(head: ListNode | null): ListNode | null {
    let prevNode: ListNode | null = null;
    let currentNode = head;

    while (currentNode !== null) {
      const tempNode = currentNode.next;
      currentNode.next = prevNode;
      prevNode = currentNode;
      currentNode = tempNode;
    }
    return prevNode;
  }
}
