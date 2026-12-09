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
        const seenNodeSet = new Set<ListNode>();
        let currentNode = head;

        while (currentNode) {
            if (seenNodeSet.has(currentNode)) return true;

            seenNodeSet.add(currentNode);
            currentNode = currentNode.next;
        }
        return false;
    }
}
