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
     * @return {boolean}
     */
    hasCycle(head: ListNode | null): boolean {
        let fastP = head,
            slowP = head;

        while (fastP !== null && fastP.next !== null) {
            fastP = fastP.next.next;
            slowP = slowP?.next ?? null;

            if (fastP === slowP) return true;
        }

        return false;
    }
}
