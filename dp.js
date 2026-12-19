// Write climbStairs(n), which returns how many distinct ways there are to climb n steps taking 1 or 2 at a time. 
// Use recursion with a cache. It must handle n = 45 instantly.
function climbStairs(n, memo = new Map()) {
    if(n <= 2) return n;
    if(memo.has(n)) return memo.get(n);
    const result = climbStairs(n-1, memo) + climbStairs(n-2, memo)
    memo.set(n, result);
    return result;
}

//console.log(climbStairs(10));

// Write rob(nums). Each nums[i] is the money in house i along a street. 
// You can't rob two adjacent houses. Return the maximum you can rob. Write it bottom-up with a loop, no recursion.

function rob(nums) {
   let n = nums.length;
   const dp = new Array(n + 1).fill(0);
   dp[1] = nums[0];
   for(let i = 2; i <= n; i++) {
    dp[i] = Math.max(dp[i - 1], dp[i -2] + nums[i - 1]);
   }
   return dp[n];
}

//console.log(rob([2,7,9,3,1]));

// Write coinChange(coins, amount), which returns the fewest coins needed to make amount (you have unlimited coins of each value), 
// or -1 if it's impossible. Bottom-up, no recursion.
function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for(let i = 1; i <= amount; i++) {
       for(const coin of coins) {
           if(i - coin >= 0) { 
             dp[i] = Math.min(dp[i], dp[i - coin] + 1);
           }
       }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}

//console.log(coinChange([1,3,4], 6));

// Write longestCommonSubsequence(a, b), which returns the length of the longest subsequence present in both strings. 
// A subsequence keeps the order but may skip characters ("ace" is a subsequence of "abcde"). Build a 2D table, no recursion.

function longestCommonSubsequence(a, b) {
    let m = a.length;
    let n = b.length;
    const dp = Array.from( { length : m + 1 }, () => new Array(n + 1).fill(0) );
    for(let i = 1; i <= m; i++) {
      for(let j = 1; j <= n; j++) {
        if(a[i - 1] === b[j - 1]){
            dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
        }
      }
    }
    return dp[m][n];
}

//console.log(longestCommonSubsequence("abcde", "ace"));

// Write canPartition(nums), which returns true if the array can be split into two subsets with equal sums. 
// Hint: that's the same as asking "can some subset add up to exactly total / 2?" Bottom-up, no recursion. 

function canPartition(nums) {
    const total = nums.reduce((sum, num) => sum + num, 0);
    if(total % 2 !== 0) return false;
    let target = total/2;
    const dp = new Array(target + 1).fill(false);
    dp[0] = true;
    for(let num of nums) {
      for(let i = target; i >= num; i--) {
        dp[i] = dp[i] || dp[i - num];
      }
      if(dp[target]) return true;
    }
    return dp[target];
}

//console.log(canPartition([1,5,11,5]));