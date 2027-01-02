// You solved subsets with plain recursion before. Now write it with the choose / explore / un-choose template: one shared path array, 
// push before the recursive call, pop after, and a start index so you only look forward. 
// Return all subsets of an array of unique numbers (any order).
function subsets(nums) {
   const result = [];
   const path = [];
   function Backtrack(start) {
     result.push([...path]);
     for(let i = start; i < nums.length; i++) {
        path.push(nums[i]);
        Backtrack(i + 1);
        path.pop();
     }
   }
   Backtrack(0);
   return result;
}

//console.log(subsets([1,2,3]));

//Write permutations(nums), which returns every ordering of an array of distinct numbers.
function permutations(nums) {
   const result = [], path = [];
   const used = new Array(nums.length).fill(false);
   function Backtrack() {
     if(path.length === nums.length) {
        result.push([...path]);
        return;
     }
     for(let i = 0; i < nums.length; i++) {
        if(used[i]) continue;
        used[i] = true;
        path.push(nums[i]);
        Backtrack();
        used[i] = false;
        path.pop();
     }
   }
   Backtrack();
   return result;
}
//console.log(permutations([1,2,3]));

// Write combinationSum(candidates, target), which returns all unique combinations of the candidates that add up to target.
// The same number may be used any number of times. 
// Combinations are unordered, so [2,3] and [3,2] count as one. All candidates are distinct positive integers.

function combinationSum(candidates, target) {
    const result = [], path = [];
    function Backtrack(start, remaining) {
        if(remaining === 0) {
            result.push([...path]);
            return;
        }
        for(let i = start; i < candidates.length; i++) {
            if(candidates[i] > remaining) continue;
            path.push(candidates[i]);
            Backtrack(i, remaining - candidates[i]);
            path.pop();
        }
    }
    Backtrack(0, target);
    return result
}
 
//console.log(combinationSum([2,3,5], 8));

//Write generateParenthesis(n), which returns every valid string of n pairs of round brackets.

// function generateParenthesis(n) {
//     const result = [];
//     function backtrack(current, open, close) {
//         if(current.length === 2 * n) {
//             result.push(current);
//             return;
//         }
//         if(open < n) backtrack(current + "(", open + 1, close);
//         if(close < open) backtrack(current + ")", open, close + 1);
//     }
//     backtrack("", 0, 0)
//     return result;
// }

function generateParenthesis(n) {
    const result = [], path = [];
    function backtrack(open, close){
        if(path.length === 2 * n) {
            result.push(path.join(''));
            return;
        }
        if(open < n) {
            path.push('(');
            backtrack(open + 1, close);
            path.pop();
        }
        if(close < open) {
            path.push(')');
            backtrack(open, close + 1);
            path.pop();
        }
    };
    backtrack(0, 0);
    return result;
}

//console.log(generateParenthesis(3));

// Write totalNQueens(n), which returns the number of ways to place n queens on an n×n chessboard 
// so that no two queens attack each other (no shared row, column or diagonal).

function totalNQueens(n) {
    let count = 0;
    const cols = new Set();
    const diag1 = new Set();
    const diag2 = new Set();
    function backtrack(row) {
        if(row === n) {
            count++;
            return;
        } 
        for(let col = 0; col < n; col++) {
            let d1 = row + col;
            let d2 = row - col;
            if(cols.has(col) || diag1.has(d1) || diag2.has(d2)) continue;
            cols.add(col);
            diag1.add(d1);
            diag2.add(d2);
            backtrack(row + 1);
            cols.delete(col);
            diag1.delete(d1);
            diag2.delete(d2);
        }
    }
    backtrack(0);
    return count;
}

//console.log(totalNQueens(4)); 