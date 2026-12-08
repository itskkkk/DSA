// Write buildGraph(n, edges), which turns an edge list into an adjacency list for an undirected graph with nodes 0..n-1. 
// Return an array of length n where graph[i] holds the neighbors of i (any order). Nodes with no edges get an empty array
function buildGraph(n, edges) {
    const graph = Array.from({ length : n }, () => []);
    for(const [a, b] of edges) {
        graph(a).push(b);
        graph(b).push(a);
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
