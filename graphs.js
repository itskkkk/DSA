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