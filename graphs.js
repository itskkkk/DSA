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