export type ClueCategory =
  | "Arrays & Pointers"
  | "Hashing & Lookup"
  | "Stacks, Queues & Heaps"
  | "Graphs & Traversals"
  | "Trees, Tries & Search"
  | "Backtracking & DP";

export interface ConstraintBranch {
  condition: string;
  pattern: string;
  complexity: string;
  isPrimary?: boolean;
}

export interface PatternClueItem {
  id: string;
  index: number;
  clue: string;
  primaryPattern: string;
  patterns: string[];
  category: ClueCategory;
  hasMultiPatternNuance: boolean;
  whyItWorks: string;
  constraintBranches: ConstraintBranch[];
  examples: string[];
  relatedWeekSlug?: string;
  relatedWeekLabel?: string;
}

export const PATTERN_CLUES: PatternClueItem[] = [
  {
    id: "clue-01",
    index: 1,
    clue: "Sorted array",
    primaryPattern: "Binary Search / Two Pointers",
    patterns: ["Binary Search", "Two Pointers"],
    category: "Arrays & Pointers",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Ordering introduces monotonicity: either half the search space can be eliminated immediately, or opposite-end pointers can discard suboptimal pairs in O(1) per step.",
    constraintBranches: [
      {
        condition: "Find a single target, insertion index, or search-on-answer threshold",
        pattern: "Binary Search",
        complexity: "O(log N) time · O(1) space",
        isPrimary: true,
      },
      {
        condition: "Find a pair/triplet matching a sum or remove in-place duplicates",
        pattern: "Two Pointers",
        complexity: "O(N) time · O(1) space",
        isPrimary: true,
      },
      {
        condition: "Query frequency of duplicates in sorted range",
        pattern: "Lower / Upper Bound Binary Search",
        complexity: "O(log N) time · O(1) space",
      },
    ],
    examples: ["Binary Search", "Two Sum II", "Search in Rotated Sorted Array", "3Sum"],
    relatedWeekSlug: "week-3-two-pointers-sliding-window",
    relatedWeekLabel: "Week 3 – Two Pointers",
  },
  {
    id: "clue-02",
    index: 2,
    clue: "Subarray / Substring",
    primaryPattern: "Sliding Window",
    patterns: ["Sliding Window"],
    category: "Arrays & Pointers",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Contiguous segments expand on the right and contract on the left so each index enters and leaves the active window at most once.",
    constraintBranches: [
      {
        condition: "Monotonic validity (positive numbers, distinct chars, at most K replacements)",
        pattern: "Sliding Window",
        complexity: "O(N) time · O(K) space",
        isPrimary: true,
      },
      {
        condition: "Array contains negative numbers and asks for exact sum = K",
        pattern: "Prefix Sum + Hash Map",
        complexity: "O(N) time · O(N) space",
      },
      {
        condition: "Maximize/minimize sum without fixed target (negative numbers allowed)",
        pattern: "Kadane's Algorithm / DP",
        complexity: "O(N) time · O(1) space",
      },
    ],
    examples: ["Longest Substring Without Repeating Characters", "Minimum Window Substring", "Maximum Average Subarray"],
    relatedWeekSlug: "week-3-two-pointers-sliding-window",
    relatedWeekLabel: "Week 3 – Sliding Window",
  },
  {
    id: "clue-03",
    index: 3,
    clue: "Count / Duplicates",
    primaryPattern: "Hash Map",
    patterns: ["Hash Map"],
    category: "Hashing & Lookup",
    hasMultiPatternNuance: true,
    whyItWorks:
      "A Hash Map stores exact occurrence counts or first/last seen indices for O(1) average lookup during a single pass.",
    constraintBranches: [
      {
        condition: "Need exact frequencies, majority count, anagram parity, or complement indices",
        pattern: "Hash Map",
        complexity: "O(N) time · O(N) space",
        isPrimary: true,
      },
      {
        condition: "Only need boolean existence / duplicate detection without counts",
        pattern: "Hash Set",
        complexity: "O(N) time · O(N) space",
      },
      {
        condition: "Values strictly bounded in [1..N] and O(1) extra space required",
        pattern: "In-Place Index Negation / Cyclic Sort",
        complexity: "O(N) time · O(1) space",
      },
    ],
    examples: ["Two Sum", "Group Anagrams", "Top K Frequent Elements", "Valid Anagram"],
    relatedWeekSlug: "week-2-hashing",
    relatedWeekLabel: "Week 2 – Hashing",
  },
  {
    id: "clue-04",
    index: 4,
    clue: "Top K / Kth Largest",
    primaryPattern: "Heap",
    patterns: ["Heap"],
    category: "Stacks, Queues & Heaps",
    hasMultiPatternNuance: true,
    whyItWorks:
      "A bounded Min-Heap of size K evicts anything smaller than the top K candidates, avoiding a full O(N log N) sort.",
    constraintBranches: [
      {
        condition: "General array or continuous data stream needing Top K / Kth Largest",
        pattern: "Min-Heap (Size K)",
        complexity: "O(N log K) time · O(K) space",
        isPrimary: true,
      },
      {
        condition: "One-time static array query asking for Kth Largest in average linear time",
        pattern: "Quickselect",
        complexity: "O(N) avg time · O(1) space",
      },
      {
        condition: "Frequencies bounded by N (e.g. Top K Frequent)",
        pattern: "Bucket Sort / Heap",
        complexity: "O(N) time · O(N) space",
      },
    ],
    examples: ["Kth Largest Element in an Array", "Top K Frequent Elements", "K Closest Points to Origin"],
  },
  {
    id: "clue-05",
    index: 5,
    clue: "All Combinations",
    primaryPattern: "Backtracking",
    patterns: ["Backtracking"],
    category: "Backtracking & DP",
    hasMultiPatternNuance: true,
    whyItWorks:
      "When every valid subset, permutation, or arrangement must be enumerated, DFS with choose -> explore -> unchoose prunes invalid branches early.",
    constraintBranches: [
      {
        condition: "Output requires generating/listing all valid subsets, combinations, or boards (N <= 20)",
        pattern: "Backtracking",
        complexity: "O(2^N) or O(N!) time",
        isPrimary: true,
      },
      {
        condition: "Only asks for the COUNT of combinations or minimum cost (large N)",
        pattern: "Dynamic Programming",
        complexity: "O(N · Target) time",
      },
    ],
    examples: ["Subsets", "Combination Sum", "Permutations", "N-Queens"],
    relatedWeekSlug: "week-6-recursion-trees",
    relatedWeekLabel: "Week 6 – Recursion & Trees",
  },
  {
    id: "clue-06",
    index: 6,
    clue: "Shortest Path / Levels",
    primaryPattern: "BFS",
    patterns: ["BFS"],
    category: "Graphs & Traversals",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Breadth-First Search explores nodes wave-by-wave at increasing hop distances, guaranteeing the first arrival on unweighted graphs is shortest.",
    constraintBranches: [
      {
        condition: "Unweighted graph, grid steps, or tree level-by-level traversal",
        pattern: "BFS (Queue)",
        complexity: "O(V + E) time · O(V) space",
        isPrimary: true,
      },
      {
        condition: "Graph has non-negative edge weights",
        pattern: "Dijkstra's Algorithm (Min-Heap)",
        complexity: "O(E log V) time",
      },
      {
        condition: "Edges have weight 0 or 1 only",
        pattern: "0-1 BFS (Deque)",
        complexity: "O(V + E) time",
      },
    ],
    examples: ["Binary Tree Level Order Traversal", "Word Ladder", "Rotting Oranges", "Shortest Path in Binary Matrix"],
    relatedWeekSlug: "week-7-graphs",
    relatedWeekLabel: "Week 7 – Graphs",
  },
  {
    id: "clue-07",
    index: 7,
    clue: "Brackets / Next Greater Element",
    primaryPattern: "Stack",
    patterns: ["Stack"],
    category: "Stacks, Queues & Heaps",
    hasMultiPatternNuance: true,
    whyItWorks:
      "LIFO ordering naturally matches the most recent unclosed bracket or unresolved monotonic boundary waiting for a larger/smaller element.",
    constraintBranches: [
      {
        condition: "Nested delimiter matching, RPN expressions, or nearest greater/smaller element",
        pattern: "Stack / Monotonic Stack",
        complexity: "O(N) time · O(N) space",
        isPrimary: true,
      },
      {
        condition: "Querying max/min inside a fixed-width moving window",
        pattern: "Monotonic Deque",
        complexity: "O(N) time · O(K) space",
      },
    ],
    examples: ["Valid Parentheses", "Daily Temperatures", "Largest Rectangle in Histogram", "Next Greater Element I"],
    relatedWeekSlug: "week-4-stack-queue",
    relatedWeekLabel: "Week 4 – Stack & Queue",
  },
  {
    id: "clue-08",
    index: 8,
    clue: "Subarray Sum = K / Range Sum",
    primaryPattern: "Prefix Sum",
    patterns: ["Prefix Sum"],
    category: "Arrays & Pointers",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Recording cumulative sums converts any contiguous subarray sum into a difference of two prefixes: sum(L..R) = P[R+1] - P[L].",
    constraintBranches: [
      {
        condition: "Static array range queries or counting subarrays summing to K (with negatives)",
        pattern: "Prefix Sum (+ Hash Map)",
        complexity: "O(N) build · O(1) query",
        isPrimary: true,
      },
      {
        condition: "Frequent point updates interleaved with range sum queries",
        pattern: "Fenwick Tree (BIT) / Segment Tree",
        complexity: "O(log N) update & query",
      },
      {
        condition: "All elements strictly positive and shortest/longest subarray requested",
        pattern: "Sliding Window",
        complexity: "O(N) time · O(1) space",
      },
    ],
    examples: ["Subarray Sum Equals K", "Range Sum Query 2D", "Contiguous Array"],
    relatedWeekSlug: "week-1-arrays-strings",
    relatedWeekLabel: "Week 1 – Arrays & Strings",
  },
  {
    id: "clue-09",
    index: 9,
    clue: "Linked List Cycle / Middle",
    primaryPattern: "Fast & Slow Pointers",
    patterns: ["Fast & Slow Pointers"],
    category: "Arrays & Pointers",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Advancing two pointers at 1x and 2x speeds reveals relative distance invariants—halving lists or forcing convergence inside any cycle in O(1) space.",
    constraintBranches: [
      {
        condition: "Find midpoint, detect cycle, locate cycle entry, or check palindrome list",
        pattern: "Fast & Slow Pointers (Floyd's)",
        complexity: "O(N) time · O(1) space",
        isPrimary: true,
      },
      {
        condition: "Need to remove/access Kth node from end with fixed offset",
        pattern: "Fixed-Gap Two Pointers + Dummy Node",
        complexity: "O(N) time · O(1) space",
      },
    ],
    examples: ["Linked List Cycle II", "Middle of the Linked List", "Reorder List", "Happy Number"],
    relatedWeekSlug: "week-5-linked-list",
    relatedWeekLabel: "Week 5 – Linked List",
  },
  {
    id: "clue-10",
    index: 10,
    clue: "Islands / Connected Regions",
    primaryPattern: "DFS / Flood Fill",
    patterns: ["DFS / Flood Fill"],
    category: "Graphs & Traversals",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Recursively visiting all reachable 4-directional or neighbor cells marks entire connected components cleanly in one traversal.",
    constraintBranches: [
      {
        condition: "Count islands, compute region area, or check static reachability",
        pattern: "DFS / Flood Fill",
        complexity: "O(R · C) time",
        isPrimary: true,
      },
      {
        condition: "Grid/graph adds edges dynamically over time and queries component counts",
        pattern: "Union-Find (Disjoint Set)",
        complexity: "O(α(N)) per op",
      },
      {
        condition: "Need minimum propagation steps from multiple regions simultaneously",
        pattern: "Multi-Source BFS",
        complexity: "O(R · C) time",
      },
    ],
    examples: ["Number of Islands", "Max Area of Island", "Surrounded Regions", "Pacific Atlantic Water Flow"],
    relatedWeekSlug: "week-7-graphs",
    relatedWeekLabel: "Week 7 – Graphs",
  },
  {
    id: "clue-11",
    index: 11,
    clue: "Prerequisites / Task Order",
    primaryPattern: "Topological Sort",
    patterns: ["Topological Sort"],
    category: "Graphs & Traversals",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Directed dependencies form a DAG where peeling 0-indegree nodes guarantees every prerequisite finishes before any dependent task.",
    constraintBranches: [
      {
        condition: "Build order, course prerequisites, or cycle detection in directed dependencies",
        pattern: "Topological Sort (Kahn's BFS / DFS)",
        complexity: "O(V + E) time · O(V + E) space",
        isPrimary: true,
      },
      {
        condition: "Dependencies also specify longest weighted critical path / parallel schedule cost",
        pattern: "Topological Sort + DAG DP",
        complexity: "O(V + E) time",
      },
    ],
    examples: ["Course Schedule", "Course Schedule II", "Alien Dictionary", "Parallel Courses"],
    relatedWeekSlug: "week-7-graphs",
    relatedWeekLabel: "Week 7 – Graphs",
  },
  {
    id: "clue-12",
    index: 12,
    clue: "Number of Ways / Minimum Cost",
    primaryPattern: "Dynamic Programming",
    patterns: ["Dynamic Programming"],
    category: "Backtracking & DP",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Optimization and counting problems with overlapping subproblems collapse exponential decision trees into polynomial table transitions.",
    constraintBranches: [
      {
        condition: "Overlapping subproblems asking for optimal min/max cost or total number of ways",
        pattern: "Dynamic Programming",
        complexity: "O(States · Transition)",
        isPrimary: true,
      },
      {
        condition: "Wait—unweighted graph asking for minimum hops/moves without transition choices",
        pattern: "BFS",
        complexity: "O(V + E) time",
      },
      {
        condition: "Locally optimal choice provably dominates all global futures (e.g. intervals)",
        pattern: "Greedy",
        complexity: "O(N log N) time",
      },
    ],
    examples: ["Climbing Stairs", "Coin Change", "Edit Distance", "House Robber", "Unique Paths"],
    relatedWeekSlug: "final-dynamic-programming",
    relatedWeekLabel: "Final Destination – DP",
  },
  {
    id: "clue-13",
    index: 13,
    clue: "Starts With / Autocomplete",
    primaryPattern: "Trie",
    patterns: ["Trie"],
    category: "Trees, Tries & Search",
    hasMultiPatternNuance: true,
    whyItWorks:
      "A character-by-character Prefix Tree shares common word prefixes, bounding lookup strictly by word length L independent of dictionary size N.",
    constraintBranches: [
      {
        condition: "Prefix matching, autocomplete suggestions, or wildcard dictionary search",
        pattern: "Trie (Prefix Tree)",
        complexity: "O(L) per query",
        isPrimary: true,
      },
      {
        condition: "Grid of characters searching for many dictionary words simultaneously",
        pattern: "Trie + Backtracking DFS",
        complexity: "O(M · N · 4^L)",
      },
      {
        condition: "Only exact full-word equality queries (no prefix queries)",
        pattern: "Hash Set",
        complexity: "O(L) average",
      },
    ],
    examples: ["Implement Trie (Prefix Tree)", "Search Suggestions System", "Word Search II"],
  },
  {
    id: "clue-14",
    index: 14,
    clue: "Undo / Redo",
    primaryPattern: "Two Stacks",
    patterns: ["Two Stacks"],
    category: "Stacks, Queues & Heaps",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Recent actions pop off the Undo stack onto the Redo stack in reverse chronological order, reversing cleanly on every Undo/Redo step.",
    constraintBranches: [
      {
        condition: "Sequential history navigation (Undo pushes to Redo, new edit clears Redo)",
        pattern: "Two Stacks",
        complexity: "O(1) per op",
        isPrimary: true,
      },
      {
        condition: "Arbitrary jump across browser tabs or timeline cursors with O(1) clamp",
        pattern: "Dynamic Array + Pointer / Doubly Linked List",
        complexity: "O(1) per op",
      },
    ],
    examples: ["Design Browser History", "Design Text Editor", "Build an Undo/Redo Command Log"],
    relatedWeekSlug: "week-4-stack-queue",
    relatedWeekLabel: "Week 4 – Stack & Queue",
  },
  {
    id: "clue-15",
    index: 15,
    clue: "First Come, First Served",
    primaryPattern: "Queue",
    patterns: ["Queue"],
    category: "Stacks, Queues & Heaps",
    hasMultiPatternNuance: true,
    whyItWorks:
      "FIFO (First-In, First-Out) preserves strict arrival ordering for task scheduling, buffering, and rate-limited hit windows.",
    constraintBranches: [
      {
        condition: "Strict chronological ordering, recent counter window, or FIFO task buffer",
        pattern: "Queue / Circular Ring Buffer",
        complexity: "O(1) enqueue & dequeue",
        isPrimary: true,
      },
      {
        condition: "Tasks carry different priorities or deadlines breaking strict arrival order",
        pattern: "Priority Queue (Heap)",
        complexity: "O(log N) per op",
      },
    ],
    examples: ["Number of Recent Calls", "Design Circular Queue", "Moving Average from Data Stream"],
    relatedWeekSlug: "week-4-stack-queue",
    relatedWeekLabel: "Week 4 – Stack & Queue",
  },
  {
    id: "clue-16",
    index: 16,
    clue: "Unique Values / Duplicates",
    primaryPattern: "Hash Set",
    patterns: ["Hash Set"],
    category: "Hashing & Lookup",
    hasMultiPatternNuance: true,
    whyItWorks:
      "A Hash Set maintains distinct keys in O(1) expected time, making membership tests and deduplication instantaneous.",
    constraintBranches: [
      {
        condition: "Check membership, deduplicate stream, or detect consecutive sequence starts",
        pattern: "Hash Set",
        complexity: "O(N) time · O(N) space",
        isPrimary: true,
      },
      {
        condition: "Also need exact duplicate frequency or index tracking",
        pattern: "Hash Map",
        complexity: "O(N) time · O(N) space",
      },
      {
        condition: "Input is already sorted and mutation in-place is required",
        pattern: "Read / Write Two Pointers",
        complexity: "O(N) time · O(1) space",
      },
    ],
    examples: ["Contains Duplicate", "Longest Consecutive Sequence", "Intersection of Two Arrays"],
    relatedWeekSlug: "week-2-hashing",
    relatedWeekLabel: "Week 2 – Hashing",
  },
  {
    id: "clue-17",
    index: 17,
    clue: "Repeated Min / Max Extraction",
    primaryPattern: "Heap",
    patterns: ["Heap"],
    category: "Stacks, Queues & Heaps",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Repeatedly popping the current minimum or maximum while inserting newly derived elements takes O(log N) per step via a Binary Heap.",
    constraintBranches: [
      {
        condition: "Repeatedly extract extreme element and push modified state (stones, ropes, K-lists)",
        pattern: "Min-Heap / Max-Heap",
        complexity: "O(N log N) time",
        isPrimary: true,
      },
      {
        condition: "Need BOTH current minimum and current maximum OR median simultaneously",
        pattern: "Two Heaps (Min + Max) / Balanced BST",
        complexity: "O(log N) insert · O(1) peek",
      },
    ],
    examples: ["Last Stone Weight", "Merge K Sorted Lists", "Task Scheduler", "Find Median from Data Stream"],
  },
  {
    id: "clue-18",
    index: 18,
    clue: "Prefix Search",
    primaryPattern: "Trie",
    patterns: ["Trie"],
    category: "Trees, Tries & Search",
    hasMultiPatternNuance: true,
    whyItWorks:
      "A Trie indexes strings by prefix edge transitions, enabling O(L) prefix validation, longest common prefix extraction, and bitwise XOR tries.",
    constraintBranches: [
      {
        condition: "Dynamic dictionary inserts + prefix existence / shortest root word replacement",
        pattern: "Trie",
        complexity: "O(L) per query",
        isPrimary: true,
      },
      {
        condition: "Maximum XOR of two numbers (32-bit binary prefixes)",
        pattern: "Bitwise Trie",
        complexity: "O(32 · N) time",
      },
      {
        condition: "Static sorted dictionary queried infrequently",
        pattern: "Sorted Array + Binary Search",
        complexity: "O(L log N) query",
      },
    ],
    examples: ["Replace Words", "Design Add and Search Words Data Structure", "Maximum XOR of Two Numbers"],
  },
  {
    id: "clue-19",
    index: 19,
    clue: "Relationships / Networks",
    primaryPattern: "Graphs",
    patterns: ["Graphs"],
    category: "Graphs & Traversals",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Arbitrary pairwise connections, conversions, social networks, and routing dependencies naturally map to vertices V and edges E.",
    constraintBranches: [
      {
        condition: "Explore connected friendships, evaluate equation ratios, or check bipartition",
        pattern: "Graphs (DFS / BFS Adjacency List)",
        complexity: "O(V + E) time",
        isPrimary: true,
      },
      {
        condition: "Check or merge dynamic equivalence groups over edge stream",
        pattern: "Union-Find (DSU)",
        complexity: "O(E · α(V)) time",
      },
      {
        condition: "Minimize connection cost spanning all vertices",
        pattern: "Minimum Spanning Tree (Kruskal / Prim)",
        complexity: "O(E log E) time",
      },
    ],
    examples: ["Clone Graph", "Find if Path Exists in Graph", "Evaluate Division", "Accounts Merge"],
    relatedWeekSlug: "week-7-graphs",
    relatedWeekLabel: "Week 7 – Graphs",
  },
  {
    id: "clue-20",
    index: 20,
    clue: "Sorted Data / Range Search",
    primaryPattern: "Balanced BST",
    patterns: ["Balanced BST"],
    category: "Trees, Tries & Search",
    hasMultiPatternNuance: true,
    whyItWorks:
      "Self-balancing Binary Search Trees (AVL / Red-Black / TreeSet) preserve sorted order across live inserts/deletes while enabling O(log N) floor, ceiling, and range queries.",
    constraintBranches: [
      {
        condition: "Dynamic stream requiring inserts, deletes, lower_bound/ceiling, and range scans [L..R]",
        pattern: "Balanced BST (TreeSet / TreeMap)",
        complexity: "O(log N) update · O(log N + K) range",
        isPrimary: true,
      },
      {
        condition: "Data is static (no online insertions or deletions)",
        pattern: "Sorted Array + Binary Search",
        complexity: "O(log N) query · O(1) extra space",
      },
      {
        condition: "Range queries ask for aggregates (sum/min/max) over index intervals",
        pattern: "Segment Tree",
        complexity: "O(log N) query",
      },
    ],
    examples: ["My Calendar I / II", "Range Sum of BST", "Contains Duplicate III", "Kth Smallest Element in a BST"],
    relatedWeekSlug: "week-6-recursion-trees",
    relatedWeekLabel: "Week 6 – Recursion & Trees",
  },
];

export const CLUE_CATEGORIES: ClueCategory[] = [
  "Arrays & Pointers",
  "Hashing & Lookup",
  "Stacks, Queues & Heaps",
  "Graphs & Traversals",
  "Trees, Tries & Search",
  "Backtracking & DP",
];
