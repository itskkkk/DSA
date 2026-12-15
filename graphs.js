// Write buildGraph(n, edges), which turns an edge list into an adjacency list for an undirected graph with nodes 0..n-1. 
// Return an array of length n where graph[i] holds the neighbors of i (any order). Nodes with no edges get an empty array
function buildGraph(n, edges) {
    const graph = Array.from({ length : n }, () => []);
    for(const [a, b] of edges) {
        graph[a].push(b);
        graph[b].push(a);
    }
    return graph;
}

//buildGraph(4, [[0,1],[0,2],[1,2],[2,3]])  → [[1,2], [0,2], [0,1,3], [2]]
// Write hasPath(graph, source, destination), which returns true if you can get from source to destination by following edges. 
// The graph may contain cycles and may be disconnected. A node always has a path to itself.
function hasPath(graph, source, destination, visited = new Set()) {
    if(source === destination) return true;
    visited.add(source);
    for(const next of graph[source]) {
        if(!visited.has(next)){
           if(hasPath(graph, next, destination, visited)) return true;
        }
    }
    return false;
}

//graph: 0-1, 1-2, 2-0 (a triangle)       hasPath(0, 2) → true
// Write shortestPath(graph, start, end), which returns the minimum number of edges on a path from start to end, or -1 if there's no path. 
// (start === end gives 0.) Every edge counts as 1.
function shortestPath(graph, start, end) {
    const dist = new Map([[start, 0]]);
    const queue = [start];
    while(queue.length) {
        const node = queue.shift();
        for(const next of graph[node]) {
            if(!dist.has(next)){
                dist.set(next, dist.get(node) + 1);
                queue.push(next);
            }
            if(next === end) return dist.get(next);
        }
    }
    return -1;
}

// graph: 0-1, 1-2, 2-3, 3-4, 0-5, 5-4
// shortestPath(0, 4) → 2     (0 → 5 → 4, not the long way round)

// Write numIslands(grid). The grid is an array of arrays of "1" (land) and "0" (water). 
// An island is a group of land cells connected horizontally or vertically (not diagonally). Return the number of islands. 
// You're allowed to modify the grid.
function numIslands(grid) {
    if(grid.length === 0) return 0;
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;

    const directions = [
        [1,0], [-1,0], [0,1], [0,-1]
    ]
    function dfs(r, c) {
        if(
           r < 0     ||  
           r >= rows ||
           c < 0     ||
           c >= cols ||
           grid[r][c] === "0"
        ) {
           return;
        }
        grid[r][c] = "0";
        for(const [dr, dc] of directions) {
            dfs(r + dr, c + dc);
        }
    }
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            if(grid[r][c] === "1") {
                count++;
                dfs(r, c);
            }
        }
    }
    return count;
}

// console.log(numIslands([["1","1","0","0","0"],
//                         ["1","1","0","0","0"],
//                         ["0","0","1","0","0"],
//                         ["0","0","0","1","1"]]));

// You must take courses 0..n-1. 
// The graph is directed: graph[i] lists the courses that can only be taken after course i (an edge i → j means "do i before j"). 
// Write canFinish(graph), 
// which returns true if it's possible to finish all courses. That's exactly the question "does this directed graph have no cycle?".
 function canFinish(graph) {
    const n = graph.length
    let state = new Array(n).fill(0);
    function dfs(node) {
        if(state[node] === 1) return false;
        if(state[node] === 2) return true;
        state[node] = 1;
        for(const next of graph[node] || []) {
            if(!dfs(next)) return false;
        }
        state[node] = 2;
        return true;
    }
    for(let node = 0; node < n; node++) {
        if(state[node] === 0) {
            if(!dfs(node)) return false;
        }
    }
    return true;
 }

//[[1,2],[3],[3],[]]    → true     (diamond: 3 is reached twice, no cycle)

// A grid has 0 (empty), 1 (fresh orange) and 2 (rotten orange) cells (numbers this time). 
// Every minute, each fresh orange next to a rotten one (up, down, left, right) becomes rotten. 
// Write orangesRotting(grid), which returns the minimum minutes until no fresh orange remains, or -1 if some can never rot. 
// If there were no fresh oranges to begin with, it's 0.
function orangesRotting(grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let queue = [];
    let minutes = 0;
    let fresh = 0;
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            if(grid[r][c] === 2) { 
                queue.push([r, c]); 
            }
            if(grid[r][c] === 1) {
                fresh++;
            }
        }
    }
    if(fresh === 0) return 0;
    const directions = [ 
        [1, 0], 
        [-1,0], 
        [0, 1],
        [0,-1] 
    ];
    let head = 0;
    while(queue.length > head && fresh > 0) {
        let size = queue.length - head;
        for(let i = 0; i < size; i++ ){
            let [r, c] = queue[head++];
            for (let [dr, dc] of directions) {
                let nr = r + dr;
                let nc = c + dc;
                if( 
                    nr >= 0 && 
                    nr < rows && 
                    nc >= 0 && 
                    nc < cols && 
                    grid[nr][nc] === 1
                ) {
                    grid[nr][nc] = 2;
                    fresh--;
                    queue.push([nr, nc]);
                }
            }
        }
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
}

//console.log(orangesRotting([[2,1,1],[1,1,0],[0,1,1]]));