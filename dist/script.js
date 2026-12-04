/* =====================================================
   TICKET COUNTER — INTERACTIVE 60FPS GAME ENGINE
   ===================================================== */

const DIFFICULTIES = {
    chill:  { time: 40, angerWrong: 20, angerTimeout: 25, label: 'CHILL' },
    normal: { time: 25, angerWrong: 34, angerTimeout: 35, label: 'NORMAL' },
    speed:  { time: 15, angerWrong: 50, angerTimeout: 50, label: 'RUSH' },
};

const CONFIG = {
    COMBO_THRESHOLD: 3,
    TOAST_DURATION: 2600,
    ANSWER_DELAY_CORRECT: 1300,
    ANSWER_DELAY_WRONG: 1750,
    STORAGE_KEY: 'ticket_counter_dsa_best_v2',
    LIFETIME_KEY: 'ticket_counter_dsa_lifetime_v1',
};

// ===== MULTI-FORMAT DSA SYLLABUS CHALLENGE BANK =====
// type: 'mcq' | 'code' | 'sequence'
const ALL_CHALLENGES = [
    // --- INTERACTIVE SEQUENCE TRACE CHALLENGES ---
    {
        type: 'sequence',
        cat: 'QUEUES & STACKS',
        q: 'Trace the FIFO Queue operations below. Click the elements remaining in the Queue from FRONT to REAR:',
        code: 'enqueue(10); enqueue(25);\ndequeue();   enqueue(40);\nenqueue(55); dequeue();',
        pool: ['10', '25', '40', '55'],
        answerSeq: ['40', '55'],
        exp: '10 is dequeued first, then 25 is dequeued next, leaving [40, 55] from FRONT to REAR.'
    },
    {
        type: 'sequence',
        cat: 'QUEUES & STACKS',
        q: 'Trace the Stack operations below. Click the elements in the EXACT order they get POPPED:',
        code: 'push("A"); push("B");\nprint(pop());\npush("C"); push("D");\nprint(pop()); print(pop()); print(pop());',
        pool: ['A', 'B', 'C', 'D'],
        answerSeq: ['B', 'D', 'C', 'A'],
        exp: 'LIFO always pops the top item: B pops first, then D, then C, and finally A at the bottom.'
    },
    {
        type: 'sequence',
        cat: 'TREES & BST',
        q: 'Click the Inorder Traversal (Left → Root → Right) of this Binary Search Tree:',
        code: '      [ 15 ]\n     /      \\\n  [ 8 ]    [ 22 ]\n  /   \\\n[ 4 ] [ 11 ]',
        pool: ['4', '8', '11', '15', '22'],
        answerSeq: ['4', '8', '11', '15', '22'],
        exp: 'Inorder traversal on any valid BST always visits keys in ascending sorted order: 4 → 8 → 11 → 15 → 22.'
    },
    {
        type: 'sequence',
        cat: 'TREES & BST',
        q: 'Click the Preorder Traversal (Root → Left → Right) of this Binary Tree:',
        code: '      [ 10 ]\n     /      \\\n  [ 5 ]    [ 20 ]\n  /   \\\n[ 2 ] [ 7 ]',
        pool: ['2', '5', '7', '10', '20'],
        answerSeq: ['10', '5', '2', '7', '20'],
        exp: 'Preorder visits the Root first (10), then recursively traverses Left (5 → 2 → 7), then Right (20).'
    },
    {
        type: 'sequence',
        cat: 'GRAPHS',
        q: 'Starting BFS (Queue) from node A (visiting neighbors alphabetically), click the visit order:',
        code: 'Edges:\nA — B, C\nB — D\nC — E',
        pool: ['A', 'B', 'C', 'D', 'E'],
        answerSeq: ['A', 'B', 'C', 'D', 'E'],
        exp: 'BFS explores level by level using a Queue: A (level 0), then B and C (level 1), then D and E (level 2).'
    },
    {
        type: 'sequence',
        cat: 'SORTING',
        q: 'Selection Sort places the smallest element at the front each pass. Click the array state after PASS 2:',
        code: 'Initial: [ 29, 10, 14, 37 ]\nPass 1 swaps 29 and 10 -> [ 10, 29, 14, 37 ]',
        pool: ['10', '14', '29', '37'],
        answerSeq: ['10', '14', '29', '37'],
        exp: 'In Pass 2, the minimum of [29, 14, 37] is 14, which swaps with 29 → [10, 14, 29, 37].'
    },

    // --- CODE TRACE CHALLENGES ---
    {
        type: 'code',
        cat: 'HASHING & COMPLEXITY',
        q: 'What is the time complexity of this loop?',
        code: 'for (int i = 1; i < n; i = i * 2) {\n    sum += arr[i];\n}',
        o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        a: 1,
        exp: 'Doubling i each iteration reaches n in log₂(n) steps → O(log n).'
    },
    {
        type: 'code',
        cat: 'QUEUES & STACKS',
        q: 'In this circular queue snippet, what does the expression compute?',
        code: 'if ((rear + 1) % MAX_CUSTOMERS == front)\n    return 0;',
        o: ['Queue is empty', 'Queue is full (Overflow)', 'Queue has 1 item', 'Reset front pointer'],
        a: 1,
        exp: 'When advancing rear modulo capacity collides with front, the circular buffer has no free slot left.'
    },
    {
        type: 'code',
        cat: 'LINKED LISTS',
        q: 'What does this C snippet perform on a Singly Linked List?',
        code: 'Node* temp = head;\nhead = head->next;\nfree(temp);',
        o: ['Insert at tail', 'Delete the first (head) node', 'Reverse the list', 'Find middle node'],
        a: 1,
        exp: 'Saving head, shifting head to head->next, and freeing temp deletes the front node in O(1) time.'
    },
    {
        type: 'code',
        cat: 'ARRAYS & SEARCHING',
        q: 'Why is mid computed this way in Binary Search?',
        code: 'int mid = low + (high - low) / 2;',
        o: ['Makes it O(1)', 'Prevents integer overflow', 'Works on unsorted arrays', 'Avoids recursion'],
        a: 1,
        exp: '(low + high) can overflow 32-bit int when both are large; low + (high - low)/2 stays safe.'
    },
    {
        type: 'code',
        cat: 'HASHING & COMPLEXITY',
        q: 'What is the overall time complexity of this nested loop?',
        code: 'for (int i = 0; i < n; i++)\n  for (int j = 0; j < n; j *= 2) { ... }',
        o: ['O(n)', 'O(n²)', 'O(n log n)', 'Wait — infinite loop!'],
        a: 3,
        exp: 'Watch closely! j starts at 0, so j *= 2 stays 0 forever — an infinite loop bug!'
    },

    // --- CONCEPTUAL DSA CHALLENGES ---
    {
        type: 'mcq',
        cat: 'QUEUES & STACKS',
        q: 'Which data structure follows the FIFO (First-In, First-Out) principle?',
        o: ['Stack', 'Queue', 'Tree', 'Graph'],
        a: 1,
        exp: 'A Queue serves elements in arrival order (FIFO) — just like this ticket counter.'
    },
    {
        type: 'mcq',
        cat: 'QUEUES & STACKS',
        q: 'Which data structure follows the LIFO (Last-In, First-Out) principle?',
        o: ['Queue', 'Array', 'Stack', 'Linked List'],
        a: 2,
        exp: 'A Stack pushes and pops at the same top end (Last-In, First-Out).'
    },
    {
        type: 'mcq',
        cat: 'QUEUES & STACKS',
        q: 'Which data structure is primarily used to evaluate Postfix (Reverse Polish) expressions?',
        o: ['Queue', 'Stack', 'Binary Tree', 'Hash Table'],
        a: 1,
        exp: 'Operands are pushed onto a Stack; operators pop the top two operands and push the result.'
    },
    {
        type: 'mcq',
        cat: 'QUEUES & STACKS',
        q: 'What is a Deque (Double-Ended Queue)?',
        o: ['Queue with double memory', 'Insertion & deletion allowed at both ends', 'Queue using two heaps', 'Static array'],
        a: 1,
        exp: 'A Deque supports O(1) push and pop operations at both front and rear.'
    },
    {
        type: 'mcq',
        cat: 'QUEUES & STACKS',
        q: 'How is a Priority Queue most efficiently implemented?',
        o: ['Unsorted Array', 'Sorted Linked List', 'Binary Heap', 'Stack'],
        a: 2,
        exp: 'A Binary Heap provides O(log n) insertion and extract-max/min with O(1) peek.'
    },
    {
        type: 'mcq',
        cat: 'LINKED LISTS',
        q: 'Which algorithm detects a cycle in a Linked List using O(1) extra space?',
        o: ['Dijkstra’s Algorithm', 'Floyd’s Tortoise & Hare', 'Binary Search', 'Kadane’s Algorithm'],
        a: 1,
        exp: 'Slow (1 step) and fast (2 steps) pointers are guaranteed to collide if a cycle exists.'
    },
    {
        type: 'mcq',
        cat: 'LINKED LISTS',
        q: 'What is the time complexity to insert a node at the head of a Singly Linked List?',
        o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        a: 0,
        exp: 'Updating newNode->next = head and head = newNode takes constant O(1) time.'
    },
    {
        type: 'mcq',
        cat: 'LINKED LISTS',
        q: 'What is a primary disadvantage of a Linked List compared to an Array?',
        o: ['Fixed size', 'No O(1) random index access', 'Cannot store structs', 'Slow head deletion'],
        a: 1,
        exp: 'Finding the k-th node requires sequential traversal from head in O(n) time.'
    },
    {
        type: 'mcq',
        cat: 'ARRAYS & SEARCHING',
        q: 'What is the prerequisite condition for applying Binary Search on an array?',
        o: ['Even length', 'Elements must be sorted', 'Unique values only', 'Heap allocation'],
        a: 1,
        exp: 'Binary Search can discard half the array each step only because it is sorted.'
    },
    {
        type: 'mcq',
        cat: 'SORTING',
        q: 'What is the average and worst-case time complexity of Merge Sort?',
        o: ['O(n²)', 'O(n log n)', 'O(log n)', 'O(n)'],
        a: 1,
        exp: 'Merge Sort always halves the array (log n levels) and merges linearly (n) → O(n log n).'
    },
    {
        type: 'mcq',
        cat: 'SORTING',
        q: 'What is the worst-case time complexity of Quick Sort?',
        o: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
        a: 1,
        exp: 'Repeatedly picking an extreme pivot produces unbalanced partitions → O(n²).'
    },
    {
        type: 'mcq',
        cat: 'SORTING',
        q: 'Which sorting algorithm performs near O(n) on an already almost-sorted array?',
        o: ['Selection Sort', 'Insertion Sort', 'Heap Sort', 'Merge Sort'],
        a: 1,
        exp: 'Insertion Sort skips inner shifts whenever elements are already in order.'
    },
    {
        type: 'mcq',
        cat: 'SORTING',
        q: 'Which of the following sorting algorithms is non-comparison based?',
        o: ['Merge Sort', 'Quick Sort', 'Radix Sort', 'Heap Sort'],
        a: 2,
        exp: 'Radix Sort distributes items digit-by-digit into buckets instead of comparing pairs.'
    },
    {
        type: 'mcq',
        cat: 'TREES & BST',
        q: 'What is the allowed balance factor for any node in a valid AVL Tree?',
        o: ['0 only', '-1, 0, or 1', '-2 to 2', 'Any positive integer'],
        a: 1,
        exp: 'AVL rotations restore height balance whenever |height(left) - height(right)| exceeds 1.'
    },
    {
        type: 'mcq',
        cat: 'TREES & BST',
        q: 'What is the worst-case search time complexity in a skewed (unbalanced) BST?',
        o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        a: 2,
        exp: 'A skewed BST degenerates into a Linked List of height n.'
    },
    {
        type: 'mcq',
        cat: 'TREES & BST',
        q: 'In a Max-Heap, where is the largest element always stored?',
        o: ['Leftmost leaf', 'Rightmost leaf', 'Root node', 'Last level center'],
        a: 2,
        exp: 'Every parent ≥ its children, forcing the global maximum to sit at the root.'
    },
    {
        type: 'mcq',
        cat: 'GRAPHS',
        q: 'Which algorithm finds shortest paths from one source in a non-negative weighted graph?',
        o: ['Kruskal’s Algorithm', 'Dijkstra’s Algorithm', 'Prim’s Algorithm', 'Tarjan’s Algorithm'],
        a: 1,
        exp: 'Dijkstra greedily finalizes the closest unvisited node using a Min-Priority Queue.'
    },
    {
        type: 'mcq',
        cat: 'GRAPHS',
        q: 'Which two algorithms compute a Minimum Spanning Tree (MST)?',
        o: ['Dijkstra & Bellman-Ford', 'Prim’s & Kruskal’s', 'BFS & DFS', 'Floyd & Johnson'],
        a: 1,
        exp: 'Prim grows an MST from a starting node; Kruskal sorts edges using Union-Find.'
    },
    {
        type: 'mcq',
        cat: 'GRAPHS',
        q: 'Topological Sorting is possible only on which type of graph?',
        o: ['Undirected Cyclic Graph', 'Directed Acyclic Graph (DAG)', 'Complete Graph', 'Bipartite Graph'],
        a: 1,
        exp: 'Directed cycles have circular dependencies, so topological order requires a DAG.'
    },
    {
        type: 'mcq',
        cat: 'GRAPHS',
        q: 'What is the space complexity of an Adjacency Matrix for V vertices?',
        o: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E²)'],
        a: 2,
        exp: 'An Adjacency Matrix stores a V × V table regardless of edge count.'
    },
    {
        type: 'mcq',
        cat: 'HASHING & COMPLEXITY',
        q: 'Which collision resolution method stores colliding keys in a Linked List at the bucket?',
        o: ['Linear Probing', 'Quadratic Probing', 'Separate Chaining', 'Double Hashing'],
        a: 2,
        exp: 'Separate Chaining hangs a dynamic bucket list off each hash table slot.'
    },
    {
        type: 'mcq',
        cat: 'HASHING & COMPLEXITY',
        q: 'What is the average-case lookup time complexity of a well-sized Hash Table?',
        o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        a: 0,
        exp: 'A uniform hash function jumps directly to the bucket in constant O(1) expected time.'
    },
    {
        type: 'mcq',
        cat: 'HASHING & COMPLEXITY',
        q: 'Which asymptotic notation represents the tight bound (both upper and lower)?',
        o: ['Big-O (O)', 'Big-Omega (Ω)', 'Big-Theta (Θ)', 'Little-o (o)'],
        a: 2,
        exp: 'Big-Theta (Θ) sandwiches an algorithm between matching upper and lower bounds.'
    },
];

// ===== WEB AUDIO SYNTHESIZER =====
const SoundEngine = (() => {
    let ctx = null;
    let enabled = true;

    function getCtx() {
        if (!enabled) return null;
        if (!ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
    }

    function tone(freq, duration, type = 'sine', volume = 0.11, delay = 0) {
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
        playClick() { tone(620, 0.05, 'triangle', 0.06, 0); },
        playCorrect(combo = 1) {
            const boost = Math.min(combo, 6) * 26;
            tone(523.25 + boost, 0.14, 'triangle', 0.13, 0);
            tone(659.25 + boost, 0.16, 'triangle', 0.13, 0.07);
            tone(783.99 + boost, 0.24, 'triangle', 0.14, 0.14);
        },
        playWrong() {
            tone(185, 0.18, 'sawtooth', 0.09, 0);
            tone(140, 0.25, 'sawtooth', 0.09, 0.12);
        },
        playTick() { tone(880, 0.045, 'sine', 0.05, 0); },
        playBell() {
            tone(1318.5, 0.45, 'sine', 0.13, 0);
            tone(2637.0, 0.35, 'sine', 0.05, 0);
        },
        playPowerup() {
            tone(587.33, 0.1, 'sine', 0.11, 0);
            tone(880.0, 0.16, 'sine', 0.12, 0.08);
        },
        playEspresso() {
            tone(440, 0.09, 'sine', 0.1, 0);
            tone(554.37, 0.1, 'sine', 0.1, 0.07);
            tone(659.25, 0.16, 'triangle', 0.12, 0.14);
        },
        playCashRegister() {
            tone(1567.98, 0.12, 'triangle', 0.11, 0);
            tone(2093.0, 0.3, 'sine', 0.12, 0.08);
        },
        playWaveClear() {
            [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => tone(f, 0.22, 'triangle', 0.13, idx * 0.09));
        },
        playGameOver() {
            [392, 349.23, 311.13, 261.63].forEach((f, idx) => tone(f, 0.24, 'triangle', 0.12, idx * 0.14));
        },
    };
})();

// ===== APPEARANCE & STATE =====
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
    "Show me your DSA skills!",
    "Take your time, I'm patient.",
    "One window seat ticket please!",
    "Ready when you are!",
];

let wasmReady = false;
let hallScene = null;
let shuffledChallenges = [];

let gameState = {
    mode: 'endless',
    topic: 'all',
    difficulty: 'normal',
    started: false,
    score: 0,
    highScore: Number(localStorage.getItem(CONFIG.STORAGE_KEY) || 0),
    lifetimeServed: Number(localStorage.getItem(CONFIG.LIFETIME_KEY) || 0),
    ticketsSold: 0,
    wave: 1,
    lives: 3,
    combo: 0,
    bestCombo: 0,
    answeredCount: 0,
    correctCount: 0,
    currentIndex: 0,
    timeLeft: 25,
    maxTime: 25,
    timerInterval: null,
    isLocked: false,
    isPaused: false,
    customerAppearances: [],
    customerIdCounter: 5,
    lifelines: { fifty: 2, coffee: 2, skip: 2 },
    hintUsedOnCurrent: false,
    seqPicked: [], // array of { poolIdx, value }
};

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function shuffleChallenges() {
    const topicCats = {
        linear: ['QUEUES & STACKS', 'LINKED LISTS'],
        nonlinear: ['TREES & BST', 'GRAPHS'],
        algo: ['SORTING', 'ARRAYS & SEARCHING', 'HASHING & COMPLEXITY'],
    };
    const allowed = topicCats[gameState.topic];
    shuffledChallenges = allowed
        ? ALL_CHALLENGES.filter(c => allowed.includes(c.cat))
        : [...ALL_CHALLENGES];
    for (let i = shuffledChallenges.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledChallenges[i], shuffledChallenges[j]] = [shuffledChallenges[j], shuffledChallenges[i]];
    }
}

function getCareerRank(total) {
    if (total >= 70) return { icon: '👑', title: 'DSA Grandmaster' };
    if (total >= 35) return { icon: '🏛️', title: 'Queue Architect' };
    if (total >= 15) return { icon: '⚡', title: 'Senior Dispatcher' };
    if (total >= 5)  return { icon: '🎟️', title: 'Junior Cashier' };
    return { icon: '🎖️', title: 'Trainee Clerk' };
}

function updateCareerRankUI() {
    const rank = getCareerRank(gameState.lifetimeServed);
    const iconEl = document.getElementById('career-rank-icon');
    const textEl = document.getElementById('career-rank-text');
    if (iconEl) iconEl.textContent = rank.icon;
    if (textEl) textEl.textContent = `${rank.title} • ${gameState.lifetimeServed} Lifetime Served`;
}

function generateAppearance(id) {
    const isVip = id % 4 === 0;
    return {
        id,
        isVip,
        hasBag: !isVip && Math.random() < 0.45,
        name: CUSTOMER_NAMES[(id - 1) % CUSTOMER_NAMES.length],
        hairColor: pick(HAIR_COLORS),
        hairStyle: pick(HAIR_STYLES),
        skinTone: pick(SKIN_TONES),
        shirtColor: isVip ? 'shirt-gold' : pick(SHIRT_COLORS),
        accessory: isVip ? 'acc-shades' : pick(ACCESSORIES),
        speech: isVip ? "VIP Priority! Serve me fast for 2x points!" : pick(SPEECH_LINES),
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

function getQueuedAppearances() {
    if (!wasmReady) return [];
    const total = Module.ccall("getCustomers", "number", [], []);
    const list = [];
    for (let i = 0; i < total; i++) {
        const customerId = gameState.customerIdCounter - total + i + 1;
        list.push(getAppearance(customerId > 0 ? customerId : i + 1));
    }
    return list;
}

function getActiveCustomerId() {
    if (!wasmReady) return 1;
    const total = Module.ccall("getCustomers", "number", [], []);
    const id = gameState.customerIdCounter - total + 1;
    return id > 0 ? id : 1;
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

function launchConfetti(amount = 65) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#fbbf24', '#22c55e', '#38bdf8', '#a78bfa', '#f472b6', '#ffffff'];
    for (let i = 0; i < amount; i++) {
        confettiPieces.push({
            x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 280,
            y: window.innerHeight * 0.42,
            vx: (Math.random() - 0.5) * 15,
            vy: -Math.random() * 16 - 4,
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
    if (alive) requestAnimationFrame(animateConfetti);
    else {
        confettiAnimating = false;
        confettiPieces = [];
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

function showCombo(combo) {
    if (combo < CONFIG.COMBO_THRESHOLD) return;
    const popup = document.getElementById('combo-popup');
    popup.textContent = combo >= CONFIG.COMBO_THRESHOLD ? `🔥 x${combo} FEVER!` : `🔥 x${combo}`;
    popup.classList.remove('hidden', 'show');
    void popup.offsetWidth;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 1050);
}

function screenShake() {
    document.body.classList.add('screen-shake');
    setTimeout(() => document.body.classList.remove('screen-shake'), 400);
}

// ===== SCENE & QUEUE SYNC =====
function updateFifoVisualizer(opText = 'READY', opClass = '') {
    if (!wasmReady) return;
    const list = getQueuedAppearances();
    const track = document.getElementById('fifo-track');
    const opBadge = document.getElementById('fifo-op');
    if (opBadge) {
        opBadge.textContent = opText;
        opBadge.className = `fifo-op ${opClass}`.trim();
    }
    if (!track) return;
    track.innerHTML = '';

    if (list.length === 0) {
        track.innerHTML = '<span class="fifo-arrow">EMPTY QUEUE (front == rear)</span>';
        return;
    }

    list.forEach((app, i) => {
        const node = document.createElement('div');
        node.className = 'fifo-node' + (i === 0 ? ' front' : '');
        const ptrLabel = i === 0 ? 'FRONT' : (i === list.length - 1 ? 'REAR' : `#${i + 1}`);
        node.innerHTML = `
            <span class="fifo-node-ptr">${ptrLabel}</span>
            <span class="fifo-node-id">${app.isVip ? '👑' : ''}${app.name.slice(0, 6)}</span>
        `;
        track.appendChild(node);
        if (i < list.length - 1) {
            const arrow = document.createElement('span');
            arrow.className = 'fifo-arrow';
            arrow.textContent = '→';
            track.appendChild(arrow);
        }
    });
}

function syncVisualQueue(isNewWave = false) {
    if (!wasmReady) return;
    const list = getQueuedAppearances();
    const anger = Module.ccall("getAnger", "number", [], []);
    if (hallScene) {
        hallScene.setNowServing(gameState.ticketsSold + 1);
        hallScene.syncQueue(list, anger, isNewWave);
    }
    updateFifoVisualizer();
}

function updateCurrentCustomer() {
    if (!wasmReady) return;
    const total = Module.ccall("getCustomers", "number", [], []);
    if (total <= 0) return;

    const anger = Module.ccall("getAnger", "number", [], []);
    const patience = Math.max(0, 100 - anger);
    const appearance = getAppearance(getActiveCustomerId());

    if (hallScene) hallScene.setActivePatience(patience);

    document.getElementById('customer-name').textContent = appearance.name;
    document.getElementById('vip-tag').classList.toggle('hidden', !appearance.isVip);
    document.getElementById('customer-reward').textContent =
        appearance.isVip ? 'Reward: 2x VIP Bonus' : 'Reward: +100 base';

    document.getElementById('speech-text').textContent =
        patience > 65 ? `"${appearance.speech}"` :
        patience > 35 ? '"Hurry up, my patience is dropping!"' :
        patience > 10 ? '"This queue is taking way too long!"' :
        '"I am about to walk out!! 😡"';

    const fill = document.getElementById('anger-fill');
    fill.style.width = `${patience}%`;
    fill.style.background =
        patience > 60 ? 'linear-gradient(90deg, #22c55e, #4ade80)' :
        patience > 30 ? 'linear-gradient(90deg, #eab308, #facc15)' :
        'linear-gradient(90deg, #dc2626, #ef4444)';

    const valEl = document.getElementById('anger-value');
    valEl.textContent = `${patience}%`;
    valEl.style.color = patience > 60 ? '#22c55e' : patience > 30 ? '#eab308' : '#ef4444';

    document.getElementById('anger-emoji').textContent =
        patience > 80 ? '😊' :
        patience > 60 ? '🙂' :
        patience > 40 ? '😐' :
        patience > 20 ? '😠' :
        patience > 5 ? '🤬' : '💀';
}

// ===== TIMER & LIVE PATIENCE PRESSURE =====
function startTimer() {
    const diff = DIFFICULTIES[gameState.difficulty];
    const waveReduction = gameState.mode === 'endless' ? Math.min((gameState.wave - 1) * 2, 8) : 0;
    gameState.maxTime = Math.max(10, diff.time - waveReduction);
    gameState.timeLeft = gameState.maxTime;
    updateTimerDisplay();

    if (gameState.timerInterval) clearInterval(gameState.timerInterval);

    gameState.timerInterval = setInterval(() => {
        if (!gameState.started || gameState.isPaused || gameState.isLocked) return;

        gameState.timeLeft--;
        updateTimerDisplay();

        // Live impatience tick when half the timer has elapsed
        if (gameState.timeLeft > 0 && gameState.timeLeft <= Math.floor(gameState.maxTime * 0.5) && gameState.timeLeft % 3 === 0) {
            const curAnger = Module.ccall("getAnger", "number", [], []);
            if (curAnger < 85) {
                Module.ccall("increaseAnger", "number", ["number"], [4]);
                updateCurrentCustomer();
            }
        }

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

    if (hallScene) hallScene.triggerWrong();
    Module.ccall("increaseAnger", "number", ["number"], [diff.angerTimeout]);
    const anger = Module.ccall("getAnger", "number", [], []);
    updateCurrentCustomer();

    const isGameOver = deductLife("Time's up!");
    if (isGameOver) return;

    if (anger >= 100) {
        handleCustomerStormOff();
    } else {
        gameState.currentIndex++;
        setTimeout(() => loadChallenge(), 950);
    }
}

// ===== LIVES & STORM OFF =====
function updateLivesDisplay() {
    const livesEl = document.getElementById('lives');
    if (!livesEl) return;
    livesEl.innerHTML = '';
    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('span');
        heart.className = i < gameState.lives ? 'heart' : 'heart lost';
        heart.textContent = i < gameState.lives ? '❤️' : '🖤';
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
        setTimeout(() => gameOver(`You lost all your lives! (${reason})`), 650);
        return true;
    }

    showToast(`💔 ${reason} (${gameState.lives} ${gameState.lives === 1 ? 'life' : 'lives'} left)`, 'error', '💔');
    return false;
}

function handleCustomerStormOff() {
    if (hallScene) hallScene.triggerStormOff();
    Module.ccall("serveCustomer", "number", [], []);
    updateFifoVisualizer('DEQUEUE (LEFT!)', 'dequeue');

    setTimeout(() => {
        const remaining = Module.ccall("getCustomers", "number", [], []);
        if (remaining <= 0) {
            handleQueueCleared();
            return;
        }
        syncVisualQueue();
        updateCurrentCustomer();
        gameState.currentIndex++;
        loadChallenge();
    }, 700);
}

// ===== SCORE, FEVER MODE & LIFELINES =====
function addScore(points, sourceEl) {
    const feverActive = gameState.combo >= CONFIG.COMBO_THRESHOLD;
    const streakMult = Math.max(1, 1 + Math.floor(gameState.combo / 2));
    const appearance = getAppearance(getActiveCustomerId());
    const vipMult = appearance.isVip ? 2 : 1;
    const feverBonus = feverActive ? 2 : 1;
    const total = points * streakMult * vipMult * feverBonus;
    gameState.score += total;

    const scoreEl = document.getElementById('score');
    scoreEl.textContent = gameState.score;
    scoreEl.classList.remove('score-pop');
    void scoreEl.offsetWidth;
    scoreEl.classList.add('score-pop');

    const label = `+${total}${appearance.isVip ? ' 👑' : ''}${feverActive ? ' 🔥' : ''}`;
    showFloatingScore(label, sourceEl);
    if (hallScene) hallScene.triggerServe(label);

    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        localStorage.setItem(CONFIG.STORAGE_KEY, String(gameState.highScore));
        document.getElementById('high-score').textContent = gameState.highScore;
    }
    return label;
}

function updateComboDisplay() {
    const comboEl = document.getElementById('combo');
    const isFever = gameState.combo >= CONFIG.COMBO_THRESHOLD;
    comboEl.textContent = `x${gameState.combo}`;
    comboEl.style.color = isFever ? '#fbbf24' : '';
    comboEl.style.textShadow = isFever ? '0 0 12px rgba(251,191,36,0.55)' : '';

    const meterFill = document.getElementById('fever-meter-fill');
    if (meterFill) {
        const pct = Math.min(100, (gameState.combo / CONFIG.COMBO_THRESHOLD) * 100);
        meterFill.style.width = `${pct}%`;
    }

    document.getElementById('fever-badge').classList.toggle('hidden', !isFever);
    if (hallScene) hallScene.setFever(isFever);

    if (gameState.combo > gameState.bestCombo) {
        gameState.bestCombo = gameState.combo;
    }
}

function updateLifelinesUI() {
    document.getElementById('count-5050').textContent = gameState.lifelines.fifty;
    document.getElementById('count-coffee').textContent = gameState.lifelines.coffee;
    document.getElementById('count-skip').textContent = gameState.lifelines.skip;

    document.getElementById('lifeline-5050').disabled = gameState.lifelines.fifty <= 0 || gameState.hintUsedOnCurrent || gameState.isLocked;
    document.getElementById('lifeline-coffee').disabled = gameState.lifelines.coffee <= 0 || gameState.isLocked;
    document.getElementById('lifeline-skip').disabled = gameState.lifelines.skip <= 0 || gameState.isLocked;
}

function useFiftyFifty() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.fifty <= 0 || gameState.hintUsedOnCurrent) return;

    const ch = shuffledChallenges[gameState.currentIndex];
    gameState.lifelines.fifty--;
    gameState.hintUsedOnCurrent = true;
    SoundEngine.playPowerup();

    if (ch.type === 'sequence') {
        // Auto-place the next expected element into the tray as a smart hint!
        const nextIndex = gameState.seqPicked.length;
        if (nextIndex < ch.answerSeq.length) {
            const targetVal = ch.answerSeq[nextIndex];
            const poolBtns = Array.from(document.querySelectorAll('#seq-pool .seq-tile'));
            const match = poolBtns.find(b => !b.disabled && b.dataset.val === targetVal);
            if (match) match.click();
        }
        showToast("✂️ Hint placed the next element in your sequence!", 'info', '✂️');
    } else {
        const buttons = Array.from(document.querySelectorAll('.options-grid button'));
        const wrongIndices = [0, 1, 2, 3].filter(idx => idx !== ch.a);
        for (let i = wrongIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
        }
        wrongIndices.slice(0, 2).forEach(idx => {
            buttons[idx].classList.add('eliminated');
            buttons[idx].disabled = true;
        });
        showToast("✂️ 50/50 eliminated 2 wrong options!", 'info', '✂️');
    }

    updateLifelinesUI();
}

function useCoffee() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.coffee <= 0) return;

    gameState.lifelines.coffee--;
    gameState.timeLeft = Math.min(gameState.maxTime + 15, gameState.timeLeft + 10);
    updateTimerDisplay();

    const currentAnger = Module.ccall("getAnger", "number", [], []);
    if (currentAnger > 0) {
        const reduceBy = Math.min(currentAnger, 35);
        Module.ccall("increaseAnger", "number", ["number"], [-reduceBy]);
        updateCurrentCustomer();
    }

    SoundEngine.playEspresso();
    if (hallScene) hallScene.giveActiveCoffee();
    updateLifelinesUI();
    showToast("☕ Espresso served! +10s & customer calmed!", 'success', '☕');
}

function useSkip() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (gameState.lifelines.skip <= 0) return;

    gameState.lifelines.skip--;
    SoundEngine.playPowerup();
    gameState.currentIndex++;
    showToast("⏭️ Skipped to a fresh challenge!", 'info', '⏭️');
    loadChallenge();
}

// ===== LOAD & INTERACTIVE CHALLENGE RENDERING =====
function loadChallenge() {
    if (!shuffledChallenges.length) shuffleChallenges();
    if (gameState.currentIndex >= shuffledChallenges.length) {
        gameState.currentIndex = 0;
        shuffleChallenges();
    }

    const ch = shuffledChallenges[gameState.currentIndex];
    gameState.hintUsedOnCurrent = false;
    gameState.seqPicked = [];

    document.getElementById('question').textContent = ch.q;
    document.getElementById('question-number').textContent = `Q${gameState.answeredCount + 1}`;
    document.getElementById('topic-badge').textContent = ch.cat;
    document.getElementById('type-badge').textContent =
        ch.type === 'sequence' ? 'INTERACTIVE TRACE' :
        ch.type === 'code' ? 'CODE TRACE' : 'CONCEPT';

    const codeEl = document.getElementById('code-snippet');
    if (ch.code) {
        codeEl.querySelector('code').textContent = ch.code;
        codeEl.classList.remove('hidden');
    } else {
        codeEl.classList.add('hidden');
    }

    document.getElementById('explanation-box').classList.add('hidden');

    const optionsEl = document.getElementById('options');
    const seqBuilder = document.getElementById('sequence-builder');

    if (ch.type === 'sequence') {
        optionsEl.classList.add('hidden');
        seqBuilder.classList.remove('hidden');
        renderSequenceBuilder(ch);
        document.getElementById('q-progress').textContent = 'Click tiles in order • H / G / S';
    } else {
        seqBuilder.classList.add('hidden');
        optionsEl.classList.remove('hidden');
        optionsEl.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        ch.o.forEach((optText, i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
            button.onclick = () => checkMcqAnswer(i, button);
            optionsEl.appendChild(button);
        });
        document.getElementById('q-progress').textContent = 'Keys: 1-4 / A-D • H / G / S';
    }

    gameState.isLocked = false;
    updateLifelinesUI();
    startTimer();
}

function renderSequenceBuilder(ch) {
    const tray = document.getElementById('seq-tray');
    const pool = document.getElementById('seq-pool');
    const submitBtn = document.getElementById('btn-seq-submit');
    const clearBtn = document.getElementById('btn-seq-clear');

    tray.className = 'seq-tray';
    tray.innerHTML = '<span class="seq-placeholder">Click elements in exact order...</span>';
    pool.innerHTML = '';
    submitBtn.disabled = true;
    clearBtn.disabled = false;

    ch.pool.forEach((val, poolIdx) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'seq-tile';
        tile.dataset.val = val;
        tile.dataset.idx = String(poolIdx);
        tile.textContent = val;
        tile.onclick = () => {
            if (gameState.isLocked || gameState.isPaused) return;
            SoundEngine.playClick();
            tile.disabled = true;
            gameState.seqPicked.push({ poolIdx, value: val });
            refreshSequenceTray(ch);
        };
        pool.appendChild(tile);
    });
}

function refreshSequenceTray(ch) {
    const tray = document.getElementById('seq-tray');
    const submitBtn = document.getElementById('btn-seq-submit');
    tray.innerHTML = '';

    if (gameState.seqPicked.length === 0) {
        tray.innerHTML = '<span class="seq-placeholder">Click elements in exact order...</span>';
        submitBtn.disabled = true;
        return;
    }

    gameState.seqPicked.forEach((item, pos) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'seq-picked';
        chip.title = 'Click to remove';
        chip.textContent = item.value;
        chip.onclick = () => {
            if (gameState.isLocked || gameState.isPaused) return;
            SoundEngine.playClick();
            gameState.seqPicked.splice(pos, 1);
            const poolBtn = document.querySelector(`#seq-pool .seq-tile[data-idx="${item.poolIdx}"]`);
            if (poolBtn) poolBtn.disabled = false;
            refreshSequenceTray(ch);
        };
        tray.appendChild(chip);
    });

    submitBtn.disabled = gameState.seqPicked.length !== ch.answerSeq.length;
}

function clearSequenceTray() {
    if (gameState.isLocked || gameState.isPaused) return;
    const ch = shuffledChallenges[gameState.currentIndex];
    if (!ch || ch.type !== 'sequence') return;
    gameState.seqPicked = [];
    document.querySelectorAll('#seq-pool .seq-tile').forEach(b => { b.disabled = false; });
    refreshSequenceTray(ch);
}

function submitSequenceAnswer() {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    const ch = shuffledChallenges[gameState.currentIndex];
    if (!ch || ch.type !== 'sequence') return;

    const userSeq = gameState.seqPicked.map(x => x.value);
    const isCorrect = userSeq.length === ch.answerSeq.length &&
        userSeq.every((v, idx) => v === ch.answerSeq[idx]);

    const tray = document.getElementById('seq-tray');
    document.getElementById('btn-seq-submit').disabled = true;
    document.getElementById('btn-seq-clear').disabled = true;
    document.querySelectorAll('#seq-pool .seq-tile').forEach(b => { b.disabled = true; });

    handleChallengeOutcome(isCorrect, tray, ch);
}

function checkMcqAnswer(selected, buttonEl) {
    if (gameState.isLocked || gameState.isPaused || !gameState.started) return;
    if (buttonEl.classList.contains('eliminated')) return;

    const ch = shuffledChallenges[gameState.currentIndex];
    const allButtons = document.querySelectorAll('.options-grid button');
    allButtons.forEach(btn => { btn.disabled = true; });

    const isCorrect = selected === ch.a;
    if (isCorrect) {
        buttonEl.classList.add('correct');
    } else {
        buttonEl.classList.add('wrong');
        allButtons[ch.a].classList.add('correct');
    }

    handleChallengeOutcome(isCorrect, buttonEl, ch);
}

function handleChallengeOutcome(isCorrect, anchorEl, ch) {
    gameState.isLocked = true;
    clearInterval(gameState.timerInterval);
    updateLifelinesUI();
    gameState.answeredCount++;

    document.getElementById('explanation-text').textContent = ch.exp;
    document.getElementById('explanation-box').classList.remove('hidden');

    if (isCorrect) {
        if (ch.type === 'sequence') document.getElementById('seq-tray').classList.add('correct');

        gameState.correctCount++;
        gameState.combo++;
        updateComboDisplay();
        showCombo(gameState.combo);

        SoundEngine.playCorrect(gameState.combo);
        const activeApp = getAppearance(getActiveCustomerId());
        if (activeApp.isVip) SoundEngine.playCashRegister();

        addScore(100 + gameState.timeLeft * 4, anchorEl);
        gameState.ticketsSold++;
        gameState.lifetimeServed++;
        localStorage.setItem(CONFIG.LIFETIME_KEY, String(gameState.lifetimeServed));
        document.getElementById('sold').textContent = gameState.ticketsSold;

        Module.ccall("serveCustomer", "number", [], []);
        updateFifoVisualizer('DEQUEUE()', 'dequeue');

        showToast("🎟️ Ticket issued! Customer served!", 'success', '✅');
        launchConfetti(60);

        gameState.currentIndex++;

        setTimeout(() => {
            const remaining = Module.ccall("getCustomers", "number", [], []);
            if (remaining <= 0) {
                handleQueueCleared();
                return;
            }
            syncVisualQueue();
            updateCurrentCustomer();
            loadChallenge();
        }, CONFIG.ANSWER_DELAY_CORRECT);

    } else {
        if (ch.type === 'sequence') {
            const tray = document.getElementById('seq-tray');
            tray.classList.add('wrong');
            tray.innerHTML = ch.answerSeq.map(v => `<span class="seq-picked">${v}</span>`).join('');
        }

        gameState.combo = 0;
        updateComboDisplay();
        SoundEngine.playWrong();
        if (hallScene) hallScene.triggerWrong();

        const diff = DIFFICULTIES[gameState.difficulty];
        Module.ccall("increaseAnger", "number", ["number"], [diff.angerWrong]);
        const anger = Module.ccall("getAnger", "number", [], []);
        updateCurrentCustomer();

        const isGameOver = deductLife("Wrong answer!");
        if (isGameOver) return;

        if (anger >= 100) {
            setTimeout(() => handleCustomerStormOff(), 850);
        } else {
            gameState.currentIndex++;
            setTimeout(() => loadChallenge(), CONFIG.ANSWER_DELAY_WRONG);
        }
    }
}

// ===== WAVE CLEAR / END SCREEN =====
function handleQueueCleared() {
    if (gameState.mode === 'classic') {
        gameWin();
        return;
    }

    gameState.wave++;
    SoundEngine.playWaveClear();
    launchConfetti(110);

    gameState.score += 250;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('wave-label').textContent = `Served (Wave ${gameState.wave})`;

    const keys = ['fifty', 'coffee', 'skip'];
    const gift = pick(keys);
    gameState.lifelines[gift]++;
    const giftName = gift === 'fifty' ? '✂️ 50/50' : gift === 'coffee' ? '☕ Espresso' : '⏭️ Skip';

    showToast(`🌊 Wave ${gameState.wave - 1} Cleared! +250 pts & +1 ${giftName}!`, 'success', '🏆');

    Module.ccall("gameInit", null, [], []);
    gameState.customerIdCounter += 5;

    syncVisualQueue(true);
    updateFifoVisualizer('ENQUEUE x5', 'enqueue');
    updateCurrentCustomer();
    loadChallenge();
}

function populateEndStats() {
    const acc = gameState.answeredCount === 0 ? '0%' : `${Math.round((gameState.correctCount / gameState.answeredCount) * 100)}%`;
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-tickets').textContent = gameState.ticketsSold;
    document.getElementById('final-combo').textContent = `x${gameState.bestCombo}`;
    document.getElementById('final-accuracy').textContent = acc;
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

// ===== START / PAUSE / MENU =====
function startNewShift() {
    if (!wasmReady) {
        showToast("C/WASM engine is still initializing...", 'info', '⏳');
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
    gameState.currentIndex = 0;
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
    shuffleChallenges();
    for (let i = 1; i <= 5; i++) getAppearance(i);

    syncVisualQueue(true);
    updateFifoVisualizer('ENQUEUE x5', 'enqueue');
    updateCurrentCustomer();
    loadChallenge();
    SoundEngine.playBell();
    if (hallScene) hallScene.ringBell();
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
    updateCareerRankUI();
    document.getElementById('pause-overlay').classList.add('hidden');
    document.getElementById('game-over-overlay').classList.add('hidden');
    document.getElementById('start-overlay').classList.remove('hidden');
}

// ===== EVENT WIRING =====
document.getElementById('mode-choices').addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    document.querySelectorAll('#mode-choices .choice-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.mode = btn.dataset.mode;
});

document.getElementById('topic-choices').addEventListener('click', (e) => {
    const btn = e.target.closest('.topic-pill');
    if (!btn) return;
    document.querySelectorAll('#topic-choices .topic-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.topic = btn.dataset.topic;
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
    if (hallScene) hallScene.ringBell();
    if (gameState.started) {
        const app = getAppearance(getActiveCustomerId());
        document.getElementById('speech-text').textContent = `"Yes! ${app.name} is right here at the counter!"`;
    }
});

document.getElementById('lifeline-5050').addEventListener('click', useFiftyFifty);
document.getElementById('lifeline-coffee').addEventListener('click', useCoffee);
document.getElementById('lifeline-skip').addEventListener('click', useSkip);
document.getElementById('btn-seq-clear').addEventListener('click', clearSequenceTray);
document.getElementById('btn-seq-submit').addEventListener('click', submitSequenceAnswer);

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

    const ch = shuffledChallenges[gameState.currentIndex];
    if (ch && ch.type !== 'sequence') {
        const optionMap = { '1': 0, 'a': 0, '2': 1, 'b': 1, '3': 2, 'c': 2, '4': 3, 'd': 3 };
        if (key in optionMap && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const idx = optionMap[key];
            const btn = document.querySelectorAll('.options-grid button')[idx];
            if (btn && !btn.disabled) checkMcqAnswer(idx, btn);
            return;
        }
    } else if (ch && ch.type === 'sequence' && key === 'enter') {
        const sub = document.getElementById('btn-seq-submit');
        if (sub && !sub.disabled) submitSequenceAnswer();
        return;
    }

    if (key === 'h') useFiftyFifty();
    if (key === 'g') useCoffee();
    if (key === 's') useSkip();
});

// ===== INIT SCENE & WASM =====
window.addEventListener('DOMContentLoaded', () => {
    updateCareerRankUI();
    const canvas = document.getElementById('hall-canvas');
    if (canvas && typeof TicketHallScene === 'function') {
        hallScene = new TicketHallScene(
            canvas,
            () => {
                SoundEngine.playBell();
                showToast('🔔 Ding! Next customer called!', 'info', '🔔');
            },
            (app) => {
                SoundEngine.playClick();
                showToast(`${app.isVip ? '👑 VIP ' : ''}${app.name}: "${app.speech}"`, 'info', '💬');
            }
        );
    }
});

var Module = {
    onRuntimeInitialized: function() {
        wasmReady = true;
        console.log("🎟️ Ticket Counter WASM Engine Loaded!");

        Module.ccall("gameInit", null, [], []);
        shuffleChallenges();
        for (let i = 1; i <= 5; i++) getAppearance(i);

        document.getElementById('high-score').textContent = gameState.highScore;
        updateCareerRankUI();
        updateLivesDisplay();
        syncVisualQueue(true);
        updateCurrentCustomer();
        document.getElementById('status').textContent = '✅ C/WASM FIFO Engine Ready';
    }
};
