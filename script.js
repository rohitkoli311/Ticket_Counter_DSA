/* =====================================================
   TICKET COUNTER — INTERACTIVE & POLISHED GAME ENGINE
   ===================================================== */

// ===== CONFIGURATION =====
const DIFFICULTIES = {
    chill:  { time: 40, angerWrong: 20, angerTimeout: 25, label: 'CHILL' },
    normal: { time: 25, angerWrong: 34, angerTimeout: 35, label: 'NORMAL' },
    speed:  { time: 15, angerWrong: 50, angerTimeout: 50, label: 'RUSH' },
};

const CONFIG = {
    COMBO_THRESHOLD: 3,
    TOAST_DURATION: 2600,
    ANSWER_DELAY_CORRECT: 1350,
    ANSWER_DELAY_WRONG: 1750,
    MAX_PARTICLES: 55,
    STORAGE_KEY: 'ticket_counter_dsa_best_v1',
};

// ===== COMPREHENSIVE DSA SYLLABUS QUESTION BANK =====
const ALL_QUESTIONS = [
    // QUEUES & STACKS
    {
        cat: "QUEUES & STACKS",
        q: "Which data structure follows the FIFO (First-In, First-Out) principle?",
        o: ["Stack", "Queue", "Tree", "Graph"],
        a: 1,
        exp: "A Queue serves elements in the exact order they arrive (First-In, First-Out)—just like this ticket counter!"
    },
    {
        cat: "QUEUES & STACKS",
        q: "Which data structure follows the LIFO (Last-In, First-Out) principle?",
        o: ["Queue", "Array", "Stack", "Linked List"],
        a: 2,
        exp: "A Stack pushes and pops from the same top end, making the most recently added item leave first (LIFO)."
    },
    {
        cat: "QUEUES & STACKS",
        q: "In a circular queue of size N, what is the condition for the queue being full?",
        o: ["rear == front", "(rear + 1) % N == front", "rear == N - 1", "front == 0"],
        a: 1,
        exp: "Using modulo wrap-around, a circular queue is full when advancing rear by 1 reaches front: (rear + 1) % N == front."
    },
    {
        cat: "QUEUES & STACKS",
        q: "What is the time complexity of Enqueue and Dequeue in an optimal queue implementation?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        a: 0,
        exp: "Maintaining front and rear pointers (in a circular array or linked list) makes both Enqueue and Dequeue O(1)."
    },
    {
        cat: "QUEUES & STACKS",
        q: "Which data structure is primarily used to evaluate Postfix (Reverse Polish) expressions?",
        o: ["Queue", "Stack", "Binary Tree", "Hash Table"],
        a: 1,
        exp: "Operands are pushed onto a Stack; whenever an operator is scanned, the top two operands are popped and evaluated."
    },
    {
        cat: "QUEUES & STACKS",
        q: "Which graph traversal algorithm naturally uses a Queue data structure?",
        o: ["Depth First Search (DFS)", "Breadth First Search (BFS)", "Kruskal's Algorithm", "Floyd-Warshall"],
        a: 1,
        exp: "BFS explores neighbors level-by-level by enqueuing newly discovered vertices into a FIFO Queue."
    },
    {
        cat: "QUEUES & STACKS",
        q: "What condition occurs when attempting to remove an element from an empty queue?",
        o: ["Overflow", "Underflow", "Segmentation Fault", "Memory Leak"],
        a: 1,
        exp: "Removing from an empty stack or queue triggers Underflow; inserting into a full fixed-size structure causes Overflow."
    },
    {
        cat: "QUEUES & STACKS",
        q: "What is a Deque (Double-Ended Queue)?",
        o: ["Queue with double memory", "Queue where insertion and deletion occur at both ends", "Queue using two stacks", "Circular queue"],
        a: 1,
        exp: "A Deque supports O(1) insertions and deletions at both the front and the rear."
    },
    {
        cat: "QUEUES & STACKS",
        q: "Which data structure is most suitable for implementing Undo/Redo operations in an editor?",
        o: ["Queue", "Stack", "Binary Search Tree", "Heap"],
        a: 1,
        exp: "Undo/Redo tracks the most recent actions first, which maps cleanly to two Stacks."
    },
    {
        cat: "QUEUES & STACKS",
        q: "What data structure is used by the OS/runtime to manage function calls and recursion?",
        o: ["Call Stack", "Job Queue", "Priority Queue", "Heap"],
        a: 0,
        exp: "Each active function call pushes a stack frame onto the Call Stack and pops it when returning."
    },
    {
        cat: "QUEUES & STACKS",
        q: "How can a Priority Queue be most efficiently implemented?",
        o: ["Unsorted Array", "Sorted Linked List", "Binary Heap", "Stack"],
        a: 2,
        exp: "A Binary Heap supports O(log n) insertion and extract-max/min, plus O(1) peek."
    },

    // LINKED LISTS
    {
        cat: "LINKED LISTS",
        q: "Which data structure uses nodes containing data and pointers to the next node?",
        o: ["Array", "Linked List", "Stack", "Heap"],
        a: 1,
        exp: "Linked Lists store elements in non-contiguous nodes connected by pointer references."
    },
    {
        cat: "LINKED LISTS",
        q: "What is the time complexity to insert a new node at the beginning of a Singly Linked List?",
        o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        a: 0,
        exp: "Pointing the new node to head and updating head takes constant O(1) time regardless of list length."
    },
    {
        cat: "LINKED LISTS",
        q: "In a Doubly Linked List, each node contains how many link pointers?",
        o: ["One (next)", "Two (previous and next)", "Three", "Zero"],
        a: 1,
        exp: "Each Doubly Linked List node holds both prev and next pointers, enabling bidirectional traversal."
    },
    {
        cat: "LINKED LISTS",
        q: "In a Circular Singly Linked List, where does the last node's next pointer point?",
        o: ["NULL", "Head node", "Previous node", "Middle node"],
        a: 1,
        exp: "Instead of pointing to NULL, the tail node's next pointer wraps back to the head node."
    },
    {
        cat: "LINKED LISTS",
        q: "Which algorithm detects a cycle/loop in a Linked List in O(1) extra space?",
        o: ["Dijkstra's Algorithm", "Floyd's Tortoise & Hare", "Binary Search", "Kadane's Algorithm"],
        a: 1,
        exp: "Floyd's slow (1 step) and fast (2 steps) pointers are guaranteed to meet if a cycle exists."
    },
    {
        cat: "LINKED LISTS",
        q: "What is a primary disadvantage of a Linked List compared to an Array?",
        o: ["Fixed size", "No O(1) random index access", "Cannot store numbers", "Slow head insertion"],
        a: 1,
        exp: "Accessing the k-th element in a Linked List requires traversing k nodes in O(n) time."
    },

    // ARRAYS & SEARCHING
    {
        cat: "ARRAYS & SEARCHING",
        q: "What is the time complexity to access an element by index in an Array?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        a: 0,
        exp: "Arrays live in contiguous memory, so address = base + index * size computes directly in O(1)."
    },
    {
        cat: "ARRAYS & SEARCHING",
        q: "What is the prerequisite condition for applying Binary Search on an array?",
        o: ["Array size must be even", "Array elements must be sorted", "All elements unique", "Dynamic allocation"],
        a: 1,
        exp: "Binary Search discards half the search space only because elements are ordered."
    },
    {
        cat: "ARRAYS & SEARCHING",
        q: "What is the worst-case time complexity of Binary Search?",
        o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        a: 2,
        exp: "Each comparison halves the remaining elements, taking at most log₂(n) steps."
    },
    {
        cat: "ARRAYS & SEARCHING",
        q: "What is the worst-case time complexity of Linear Search in an unsorted array of size n?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        a: 2,
        exp: "In the worst case (target absent or at the end), Linear Search inspects all n elements."
    },
    {
        cat: "ARRAYS & SEARCHING",
        q: "What is a Sparse Matrix?",
        o: ["Matrix with negative numbers", "Matrix where most elements are zero", "Variable dimension matrix", "Sorted 2D array"],
        a: 1,
        exp: "Sparse matrices store only non-zero entries (e.g., row, col, value) to save memory."
    },

    // SORTING ALGORITHMS
    {
        cat: "SORTING",
        q: "What is the average and worst-case time complexity of Merge Sort?",
        o: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"],
        a: 1,
        exp: "Merge Sort always splits the array in half (log n levels) and merges in O(n) per level → O(n log n)."
    },
    {
        cat: "SORTING",
        q: "What is the worst-case time complexity of Quick Sort?",
        o: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
        a: 1,
        exp: "Poor pivot choices (e.g., already sorted array with last-element pivot) create unbalanced partitions → O(n²)."
    },
    {
        cat: "SORTING",
        q: "Which sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?",
        o: ["Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"],
        a: 1,
        exp: "Bubble Sort compares adjacent pairs and bubbles the largest remaining element to the end each pass."
    },
    {
        cat: "SORTING",
        q: "Which sorting algorithm works best on an array that is already almost sorted?",
        o: ["Selection Sort", "Insertion Sort", "Heap Sort", "Quick Sort (fixed pivot)"],
        a: 1,
        exp: "Insertion Sort performs minimal shifts on nearly sorted data, approaching O(n) time."
    },
    {
        cat: "SORTING",
        q: "Merge Sort is a classic example of which algorithmic paradigm?",
        o: ["Greedy Approach", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
        a: 2,
        exp: "Divide and Conquer breaks the problem into subproblems, solves them recursively, and merges results."
    },
    {
        cat: "SORTING",
        q: "What is the best-case time complexity of Bubble Sort with an early-exit swapped flag?",
        o: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
        a: 1,
        exp: "If no swaps occur during the first pass, Bubble Sort stops early after O(n) comparisons."
    },
    {
        cat: "SORTING",
        q: "Which of the following sorting algorithms is non-comparison based?",
        o: ["Merge Sort", "Quick Sort", "Radix Sort", "Heap Sort"],
        a: 2,
        exp: "Radix Sort distributes keys digit-by-digit using buckets rather than comparing elements."
    },

    // TREES & BST
    {
        cat: "TREES & BST",
        q: "Which tree traversal visits nodes in the order: Left Subtree, Root, Right Subtree?",
        o: ["Preorder", "Inorder", "Postorder", "Level-order"],
        a: 1,
        exp: "Inorder traversal visits Left → Root → Right, whereas Preorder is Root → Left → Right."
    },
    {
        cat: "TREES & BST",
        q: "Which traversal on a Binary Search Tree (BST) outputs values in ascending sorted order?",
        o: ["Preorder Traversal", "Inorder Traversal", "Postorder Traversal", "Breadth-First Traversal"],
        a: 1,
        exp: "Because left < root < right in every BST node, Inorder traversal produces sorted keys."
    },
    {
        cat: "TREES & BST",
        q: "What is the maximum number of children a node can have in a Binary Tree?",
        o: ["1", "2", "3", "Unlimited"],
        a: 1,
        exp: "Every node in a Binary Tree has at most two children: a left child and a right child."
    },
    {
        cat: "TREES & BST",
        q: "In a Binary Search Tree (BST), where are all values smaller than the root located?",
        o: ["Right subtree", "Left subtree", "Leaf nodes only", "At the root itself"],
        a: 1,
        exp: "The BST invariant places smaller keys in the left subtree and larger keys in the right subtree."
    },
    {
        cat: "TREES & BST",
        q: "What is the balance factor formula for a node in an AVL Tree?",
        o: ["Height(Left) - Height(Right)", "Left Nodes - Right Nodes", "Depth(Root) - Depth(Node)", "Total Nodes / 2"],
        a: 0,
        exp: "AVL balance factor compares the height of the left subtree minus the height of the right subtree."
    },
    {
        cat: "TREES & BST",
        q: "What is the allowed balance factor for any node in a valid AVL tree?",
        o: ["0 only", "-1, 0, or 1", "-2 to 2", "Any positive integer"],
        a: 1,
        exp: "Whenever a node's balance factor leaves {-1, 0, 1}, AVL rotations rebalance the tree."
    },
    {
        cat: "TREES & BST",
        q: "What is the worst-case search time complexity in a skewed (unbalanced) BST?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        a: 2,
        exp: "A skewed BST degenerates into a Linked List of height n, making searches O(n)."
    },
    {
        cat: "TREES & BST",
        q: "In a Max-Heap, which node always contains the maximum element?",
        o: ["Leftmost leaf", "Rightmost leaf", "Root node", "Any internal node"],
        a: 2,
        exp: "Every parent in a Max-Heap is ≥ its children, so the overall maximum sits at the root."
    },

    // GRAPHS
    {
        cat: "GRAPHS",
        q: "Which algorithm finds the shortest path from a single source with non-negative edge weights?",
        o: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm", "Tarjan's Algorithm"],
        a: 1,
        exp: "Dijkstra greedily relaxes the closest unvisited vertex using a Priority Queue."
    },
    {
        cat: "GRAPHS",
        q: "Which data structure is used to implement Depth First Search (DFS) iteratively?",
        o: ["Queue", "Stack", "Priority Queue", "Circular Buffer"],
        a: 1,
        exp: "DFS plunges deep along one branch before backtracking, which relies on a LIFO Stack."
    },
    {
        cat: "GRAPHS",
        q: "What is a Minimum Spanning Tree (MST) of a connected weighted graph?",
        o: ["Tree connecting all vertices with minimum total edge weight", "Shortest path between 2 vertices", "Graph with no cycles", "Tree with minimum height"],
        a: 0,
        exp: "An MST connects all V vertices with V - 1 edges while minimizing the sum of edge weights."
    },
    {
        cat: "GRAPHS",
        q: "Which two algorithms are standard for finding a Minimum Spanning Tree (MST)?",
        o: ["Dijkstra and Bellman-Ford", "Prim's and Kruskal's", "BFS and DFS", "Floyd-Warshall and Johnson"],
        a: 1,
        exp: "Prim grows an MST from a vertex; Kruskal sorts edges and adds them using Disjoint Set Union."
    },
    {
        cat: "GRAPHS",
        q: "Topological Sorting is possible only on which type of graph?",
        o: ["Undirected Cyclic Graph", "Directed Acyclic Graph (DAG)", "Complete Graph", "Bipartite Graph"],
        a: 1,
        exp: "Directed cycles create circular dependencies, so topological ordering requires a DAG."
    },
    {
        cat: "GRAPHS",
        q: "What is the space complexity of an Adjacency Matrix for a graph with V vertices?",
        o: ["O(V)", "O(V + E)", "O(V²)", "O(E²)"],
        a: 2,
        exp: "An Adjacency Matrix allocates a V × V grid regardless of how few edges exist."
    },

    // HASHING & COMPLEXITY
    {
        cat: "HASHING & COMPLEXITY",
        q: "What is the average-case time complexity of lookup in a Hash Table?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        a: 0,
        exp: "A good hash function maps keys directly to bucket indices in constant O(1) expected time."
    },
    {
        cat: "HASHING & COMPLEXITY",
        q: "Which collision resolution technique stores colliding items in a Linked List at the same bucket?",
        o: ["Linear Probing", "Quadratic Probing", "Separate Chaining", "Double Hashing"],
        a: 2,
        exp: "Separate Chaining attaches a bucket list (or tree) at each slot to hold colliding keys."
    },
    {
        cat: "HASHING & COMPLEXITY",
        q: "What is the worst-case lookup time in a Hash Table if every key collides into one bucket?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        a: 2,
        exp: "When all n keys hash to the same bucket, lookup degrades to scanning all n elements."
    },
    {
        cat: "HASHING & COMPLEXITY",
        q: "Which asymptotic notation represents the upper bound (worst-case growth rate)?",
        o: ["Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-o (o)"],
        a: 0,
        exp: "Big-O bounds an algorithm's growth from above, while Omega bounds from below and Theta bounds tightly."
    },
    {
        cat: "HASHING & COMPLEXITY",
        q: "What is the time complexity of finding the maximum element in an unsorted array of size n?",
        o: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        a: 2,
        exp: "Every element could be the largest, so you must examine all n items once."
    },
    {
        cat: "HASHING & COMPLEXITY",
        q: "Which asymptotic notation denotes a tight bound (both upper and lower bound)?",
        o: ["Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-omega (ω)"],
        a: 2,
        exp: "f(n) = Θ(g(n)) means f(n) grows at the exact same asymptotic rate as g(n) up to constants."
    },
];

// ===== WEB AUDIO SYNTHESIZER (Zero dependencies) =====
const SoundEngine = (() => {
    let ctx = null;
    let enabled = true;

    function getCtx() {
        if (!enabled) return null;
        if (!ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        return ctx;
    }

    function tone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
        const c = getCtx();
        if (!c) return;
        const start = c.currentTime + delay;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
    }

    return {
        isEnabled: () => enabled,
        toggle() {
            enabled = !enabled;
            if (enabled) this.playBell();
            return enabled;
        },
        playCorrect(combo = 1) {
            const boost = Math.min(combo, 6) * 28;
            tone(523.25 + boost, 0.14, 'triangle', 0.13, 0);
            tone(659.25 + boost, 0.16, 'triangle', 0.13, 0.07);
            tone(783.99 + boost, 0.24, 'triangle', 0.14, 0.14);
        },
        playWrong() {
            tone(190, 0.18, 'sawtooth', 0.09, 0);
            tone(145, 0.25, 'sawtooth', 0.09, 0.12);
        },
        playTick() {
            tone(880, 0.05, 'sine', 0.05, 0);
        },
        playBell() {
            tone(1318.5, 0.45, 'sine', 0.13, 0);
            tone(2637.0, 0.35, 'sine', 0.05, 0);
        },
        playPowerup() {
            tone(587.33, 0.1, 'sine', 0.11, 0);
            tone(880.0, 0.16, 'sine', 0.12, 0.08);
        },
        playWaveClear() {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
                tone(f, 0.22, 'triangle', 0.13, idx * 0.09);
            });
        },
        playGameOver() {
            [392, 349.23, 311.13, 261.63].forEach((f, idx) => {
                tone(f, 0.24, 'triangle', 0.12, idx * 0.14);
            });
        },
    };
})();

// ===== CUSTOMER APPEARANCES =====
const HAIR_COLORS = ['hair-brown', 'hair-black', 'hair-blonde', 'hair-red', 'hair-blue', 'hair-silver'];
const HAIR_STYLES = ['hair-short', 'hair-long', 'hair-spiky', 'hair-curly'];
const SKIN_TONES = ['skin-light', 'skin-medium', 'skin-tan', 'skin-brown', 'skin-dark'];
const SHIRT_COLORS = ['shirt-blue', 'shirt-green', 'shirt-red', 'shirt-purple', 'shirt-orange', 'shirt-pink', 'shirt-teal'];
const ACCESSORIES = ['', '', 'acc-glasses', 'acc-cap', 'acc-shades'];
const CUSTOMER_NAMES = [
    'Aarav', 'Priya', 'Rohan', 'Meera', 'Vikram', 'Ananya', 'Arjun', 'Kavya',
    'Dev', 'Nisha', 'Rahul', 'Pooja', 'Karan', 'Sneha', 'Amit', 'Riya',
    'Siddharth', 'Anjali', 'Nikhil', 'Divya', 'Manish', 'Tanvi', 'Harsh', 'Ishita'
];
const SPEECH_LINES = [
    "One express ticket please!",
    "Is this an O(1) service desk?",
    "Glad I joined the FIFO queue!",
    "Hope the line moves fast!",
    "My train leaves in 10 minutes!",
    "Big fan of your DSA skills!",
    "Take your time, I'm patient.",
    "One window seat ticket please!",
    "Ready when you are!",
    "Let's see how quick this is!",
];

// ===== GAME STATE =====
let wasmReady = false;
let shuffledQuestions = [];

let gameState = {
    mode: 'endless',      // 'endless' | 'classic'
    difficulty: 'normal', // 'chill' | 'normal' | 'speed'
    started: false,
    score: 0,
    highScore: Number(localStorage.getItem(CONFIG.STORAGE_KEY) || 0),
    ticketsSold: 0,
    wave: 1,
    lives: 3,
    combo: 0,
    bestCombo: 0,
    answeredCount: 0,
    correctCount: 0,
    currentQuestion: 0,
    timeLeft: 25,
    maxTime: 25,
    timerInterval: null,
    isLocked: false,
    isPaused: false,
    customerAppearances: [],
    customerIdCounter: 5,
    lifelines: { fifty: 2, coffee: 2, skip: 2 },
    fiftyUsedOnCurrent: false,
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function shuffleQuestions() {
    shuffledQuestions = [...ALL_QUESTIONS];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

function generateAppearance(id) {
    const isVip = id % 4 === 0;
    return {
        id,
        isVip,
        name: CUSTOMER_NAMES[(id - 1) % CUSTOMER_NAMES.length],
        hairColor: pick(HAIR_COLORS),
        hairStyle: pick(HAIR_STYLES),
        skinTone: pick(SKIN_TONES),
        shirtColor: isVip ? 'shirt-gold' : pick(SHIRT_COLORS),
        accessory: isVip ? 'acc-crown' : pick(ACCESSORIES),
        speech: isVip ? "VIP Priority! Double points if you serve me right!" : pick(SPEECH_LINES),
    };
}

function getAppearance(customerId) {
    let existing = gameState.customerAppearances.find(a => a.id === customerId);
    if (!existing) {
        existing = generateAppearance(customerId);
        gameState.customerAppearances.push(existing);
    }
    return existing;
}

// ===== TOAST & FLOATING SCORE =====
function showToast(message, type = 'info', icon = 'ℹ️') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('exiting');
        setTimeout(() => toast.remove(), 350);
    }, CONFIG.TOAST_DURATION);
}

function showFloatingScore(text, sourceEl) {
    const layer = document.getElementById('floating-score-layer');
    const rect = sourceEl ? sourceEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    const el = document.createElement('div');
    el.className = 'floating-score';
    el.textContent = text;
    el.style.left = `${rect.left + rect.width / 2}px`;
    el.style.top = `${rect.top}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

// ===== CONFETTI =====
const confettiCanvas = document.getElementById('confetti');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiAnimating = false;

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti(amount = 75) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#fbbf24', '#22c55e', '#38bdf8', '#a78bfa', '#f472b6', '#ffffff'];
    for (let i = 0; i < amount; i++) {
        confettiPieces.push({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
            y: window.innerHeight * 0.45,
            vx: (Math.random() - 0.5) * 15,
            vy: -Math.random() * 17 - 4,
            w: Math.random() * 8 + 4,
            h: Math.random() * 6 + 3,
            color: pick(colors),
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 14,
            gravity: 0.42 + Math.random() * 0.2,
            life: 1,
        });
    }
    if (!confettiAnimating) {
        confettiAnimating = true;
        animateConfetti();
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = false;
    for (const p of confettiPieces) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rotation += p.rotationSpeed;
        p.life -= 0.01;

        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate((p.rotation * Math.PI) / 180);
        confettiCtx.globalAlpha = Math.max(0, p.life);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        confettiCtx.restore();
    }
    if (alive) {
        requestAnimationFrame(animateConfetti);
    } else {
        confettiAnimating = false;
        confettiPieces = [];
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

// ===== AMBIENT PARTICLES =====
const particleCanvas = document.getElementById('particles');
const particleCtx = particleCanvas.getContext('2d');
let particles = [];

function resizeParticles() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeParticles);
resizeParticles();

function initParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.MAX_PARTICLES; i++) {
        particles.push({
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            r: Math.random() * 1.6 + 0.3,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            alpha: Math.random() * 0.28 + 0.05,
        });
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animateParticles();
    }
}

function animateParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = particleCanvas.width;
        if (p.x > particleCanvas.width) p.x = 0;
        if (p.y < 0) p.y = particleCanvas.height;
        if (p.y > particleCanvas.height) p.y = 0;

        particleCtx.beginPath();
        particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        particleCtx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
        particleCtx.fill();
    }
    requestAnimationFrame(animateParticles);
}
initParticles();

// ===== COMBO POPUP & SHAKE =====
function showCombo(combo) {
    if (combo < CONFIG.COMBO_THRESHOLD) return;
    const popup = document.getElementById('combo-popup');
    popup.textContent = `🔥 x${combo} STREAK!`;
    popup.classList.remove('hidden', 'show');
    void popup.offsetWidth;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 1050);
}

function screenShake() {
    document.body.classList.add('screen-shake');
    setTimeout(() => document.body.classList.remove('screen-shake'), 400);
}

// ===== CHARACTER & QUEUE RENDERING =====
function buildPersonHTML(appearance, extraClass = '') {
    const a = appearance;
    return `
        <div class="person ${extraClass}">
            <div class="person-head ${a.skinTone}">
                <div class="hair ${a.hairColor} ${a.hairStyle}"></div>
                <div class="accessory ${a.accessory}"></div>
                <div class="face">
                    <div class="brows">
                        <div class="brow left-brow"></div>
                        <div class="brow right-brow"></div>
                    </div>
                    <div class="eye left-eye"></div>
                    <div class="eye right-eye"></div>
                    <div class="mouth mouth-happy"></div>
                </div>
            </div>
            <div class="person-body ${a.shirtColor}">
                <div class="arm left-arm"></div>
                <div class="arm right-arm"></div>
            </div>
        </div>
    `;
}

function getActiveCustomerId() {
    if (!wasmReady) return 1;
    const total = Module.ccall("getCustomers", "number", [], []);
    const id = gameState.customerIdCounter - total + 1;
    return id > 0 ? id : 1;
}

function updateFifoVisualizer(opText = 'READY', opClass = '') {
    if (!wasmReady) return;
    const total = Module.ccall("getCustomers", "number", [], []);
    const track = document.getElementById('fifo-track');
    const opBadge = document.getElementById('fifo-op');
    if (opBadge) {
        opBadge.textContent = opText;
        opBadge.className = `fifo-op ${opClass}`.trim();
    }
    if (!track) return;
    track.innerHTML = '';

    if (total === 0) {
        track.innerHTML = '<span class="fifo-arrow">EMPTY QUEUE (front == rear)</span>';
        return;
    }

    for (let i = 0; i < total; i++) {
        const customerId = gameState.customerIdCounter - total + i + 1;
        const app = getAppearance(customerId > 0 ? customerId : i + 1);
        const node = document.createElement('div');
        node.className = 'fifo-node' + (i === 0 ? ' front' : '');
        const ptrLabel = i === 0 ? 'FRONT' : (i === total - 1 ? 'REAR' : `#${i + 1}`);
        node.innerHTML = `
            <span class="fifo-node-ptr">${ptrLabel}</span>
            <span class="fifo-node-id">${app.isVip ? '👑' : ''}${app.name.slice(0, 5)}</span>
        `;
        track.appendChild(node);
        if (i < total - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'fifo-arrow';
            arrow.textContent = '→';
            track.appendChild(arrow);
        }
    }
}

function updateQueue(animateEnter = false) {
    if (!wasmReady) return;
    const total = Module.ccall("getCustomers", "number", [], []);
    const queueEl = document.getElementById('customer-queue');
    queueEl.innerHTML = '';

    for (let i = 0; i < total; i++) {
        const customerId = gameState.customerIdCounter - total + i + 1;
        const appearance = getAppearance(customerId > 0 ? customerId : i + 1);

        const customerDiv = document.createElement('div');
        customerDiv.className = 'queue-customer' + (i === 0 ? ' active' : '') + (animateEnter ? ' entering' : '');
        if (animateEnter) customerDiv.style.animationDelay = `${i * 0.08}s`;
        customerDiv.innerHTML = `
            ${buildPersonHTML(appearance)}
            <span class="queue-label">${i === 0 ? (appearance.isVip ? '👑 NEXT' : '→ NEXT') : '#' + (i + 1)}</span>
        `;
        queueEl.appendChild(customerDiv);
    }

    const deskNum = document.getElementById('desk-number');
    if (deskNum) {
        deskNum.textContent = '#' + String(gameState.ticketsSold + 1).padStart(2, '0');
    }

    updateFifoVisualizer();
}

function triggerServeVisuals() {
    const firstCustomer = document.querySelector('#customer-queue .queue-customer');
    if (firstCustomer) {
        firstCustomer.classList.add('served');
        const person = firstCustomer.querySelector('.person');
        if (person) person.classList.add('cheering');
    }

    const clerk = document.getElementById('clerk-person');
    if (clerk) {
        clerk.classList.add('cheering');
        setTimeout(() => clerk.classList.remove('cheering'), 600);
    }

    const ticket = document.getElementById('flying-ticket');
    if (ticket) {
        ticket.classList.remove('hidden', 'delivering');
        void ticket.offsetWidth;
        ticket.classList.add('delivering');
        setTimeout(() => ticket.classList.add('hidden'), 850);
    }
}

function triggerStormOffVisuals() {
    const firstCustomer = document.querySelector('#customer-queue .queue-customer');
    if (firstCustomer) {
        firstCustomer.classList.add('storm-off');
    }
}

function updateCurrentCustomer() {
    if (!wasmReady) return;
    const total = Module.ccall("getCustomers", "number", [], []);
    if (total <= 0) return;

    const anger = Module.ccall("getAnger", "number", [], []);
    const patience = Math.max(0, 100 - anger);
    const appearance = getAppearance(getActiveCustomerId());

    const portrait = document.getElementById('current-customer-visual');
    if (portrait) {
        const headEl = portrait.querySelector('.person-head');
        const hairEl = portrait.querySelector('.hair');
        const accEl = portrait.querySelector('.accessory');
        const bodyEl = portrait.querySelector('.person-body');
        const mouthEl = portrait.querySelector('.mouth');

        if (headEl) headEl.className = `person-head ${appearance.skinTone}`;
        if (hairEl) hairEl.className = `hair ${appearance.hairColor} ${appearance.hairStyle}`;
        if (accEl) accEl.className = `accessory ${appearance.accessory}`;
        if (bodyEl) bodyEl.className = `person-body ${appearance.shirtColor}`;

        portrait.classList.remove('is-angry', 'is-happy');
        if (patience > 65) portrait.classList.add('is-happy');
        else if (patience <= 40) portrait.classList.add('is-angry');

        if (mouthEl) {
            mouthEl.className = 'mouth';
            if (patience > 65) mouthEl.classList.add('mouth-happy');
            else if (patience > 40) mouthEl.classList.add('mouth-neutral');
            else if (patience > 15) mouthEl.classList.add('mouth-angry');
            else mouthEl.classList.add('mouth-furious');
        }
    }

    const moodFx = document.getElementById('mood-effects');
    if (moodFx) {
        moodFx.textContent = patience <= 25 ? '💢' : patience <= 45 ? '💧' : '';
    }

    document.getElementById('customer-name').textContent = appearance.name;
    const vipTag = document.getElementById('vip-tag');
    if (vipTag) vipTag.classList.toggle('hidden', !appearance.isVip);

    const rewardEl = document.getElementById('customer-reward');
    if (rewardEl) {
        rewardEl.textContent = appearance.isVip ? 'Reward: 2x VIP Bonus' : 'Reward: +100 base';
    }

    document.getElementById('speech-text').textContent =
        patience > 65 ? appearance.speech :
        patience > 35 ? "Hurry up, my patience is dropping!" :
        patience > 10 ? "This queue is taking way too long!" :
        "I'm about to walk out!! 😡";

    const fill = document.getElementById('anger-fill');
    fill.style.width = `${patience}%`;
    fill.style.background =
        patience > 60 ? 'linear-gradient(90deg, #22c55e, #4ade80)' :
        patience > 30 ? 'linear-gradient(90deg, #eab308, #facc15)' :
        'linear-gradient(90deg, #dc2626, #ef4444)';

    const valEl = document.getElementById('anger-value');
    valEl.textContent = `${patience}%`;
    valEl.style.color = patience > 60 ? '#22c55e' : patience > 30 ? '#eab308' : '#ef4444';

    const emoji = document.getElementById('anger-emoji');
    emoji.textContent =
        patience > 80 ? '😊' :
        patience > 60 ? '🙂' :
        patience > 40 ? '😐' :
        patience > 20 ? '😠' :
        patience > 5 ? '🤬' : '💀';
}

// ===== TIMER =====
function startTimer() {
    const diff = DIFFICULTIES[gameState.difficulty];
    // Slightly tighten timer on later waves in Endless mode (floor at 10s)
    const waveReduction = gameState.mode === 'endless' ? Math.min((gameState.wave - 1) * 2, 8) : 0;
    gameState.maxTime = Math.max(10, diff.time - waveReduction);
    gameState.timeLeft = gameState.maxTime;
    updateTimerDisplay();

    if (gameState.timerInterval) clearInterval(gameState.timerInterval);

    gameState.timerInterval = setInterval(() => {
        if (!gameState.started || gameState.isPaused || gameState.isLocked) return;

        gameState.timeLeft--;
        updateTimerDisplay();

        if (gameState.timeLeft > 0 && gameState.timeLeft <= 5) {
            SoundEngine.playTick();
        }

        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('timer');
    const card = document.querySelector('.timer-card');
    timerEl.textContent = gameState.timeLeft;

    const pct = gameState.maxTime > 0 ? gameState.timeLeft / gameState.maxTime : 1;
    timerEl.style.color = pct > 0.5 ? '#22c55e' : pct > 0.25 ? '#eab308' : '#ef4444';
    if (card) card.classList.toggle('urgent', gameState.timeLeft <= 5 && gameState.started);

    const circle = document.getElementById('timer-circle');
    if (circle) {
        circle.style.strokeDashoffset = (1 - pct) * 97.4;
        circle.style.stroke = pct > 0.5 ? '#22c55e' : pct > 0.25 ? '#eab308' : '#ef4444';
    }
}

function handleTimeout() {
    if (gameState.isLocked) return;
    gameState.isLocked = true;

    const diff = DIFFICULTIES[gameState.difficulty];
    SoundEngine.playWrong();
    gameState.combo = 0;
    gameState.answeredCount++;
    updateComboDisplay();

    Module.ccall("increaseAnger", "number", ["number"], [diff.angerTimeout]);
    const anger = Module.ccall("getAnger", "number", [], []);
    updateCurrentCustomer();

    const isGameOver = deductLife("Time's up!");
    if (isGameOver) return;

    if (anger >= 100) {
        handleCustomerStormOff();
    } else {
        gameState.currentQuestion++;
        setTimeout(() => loadQuestion(), 900);
    }
}

// ===== LIVES & CUSTOMER STORM OFF =====
function updateLivesDisplay() {
    const livesEl = document.getElementById('lives');
    if (!livesEl) return;
    livesEl.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('span');
        if (i < gameState.lives) {
            heart.className = 'heart';
            heart.textContent = '❤️';
        } else {
            heart.className = 'heart lost';
            heart.textContent = '🖤';
        }
        livesEl.appendChild(heart);
    }
}

function deductLife(reason = "Wrong answer!") {
    if (gameState.lives <= 0) return true;

    gameState.lives--;
    updateLivesDisplay();
    screenShake();

    if (gameState.lives <= 0) {
        SoundEngine.playGameOver();
        showToast("💀 Out of lives! Shift ended!", 'error', '💔');
        setTimeout(() => {
            gameOver("You lost all your lives! (" + reason + ")");
        }, 650);
        return true;
    }

    showToast(`💔 ${reason} (${gameState.lives} ${gameState.lives === 1 ? 'life' : 'lives'} left)`, 'error', '💔');
    return false;
}

function handleCustomerStormOff() {
    triggerStormOffVisuals();
    Module.ccall("serveCustomer", "number", [], []);
    updateFifoVisualizer('DEQUEUE (LEFT!)', 'dequeue');

    setTimeout(() => {
        const remaining = Module.ccall("getCustomers", "number", [], []);
        if (remaining <= 0) {
            handleQueueCleared();
            return;
        }
        updateQueue();
        updateCurrentCustomer();
        gameState.currentQuestion++;
        loadQuestion();
    }, 650);
}

// ===== SCORE, COMBO & LIFELINES =====
function addScore(points, sourceEl) {
    const multiplier = Math.max(1, 1 + Math.floor(gameState.combo / 2));
    const appearance = getAppearance(getActiveCustomerId());
    const vipMult = appearance.isVip ? 2 : 1;
    const total = points * multiplier * vipMult;
    gameState.score += total;

    const scoreEl = document.getElementById('score');
    scoreEl.textContent = gameState.score;
    scoreEl.classList.remove('score-pop');
    void scoreEl.offsetWidth;
    scoreEl.classList.add('score-pop');

    showFloatingScore(`+${total}${vipMult > 1 ? ' 👑' : ''}`, sourceEl);

    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        localStorage.setItem(CONFIG.STORAGE_KEY, String(gameState.highScore));
        document.getElementById('high-score').textContent = gameState.highScore;
    }
}

function updateComboDisplay() {
    const comboEl = document.getElementById('combo');
    comboEl.textContent = `x${gameState.combo}`;
    if (gameState.combo >= CONFIG.COMBO_THRESHOLD) {
        comboEl.style.color = '#fbbf24';
        comboEl.style.textShadow = '0 0 12px rgba(251,191,36,0.55)';
    } else {
        comboEl.style.color = '';
        comboEl.style.textShadow = '';
    }
    if (gameState.combo > gameState.bestCombo) {
        gameState.bestCombo = gameState.combo;
    }
}

function updateLifelinesUI() {
    document.getElementById('count-5050').textContent = gameState.lifelines.fifty;
    document.getElementById('count-coffee').textContent = gameState.lifelines.coffee;
    document.getElementById('count-skip').textContent = gameState.lifelines.skip;

    document.getElementById('lifeline-5050').disabled = gameState.lifelines.fifty <= 0 || gameState.fiftyUsedOnCurrent || gameState.isLocked;
    document.getElementById('lifeline-coffee').disabled = gameState.lifelines.coffee <= 0 || gameState.isLocked;
    document.getElementById('lifeline-skip').disabled = gameState.lifelines.skip <= 0 || gameState.isLocked;
}

function useFiftyFifty() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.fifty <= 0 || gameState.fiftyUsedOnCurrent) return;

    const qData = shuffledQuestions[gameState.currentQuestion];
    const buttons = Array.from(document.querySelectorAll('.options-grid button'));
    const wrongIndices = [0, 1, 2, 3].filter(idx => idx !== qData.a);

    // Shuffle wrong indices and eliminate 2
    for (let i = wrongIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
    }
    wrongIndices.slice(0, 2).forEach(idx => {
        buttons[idx].classList.add('eliminated');
        buttons[idx].disabled = true;
    });

    gameState.lifelines.fifty--;
    gameState.fiftyUsedOnCurrent = true;
    SoundEngine.playPowerup();
    updateLifelinesUI();
    showToast("✂️ 50/50 used — 2 wrong answers removed!", 'info', '✂️');
}

function useCoffee() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.coffee <= 0) return;

    gameState.lifelines.coffee--;
    gameState.timeLeft = Math.min(gameState.maxTime + 15, gameState.timeLeft + 10);
    updateTimerDisplay();

    // Safely reduce anger in C/WASM without ever dipping below 0
    const currentAnger = Module.ccall("getAnger", "number", [], []);
    if (currentAnger > 0) {
        const reduceBy = Math.min(currentAnger, 35);
        Module.ccall("increaseAnger", "number", ["number"], [-reduceBy]);
        updateCurrentCustomer();
    }

    SoundEngine.playPowerup();
    updateLifelinesUI();
    showToast("☕ Coffee served! +10s & customer calmed!", 'success', '☕');
}

function useSkip() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.skip <= 0) return;

    gameState.lifelines.skip--;
    SoundEngine.playPowerup();
    gameState.currentQuestion++;
    showToast("⏭️ Skipped to a fresh DSA question!", 'info', '⏭️');
    loadQuestion();
}

// ===== LOAD & CHECK QUESTION =====
function loadQuestion() {
    if (!shuffledQuestions.length) shuffleQuestions();

    if (gameState.currentQuestion >= shuffledQuestions.length) {
        gameState.currentQuestion = 0;
        shuffleQuestions();
    }

    const qData = shuffledQuestions[gameState.currentQuestion];
    gameState.fiftyUsedOnCurrent = false;

    document.getElementById('question').textContent = qData.q;
    document.getElementById('question-number').textContent = `Q${gameState.answeredCount + 1}`;
    document.getElementById('topic-badge').textContent = qData.cat;
    document.getElementById('explanation-box').classList.add('hidden');

    const card = document.getElementById('question-card');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = 'bubblePop 0.32s ease';

    const optionsEl = document.getElementById('options');
    optionsEl.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    qData.o.forEach((optText, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
        button.onclick = () => checkAnswer(i, button);
        optionsEl.appendChild(button);
    });

    gameState.isLocked = false;
    updateLifelinesUI();
    startTimer();
}

function showExplanation(text) {
    const box = document.getElementById('explanation-box');
    document.getElementById('explanation-text').textContent = text;
    box.classList.remove('hidden');
}

function checkAnswer(selected, buttonEl) {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (buttonEl.classList.contains('eliminated')) return;

    gameState.isLocked = true;
    clearInterval(gameState.timerInterval);
    updateLifelinesUI();

    const qData = shuffledQuestions[gameState.currentQuestion];
    const correct = qData.a;
    gameState.answeredCount++;

    const allButtons = document.querySelectorAll('.options-grid button');
    allButtons.forEach(btn => { btn.disabled = true; });

    showExplanation(qData.exp);

    if (selected === correct) {
        buttonEl.classList.add('correct');
        gameState.correctCount++;
        gameState.combo++;
        updateComboDisplay();
        showCombo(gameState.combo);

        SoundEngine.playCorrect(gameState.combo);
        addScore(100 + gameState.timeLeft * 4, buttonEl);
        gameState.ticketsSold++;
        document.getElementById('sold').textContent = gameState.ticketsSold;

        triggerServeVisuals();
        Module.ccall("serveCustomer", "number", [], []);
        updateFifoVisualizer('DEQUEUE()', 'dequeue');

        showToast("🎟️ Correct! Ticket printed & customer served!", 'success', '✅');
        launchConfetti(60);

        gameState.currentQuestion++;

        setTimeout(() => {
            const remaining = Module.ccall("getCustomers", "number", [], []);
            if (remaining <= 0) {
                handleQueueCleared();
                return;
            }
            updateQueue();
            updateCurrentCustomer();
            loadQuestion();
        }, CONFIG.ANSWER_DELAY_CORRECT);

    } else {
        buttonEl.classList.add('wrong');
        allButtons[correct].classList.add('correct');

        gameState.combo = 0;
        updateComboDisplay();
        SoundEngine.playWrong();

        const diff = DIFFICULTIES[gameState.difficulty];
        Module.ccall("increaseAnger", "number", ["number"], [diff.angerWrong]);
        const anger = Module.ccall("getAnger", "number", [], []);
        updateCurrentCustomer();

        const isGameOver = deductLife("Wrong answer!");
        if (isGameOver) return;

        if (anger >= 100) {
            setTimeout(() => handleCustomerStormOff(), 800);
        } else {
            gameState.currentQuestion++;
            setTimeout(() => loadQuestion(), CONFIG.ANSWER_DELAY_WRONG);
        }
    }
}

// ===== WAVE CLEAR / GAME OVER / WIN =====
function handleQueueCleared() {
    if (gameState.mode === 'classic') {
        gameWin();
        return;
    }

    // Endless Rush: start next wave!
    gameState.wave++;
    SoundEngine.playWaveClear();
    launchConfetti(110);

    // Reward player between waves: +1 random lifeline & +250 wave clear bonus
    gameState.score += 250;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('wave-label').textContent = `Served (Wave ${gameState.wave})`;

    const keys = ['fifty', 'coffee', 'skip'];
    const gift = pick(keys);
    gameState.lifelines[gift]++;
    const giftName = gift === 'fifty' ? '✂️ 50/50' : gift === 'coffee' ? '☕ Coffee' : '⏭️ Skip';

    showToast(`🌊 Wave ${gameState.wave - 1} Cleared! +250 pts & +1 ${giftName}!`, 'success', '🏆');

    // Re-enqueue 5 fresh customers into the C/WASM circular queue
    Module.ccall("gameInit", null, [], []);
    gameState.customerIdCounter += 5;

    updateQueue(true);
    updateFifoVisualizer('ENQUEUE x5', 'enqueue');
    updateCurrentCustomer();
    loadQuestion();
}

function getAccuracy() {
    if (gameState.answeredCount === 0) return '0%';
    return `${Math.round((gameState.correctCount / gameState.answeredCount) * 100)}%`;
}

function populateEndStats() {
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-tickets').textContent = gameState.ticketsSold;
    document.getElementById('final-combo').textContent = `x${gameState.bestCombo}`;
    document.getElementById('final-accuracy').textContent = getAccuracy();
    document.getElementById('new-record-badge').classList.toggle('hidden', gameState.score === 0 || gameState.score < gameState.highScore);
}

function gameOver(message) {
    clearInterval(gameState.timerInterval);
    gameState.isLocked = true;
    gameState.started = false;

    document.getElementById('overlay-icon').textContent = '💀';
    document.getElementById('overlay-title').textContent = 'Shift Over';
    document.getElementById('overlay-message').textContent = message;
    populateEndStats();
    document.getElementById('game-over-overlay').classList.remove('hidden');
}

function gameWin() {
    clearInterval(gameState.timerInterval);
    gameState.isLocked = true;
    gameState.started = false;

    SoundEngine.playWaveClear();
    launchConfetti(120);
    setTimeout(() => launchConfetti(80), 450);

    document.getElementById('overlay-icon').textContent = '🏆';
    document.getElementById('overlay-title').textContent = 'Shift Complete!';
    document.getElementById('overlay-message').textContent = 'All 5 customers served with DSA mastery!';
    populateEndStats();
    document.getElementById('game-over-overlay').classList.remove('hidden');
}

// ===== START / RESTART / PAUSE =====
function startNewShift() {
    if (!wasmReady) {
        showToast("Game engine is still loading...", 'info', '⏳');
        return;
    }

    document.getElementById('start-overlay').classList.add('hidden');
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('game-over-overlay').classList.add('hidden');

    gameState.started = true;
    gameState.score = 0;
    gameState.ticketsSold = 0;
    gameState.wave = 1;
    gameState.lives = 3;
    gameState.combo = 0;
    gameState.bestCombo = 0;
    gameState.answeredCount = 0;
    gameState.correctCount = 0;
    gameState.currentQuestion = 0;
    gameState.isLocked = false;
    gameState.isPaused = false;
    gameState.customerAppearances = [];
    gameState.customerIdCounter = 5;
    gameState.lifelines = { fifty: 2, coffee: 2, skip: 2 };

    document.getElementById('score').textContent = '0';
    document.getElementById('sold').textContent = '0';
    document.getElementById('high-score').textContent = gameState.highScore;
    document.getElementById('mode-badge').textContent =
        `${gameState.mode === 'endless' ? 'ENDLESS' : 'CLASSIC'} • ${DIFFICULTIES[gameState.difficulty].label}`;
    document.getElementById('wave-label').textContent =
        gameState.mode === 'endless' ? 'Served (Wave 1)' : 'Tickets Sold';

    updateLivesDisplay();
    updateComboDisplay();
    updateLifelinesUI();

    Module.ccall("gameInit", null, [], []);
    shuffleQuestions();
    for (let i = 1; i <= 5; i++) getAppearance(i);

    updateQueue(true);
    updateFifoVisualizer('ENQUEUE x5', 'enqueue');
    updateCurrentCustomer();
    loadQuestion();
    SoundEngine.playBell();
}

function togglePause(forceState) {
    if (!gameState.started) return;
    gameState.isPaused = typeof forceState === 'boolean' ? forceState : !gameState.isPaused;
    document.getElementById('pause-overlay').classList.toggle('hidden', !gameState.isPaused);
}

function openModeMenu() {
    clearInterval(gameState.timerInterval);
    gameState.started = false;
    gameState.isPaused = false;
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('game-over-overlay').classList.add('hidden');
    document.getElementById('start-overlay').classList.remove('hidden');
}

// ===== UI EVENT WIRING =====
document.getElementById('mode-choices').addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    document.querySelectorAll('#mode-choices .choice-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.mode = btn.dataset.mode;
});

document.getElementById('diff-choices').addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    document.querySelectorAll('#diff-choices .choice-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.difficulty = btn.dataset.diff;
});

document.getElementById('btn-start-game').addEventListener('click', startNewShift);
document.getElementById('btn-restart').addEventListener('click', startNewShift);
document.getElementById('btn-pause').addEventListener('click', () => togglePause());
document.getElementById('btn-resume').addEventListener('click', () => togglePause(false));
document.getElementById('btn-menu').addEventListener('click', openModeMenu);
document.getElementById('btn-pause-menu').addEventListener('click', openModeMenu);
document.getElementById('btn-gameover-menu').addEventListener('click', openModeMenu);

document.getElementById('btn-sound').addEventListener('click', () => {
    const on = SoundEngine.toggle();
    document.getElementById('btn-sound').classList.toggle('muted', !on);
    document.getElementById('icon-sound-on').classList.toggle('hidden', !on);
    document.getElementById('icon-sound-off').classList.toggle('hidden', on);
    showToast(on ? '🔊 Sound Effects On' : '🔇 Sound Muted', 'info', on ? '🔊' : '🔇');
});

document.getElementById('btn-bell').addEventListener('click', () => {
    SoundEngine.playBell();
    const bellProp = document.getElementById('desk-bell-prop');
    if (bellProp) {
        bellProp.classList.remove('ringing');
        void bellProp.offsetWidth;
        bellProp.classList.add('ringing');
    }
    if (gameState.started) {
        const app = getAppearance(getActiveCustomerId());
        document.getElementById('speech-text').textContent = `${app.name}: "Yes! Right here at the counter!"`;
    }
});

document.getElementById('lifeline-5050').addEventListener('click', useFiftyFifty);
document.getElementById('lifeline-coffee').addEventListener('click', useCoffee);
document.getElementById('lifeline-skip').addEventListener('click', useSkip);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (!gameState.started) return;
    const key = e.key.toLowerCase();

    if (key === ' ' || key === 'p') {
        e.preventDefault();
        togglePause();
        return;
    }
    if (key === 'm') {
        document.getElementById('btn-sound').click();
        return;
    }
    if (gameState.isPaused || gameState.isLocked) return;

    const optionMap = { '1': 0, 'a': 0, '2': 1, 'b': 1, '3': 2, 'c': 2, '4': 3, 'd': 3 };
    if (key in optionMap && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const idx = optionMap[key];
        const btn = document.querySelectorAll('.options-grid button')[idx];
        if (btn && !btn.disabled) checkAnswer(idx, btn);
        return;
    }

    if (key === 'h') useFiftyFifty();
    if (key === 'g') useCoffee();
    if (key === 's') useSkip();
});

// ===== WASM MODULE INIT =====
var Module = {
    onRuntimeInitialized: function() {
        wasmReady = true;
        console.log("🎟️ Ticket Counter WASM Engine Loaded!");

        Module.ccall("gameInit", null, [], []);
        shuffleQuestions();
        for (let i = 1; i <= 5; i++) getAppearance(i);

        document.getElementById('high-score').textContent = gameState.highScore;
        updateLivesDisplay();
        updateQueue(false);
        updateCurrentCustomer();
        document.getElementById('status').textContent = '✅ C/WASM FIFO Engine Ready';
    }
};
