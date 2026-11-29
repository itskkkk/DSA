// Write maxDepth(root), which returns the number of nodes along the longest path from the root down to a leaf. 
// An empty tree has depth 0.
function maxDepth(root) {
    if(root === null) return 0;
    const leftside = maxDepth(root.left);
    const rightside = maxDepth(root.right);
    return 1 + Math.max(leftside, rightside);
}
// maxDepth([3,9,20,null,null,15,7])  → 3
// Write levelOrder(root), which returns the values grouped by level, top to bottom, left to right, as an array of arrays. 
// An empty tree gives []
function levelOrder(root) {
    if(root === null) return [];
    const result = [];
    const queue = [root];
    while(queue.length > 0) {
        const levelSize = queue.length;
        const level = [];
        for(let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            level.push(node.val);
            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);
        }
        result.push(level);
    }
    return result;
}

// levelOrder([1,2,3,4,5,6,7])   → [[1],[2,3],[4,5,6,7]]
