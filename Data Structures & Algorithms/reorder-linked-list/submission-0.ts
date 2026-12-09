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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        if (head === null) return;

        // find the mid
        let slow: ListNode | null = head,
            fast: ListNode | null = head;

        while (slow?.next !== null && fast !== null && fast.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        if (slow === fast) return;

        // reverse the second half
        let second: ListNode | null = slow.next;
        slow.next = null;
        let prev: ListNode | null = null;

        while (second !== null) {
            const tempNode = second.next;
            second.next = prev;
            prev = second;
            second = tempNode;
        }

        // merge list
        let first: ListNode | null = head;
        second = prev;

        while (first !== null && second !== null) {
            const temp1: ListNode | null = first.next;
            const temp2: ListNode | null = second.next;

            first.next = second;
            second.next = temp1;
            first = temp1;
            second = temp2;
        }
    }
}
