// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head: Node | null): Node {
        if (head === null) return null;

        let currentNode: Node | null = head;
        const oldToCopyMap = new Map<Node, Node>();

        while (currentNode !== null) {
            const copyNode = new Node(currentNode.val);
            oldToCopyMap.set(currentNode, copyNode);

            currentNode = currentNode.next;
        }

        currentNode = head;

        while (currentNode !== null) {
            const copyNode = oldToCopyMap.get(currentNode);

            if (copyNode) {
                copyNode.next = currentNode.next
                    ? (oldToCopyMap.get(currentNode.next) ?? null)
                    : null;
                copyNode.random = currentNode.random
                    ? (oldToCopyMap.get(currentNode.random) ?? null)
                    : null;
            }
            currentNode = currentNode.next;
        }

        return oldToCopyMap.get(head) ?? null;
    }
}
