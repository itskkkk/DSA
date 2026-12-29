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
