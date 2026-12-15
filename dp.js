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


