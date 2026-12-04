#include "questions.h"

Question questionBank[] = {

    // ===== QUEUES & STACKS =====
    {
        "Which data structure follows the FIFO (First-In, First-Out) principle?",
        {"Stack", "Queue", "Tree", "Graph"},
        1
    },
    {
        "Which data structure follows the LIFO (Last-In, First-Out) principle?",
        {"Queue", "Array", "Stack", "Linked List"},
        2
    },
    {
        "In a circular queue of size N, what is the condition for the queue being full?",
        {"rear == front", "(rear + 1) % N == front", "rear == N - 1", "front == 0"},
        1
    },
    {
        "What is the time complexity of Enqueue and Dequeue in an optimal queue implementation?",
        {"O(1)", "O(log n)", "O(n)", "O(n^2)"},
        0
    },
    {
        "Which data structure is primarily used to evaluate Postfix expressions?",
        {"Queue", "Stack", "Binary Tree", "Hash Table"},
        1
    },
    {
        "Which graph traversal algorithm naturally uses a Queue data structure?",
        {"Depth First Search (DFS)", "Breadth First Search (BFS)", "Kruskal's Algorithm", "Floyd-Warshall"},
        1
    },
    {
        "What condition occurs when attempting to remove an element from an empty queue?",
        {"Overflow", "Underflow", "Segmentation Fault", "Memory Leak"},
        1
    },
    {
        "What is a Deque (Double-Ended Queue)?",
        {"Queue with double memory", "Queue where insertion and deletion occur at both ends", "Queue implemented using two stacks", "Circular queue"},
        1
    },
    {
        "Which data structure is most suitable for implementing Undo/Redo operations in an editor?",
        {"Queue", "Stack", "Binary Search Tree", "Heap"},
        1
    },
    {
        "What data structure is used by the system to manage function calls and recursion?",
        {"Call Stack", "Job Queue", "Priority Queue", "Heap"},
        0
    },
    {
        "How can a Priority Queue be most efficiently implemented?",
        {"Unsorted Array", "Sorted Linked List", "Binary Heap", "Stack"},
        2
    },

    // ===== LINKED LISTS =====
    {
        "Which data structure uses nodes containing data and pointers to the next node?",
        {"Array", "Linked List", "Stack", "Heap"},
        1
    },
    {
        "What is the time complexity to insert a new node at the beginning of a Singly Linked List?",
        {"O(1)", "O(n)", "O(log n)", "O(n log n)"},
        0
    },
    {
        "In a Doubly Linked List, each node contains how many pointers?",
        {"One (next)", "Two (previous and next)", "Three", "Zero"},
        1
    },
    {
        "In a Circular Singly Linked List, where does the last node's next pointer point to?",
        {"NULL", "Head node", "Previous node", "Middle node"},
        1
    },
    {
        "Which algorithm is used to detect a cycle/loop in a Linked List?",
        {"Dijkstra's Algorithm", "Floyd's Tortoise and Hare Algorithm", "Binary Search", "Kadane's Algorithm"},
        1
    },
    {
        "What is the primary disadvantage of a Linked List compared to an Array?",
        {"Fixed size", "No direct/random access to elements", "Cannot store primitive types", "Insertion at head is slow"},
        1
    },

    // ===== ARRAYS & SEARCHING =====
    {
        "What is the time complexity to access an element by index in an Array?",
        {"O(1)", "O(log n)", "O(n)", "O(n log n)"},
        0
    },
    {
        "What is the prerequisite condition for applying Binary Search on an array?",
        {"Array size must be even", "Array elements must be sorted", "Array must contain only unique elements", "Array must be dynamically allocated"},
        1
    },
    {
        "What is the worst-case time complexity of Binary Search?",
        {"O(1)", "O(n)", "O(log n)", "O(n log n)"},
        2
    },
    {
        "What is the worst-case time complexity of Linear Search in an unsorted array of size n?",
        {"O(1)", "O(log n)", "O(n)", "O(n^2)"},
        2
    },
    {
        "What is a Sparse Matrix?",
        {"A matrix with only negative numbers", "A matrix where most elements are zero", "A matrix of variable dimensions", "A sorted 2D array"},
        1
    },

    // ===== SORTING ALGORITHMS =====
    {
        "What is the average and worst-case time complexity of Merge Sort?",
        {"O(n^2)", "O(n log n)", "O(log n)", "O(n)"},
        1
    },
    {
        "What is the worst-case time complexity of Quick Sort?",
        {"O(n log n)", "O(n^2)", "O(n)", "O(log n)"},
        1
    },
    {
        "Which sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?",
        {"Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"},
        1
    },
    {
        "Which sorting algorithm works best on an array that is already almost sorted?",
        {"Selection Sort", "Insertion Sort", "Heap Sort", "Quick Sort with fixed pivot"},
        1
    },
    {
        "Merge Sort is an example of which algorithmic paradigm?",
        {"Greedy Approach", "Dynamic Programming", "Divide and Conquer", "Backtracking"},
        2
    },
    {
        "What is the best-case time complexity of Bubble Sort with an early-exit swapped flag?",
        {"O(1)", "O(n)", "O(n log n)", "O(n^2)"},
        1
    },
    {
        "Which of the following sorting algorithms is non-comparison based?",
        {"Merge Sort", "Quick Sort", "Radix Sort", "Heap Sort"},
        2
    },

    // ===== TREES & BINARY SEARCH TREES =====
    {
        "Which tree traversal visits nodes in the order: Left Subtree, Root, Right Subtree?",
        {"Preorder", "Inorder", "Postorder", "Level-order"},
        1
    },
    {
        "What type of traversal on a Binary Search Tree (BST) visits nodes in ascending sorted order?",
        {"Preorder Traversal", "Inorder Traversal", "Postorder Traversal", "Breadth-First Traversal"},
        1
    },
    {
        "What is the maximum number of children a node can have in a Binary Tree?",
        {"1", "2", "3", "Unlimited"},
        1
    },
    {
        "In a Binary Search Tree (BST), where are all values smaller than the root located?",
        {"Right subtree", "Left subtree", "Leaf nodes only", "At the root itself"},
        1
    },
    {
        "What is the balance factor of a node in an AVL Tree?",
        {"Height(Left) - Height(Right)", "Number of Left Children - Right Children", "Depth of Root - Depth of Node", "Total Nodes / 2"},
        0
    },
    {
        "What is the allowed balance factor for any node in an AVL tree?",
        {"0 only", "-1, 0, or 1", "-2 to 2", "Any positive integer"},
        1
    },
    {
        "What is the worst-case time complexity for searching in a skewed (unbalanced) Binary Search Tree?",
        {"O(1)", "O(log n)", "O(n)", "O(n log n)"},
        2
    },
    {
        "In a Max-Heap, which node contains the maximum element?",
        {"Leftmost leaf", "Rightmost leaf", "Root node", "Any internal node"},
        2
    },

    // ===== GRAPHS =====
    {
        "Which algorithm is used to find the shortest path from a single source in a weighted graph with non-negative edges?",
        {"Kruskal's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm", "Tarjan's Algorithm"},
        1
    },
    {
        "Which data structure is primarily used to implement Depth First Search (DFS) iteratively?",
        {"Queue", "Stack", "Priority Queue", "Circular Buffer"},
        1
    },
    {
        "What is a Minimum Spanning Tree (MST)?",
        {"A tree connecting all vertices with the minimum total edge weight", "The shortest path between two specific vertices", "A graph with no cycles", "A tree with the minimum height"},
        0
    },
    {
        "Which two algorithms are commonly used to find the Minimum Spanning Tree (MST) of a graph?",
        {"Dijkstra and Bellman-Ford", "Prim and Kruskal", "BFS and DFS", "Floyd-Warshall and Johnson"},
        1
    },
    {
        "Topological Sorting is possible only on which type of graph?",
        {"Undirected Cyclic Graph", "Directed Acyclic Graph (DAG)", "Complete Graph", "Bipartite Graph"},
        1
    },
    {
        "What is the space complexity of an Adjacency Matrix representation of a graph with V vertices?",
        {"O(V)", "O(V + E)", "O(V^2)", "O(E^2)"},
        2
    },

    // ===== HASHING & COMPLEXITY =====
    {
        "What is the average-case time complexity of lookup in a Hash Table?",
        {"O(1)", "O(log n)", "O(n)", "O(n log n)"},
        0
    },
    {
        "Which collision resolution technique stores all colliding elements in a Linked List at that bucket index?",
        {"Linear Probing", "Quadratic Probing", "Separate Chaining", "Double Hashing"},
        2
    },
    {
        "What is the worst-case lookup time in a Hash Table when all keys collide into the same bucket?",
        {"O(1)", "O(log n)", "O(n)", "O(n^2)"},
        2
    },
    {
        "Which asymptotic notation represents the tight upper bound (worst-case) of an algorithm?",
        {"Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-o (o)"},
        0
    },
    {
        "What is the time complexity of finding the maximum element in an unsorted array of size n?",
        {"O(1)", "O(log n)", "O(n)", "O(n^2)"},
        2
    },
    {
        "Which asymptotic notation represents the tight bound (both upper and lower bound)?",
        {"Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-omega (ω)"},
        2
    },
    {
        "What data structure is used in Breadth First Search (BFS) to track vertices to visit next?",
        {"Stack", "Queue", "Binary Search Tree", "Linked List"},
        1
    }

};

int totalQuestions = sizeof(questionBank) / sizeof(questionBank[0]);
