/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
        const dummyNode = new ListNode(0, head);
        let left: ListNode | null = dummyNode,
            right: ListNode | null = head;

        // Move right to n steps ahead
        for (let i = 0; i < n && right !== null; i++) {
            right = right.next;
        }

        // Move left and right until right reaches end
        while (left !== null && right !== null) {
            left = left.next;
            right = right.next;
        }

        // remove the target node
        if (left !== null && left.next !== null) {
            left.next = left.next.next;
        }

        return dummyNode.next;
    }
}
