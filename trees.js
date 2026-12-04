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
// Write insertIntoBST(root, val), which inserts a new value into a BST and returns the root. 
// Add it as a new leaf in the spot the BST rule requires. All values are unique. The provided TreeNode is available: new TreeNode(val).
class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    } 
}
function insertIntoBST(root, val) {
    if(root === null) return new TreeNode(val);
    if(root.val > val) { 
      root.left = insertIntoBST(root.left, val)
    } else { 
        root.right = insertIntoBST(root.right, val)
    }
    return root;
}

//insertIntoBST([4,2,7,1,3], 5)  → [4,2,7,1,3,5]

// Write isValidBST(root), which returns true if the tree is a valid BST. 
// Duplicates are not allowed (strictly less on the left, strictly greater on the right). An empty tree is valid.
function isValidBST(root) {
    function validate(root, min, max) {
        if(root === null) return true;
        if(root.val <= min || root.val >= max) return false;
        return validate(root.left, min, root.val) && 
               validate(root.right, root.val, max);
    }
    return validate(root, -Infinity, Infinity)
}

//isValidBST([5,4,6,null,null,3,7]) → false
// Write diameterOfBinaryTree(root), which returns the length of the longest path between any two nodes, 
// measured in edges. The path may or may not pass through the root.
function diameterOfBinaryTree(root) {
    let diameter = 0;
    function height(node) {
       if(node === null) return 0;
       const leftHeight = height(node.left);
       const rightHeight = height(node.right);
       diameter = Math.max(diameter, leftHeight + rightHeight);
       return 1 + Math.max(leftHeight, rightHeight);
    }
    height(root);
    return diameter;
}
//diameterOfBinaryTree([1,2,null,3,4,5,null,null,6]) → 4