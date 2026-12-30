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