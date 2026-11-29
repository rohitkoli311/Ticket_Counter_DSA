/* =====================================================
   TICKET COUNTER — PREMIUM GAME ENGINE (Frontend)
   =====================================================
   Features:
   - 100+ random questions from every topic in the universe
   - Fisher-Yates shuffle for truly random question order
   - Realistic CSS human characters with varied appearances
   - Smooth walk-in / walk-away animations
   - Confetti & particle effects
   - Toast notifications (no more alert())
   - Combo system & score multipliers
   - Countdown timer per question
   - Anger → Patience meter with emoji expressions
   - Screen shake on wrong answers
   - Game over overlay with stats
   ===================================================== */

// ===== CONFIGURATION =====
const CONFIG = {
    TIMER_PER_QUESTION: 30,
    ANGER_PER_WRONG: 25,
    ANGER_PER_TIMEOUT: 35,
    PATIENCE_RECOVER: 5,
    COMBO_THRESHOLD: 3,
    TOAST_DURATION: 2500,
    QUESTION_LOCKOUT: 1200,
    MAX_PARTICLES: 60,
};

// ===== COMPREHENSIVE DSA SYLLABUS QUESTION BANK =====
const ALL_QUESTIONS = [
    // ===== QUEUES & STACKS =====
    { q: "Which data structure follows the FIFO (First-In, First-Out) principle?", o: ["Stack", "Queue", "Tree", "Graph"], a: 1 },
    { q: "Which data structure follows the LIFO (Last-In, First-Out) principle?", o: ["Queue", "Array", "Stack", "Linked List"], a: 2 },
    { q: "In a circular queue of size N, what is the condition for the queue being full?", o: ["rear == front", "(rear + 1) % N == front", "rear == N - 1", "front == 0"], a: 1 },
    { q: "What is the time complexity of Enqueue and Dequeue in an optimal queue implementation?", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 0 },
    { q: "Which data structure is primarily used to evaluate Postfix expressions?", o: ["Queue", "Stack", "Binary Tree", "Hash Table"], a: 1 },
    { q: "Which graph traversal algorithm naturally uses a Queue data structure?", o: ["Depth First Search (DFS)", "Breadth First Search (BFS)", "Kruskal's Algorithm", "Floyd-Warshall"], a: 1 },
    { q: "What condition occurs when attempting to remove an element from an empty queue?", o: ["Overflow", "Underflow", "Segmentation Fault", "Memory Leak"], a: 1 },
    { q: "What is a Deque (Double-Ended Queue)?", o: ["Queue with double memory", "Queue where insertion and deletion occur at both ends", "Queue implemented using two stacks", "Circular queue"], a: 1 },
    { q: "Which data structure is most suitable for implementing Undo/Redo operations in an editor?", o: ["Queue", "Stack", "Binary Search Tree", "Heap"], a: 1 },
    { q: "What data structure is used by the system to manage function calls and recursion?", o: ["Call Stack", "Job Queue", "Priority Queue", "Heap"], a: 0 },
    { q: "How can a Priority Queue be most efficiently implemented?", o: ["Unsorted Array", "Sorted Linked List", "Binary Heap", "Stack"], a: 2 },

    // ===== LINKED LISTS =====
    { q: "Which data structure uses nodes containing data and pointers to the next node?", o: ["Array", "Linked List", "Stack", "Heap"], a: 1 },
    { q: "What is the time complexity to insert a new node at the beginning of a Singly Linked List?", o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], a: 0 },
    { q: "In a Doubly Linked List, each node contains how many pointers?", o: ["One (next)", "Two (previous and next)", "Three", "Zero"], a: 1 },
    { q: "In a Circular Singly Linked List, where does the last node's next pointer point to?", o: ["NULL", "Head node", "Previous node", "Middle node"], a: 1 },
    { q: "Which algorithm is used to detect a cycle/loop in a Linked List?", o: ["Dijkstra's Algorithm", "Floyd's Tortoise & Hare", "Binary Search", "Kadane's Algorithm"], a: 1 },
    { q: "What is the primary disadvantage of a Linked List compared to an Array?", o: ["Fixed size", "No direct/random access", "Cannot store numbers", "Slow head insertion"], a: 1 },

    // ===== ARRAYS & SEARCHING =====
    { q: "What is the time complexity to access an element by index in an Array?", o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], a: 0 },
    { q: "What is the prerequisite condition for applying Binary Search on an array?", o: ["Array size must be even", "Array elements must be sorted", "Array must have unique elements", "Dynamic allocation"], a: 1 },
    { q: "What is the worst-case time complexity of Binary Search?", o: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], a: 2 },
    { q: "What is the worst-case time complexity of Linear Search in an unsorted array of size n?", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2 },
    { q: "What is a Sparse Matrix?", o: ["A matrix with only negative numbers", "A matrix where most elements are zero", "A variable dimension matrix", "A sorted 2D array"], a: 1 },

    // ===== SORTING ALGORITHMS =====
    { q: "What is the average and worst-case time complexity of Merge Sort?", o: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"], a: 1 },
    { q: "What is the worst-case time complexity of Quick Sort?", o: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], a: 1 },
    { q: "Which sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?", o: ["Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"], a: 1 },
    { q: "Which sorting algorithm works best on an array that is already almost sorted?", o: ["Selection Sort", "Insertion Sort", "Heap Sort", "Quick Sort"], a: 1 },
    { q: "Merge Sort is an example of which algorithmic paradigm?", o: ["Greedy Approach", "Dynamic Programming", "Divide and Conquer", "Backtracking"], a: 2 },
    { q: "What is the best-case time complexity of Bubble Sort with a swapped flag?", o: ["O(1)", "O(n)", "O(n log n)", "O(n²)"], a: 1 },
    { q: "Which of the following sorting algorithms is non-comparison based?", o: ["Merge Sort", "Quick Sort", "Radix Sort", "Heap Sort"], a: 2 },

    // ===== TREES & BINARY SEARCH TREES =====
    { q: "Which tree traversal visits nodes in the order: Left Subtree, Root, Right Subtree?", o: ["Preorder", "Inorder", "Postorder", "Level-order"], a: 1 },
    { q: "What type of traversal on a Binary Search Tree (BST) visits nodes in ascending sorted order?", o: ["Preorder Traversal", "Inorder Traversal", "Postorder Traversal", "Breadth-First Traversal"], a: 1 },
    { q: "What is the maximum number of children a node can have in a Binary Tree?", o: ["1", "2", "3", "Unlimited"], a: 1 },
    { q: "In a Binary Search Tree (BST), where are all values smaller than the root located?", o: ["Right subtree", "Left subtree", "Leaf nodes only", "At the root itself"], a: 1 },
    { q: "What is the balance factor of a node in an AVL Tree?", o: ["Height(Left) - Height(Right)", "Left Nodes - Right Nodes", "Depth(Root) - Depth(Node)", "Total Nodes / 2"], a: 0 },
    { q: "What is the allowed balance factor for any node in an AVL tree?", o: ["0 only", "-1, 0, or 1", "-2 to 2", "Any positive integer"], a: 1 },
    { q: "What is the worst-case time complexity for searching in a skewed (unbalanced) BST?", o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], a: 2 },
    { q: "In a Max-Heap, which node contains the maximum element?", o: ["Leftmost leaf", "Rightmost leaf", "Root node", "Any internal node"], a: 2 },

    // ===== GRAPHS =====
    { q: "Which algorithm is used to find the shortest path from a single source in a weighted graph with non-negative edges?", o: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm", "Tarjan's Algorithm"], a: 1 },
    { q: "Which data structure is primarily used to implement Depth First Search (DFS) iteratively?", o: ["Queue", "Stack", "Priority Queue", "Circular Buffer"], a: 1 },
    { q: "What is a Minimum Spanning Tree (MST)?", o: ["A tree connecting all vertices with minimum total edge weight", "The shortest path between two vertices", "A graph with no cycles", "A tree with minimum height"], a: 0 },
    { q: "Which two algorithms are commonly used to find the Minimum Spanning Tree (MST)?", o: ["Dijkstra and Bellman-Ford", "Prim and Kruskal", "BFS and DFS", "Floyd-Warshall and Johnson"], a: 1 },
    { q: "Topological Sorting is possible only on which type of graph?", o: ["Undirected Cyclic Graph", "Directed Acyclic Graph (DAG)", "Complete Graph", "Bipartite Graph"], a: 1 },
    { q: "What is the space complexity of an Adjacency Matrix representation of a graph with V vertices?", o: ["O(V)", "O(V + E)", "O(V²)", "O(E²)"], a: 2 },

    // ===== HASHING & ASYMPTOTIC COMPLEXITY =====
    { q: "What is the average-case time complexity of lookup in a Hash Table?", o: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], a: 0 },
    { q: "Which collision resolution technique stores colliding elements in a Linked List at that bucket index?", o: ["Linear Probing", "Quadratic Probing", "Separate Chaining", "Double Hashing"], a: 2 },
    { q: "What is the worst-case lookup time in a Hash Table when all keys collide into the same bucket?", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2 },
    { q: "Which asymptotic notation represents the tight upper bound (worst-case) of an algorithm?", o: ["Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-o (o)"], a: 0 },
    { q: "What is the time complexity of finding the maximum element in an unsorted array of size n?", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2 },
    { q: "Which asymptotic notation represents the tight bound (both upper and lower bound)?", o: ["Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-omega (ω)"], a: 2 }
];

// ===== SHUFFLED QUESTION ORDER =====
let shuffledQuestions = [];

function shuffleQuestions() {
    shuffledQuestions = [...ALL_QUESTIONS];
    // Fisher-Yates shuffle
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

// ===== CUSTOMER APPEARANCES =====
const HAIR_COLORS = ['hair-brown', 'hair-black', 'hair-blonde', 'hair-red', 'hair-blue'];
const HAIR_STYLES = ['hair-short', 'hair-long', 'hair-spiky', 'hair-curly', ''];
const SKIN_TONES = ['skin-light', 'skin-medium', 'skin-tan', 'skin-brown', 'skin-dark'];
const SHIRT_COLORS = ['shirt-blue', 'shirt-green', 'shirt-red', 'shirt-purple', 'shirt-orange', 'shirt-pink', 'shirt-teal', 'shirt-gray'];
const CUSTOMER_NAMES = [
    'Aarav', 'Priya', 'Rohan', 'Meera', 'Vikram', 'Ananya', 'Arjun', 'Kavya',
    'Dev', 'Nisha', 'Rahul', 'Pooja', 'Karan', 'Sneha', 'Amit', 'Riya',
    'Siddharth', 'Anjali', 'Nikhil', 'Divya', 'Manish', 'Tanvi', 'Harsh', 'Ishita'
];
const SPEECH_LINES = [
    "Hi! I need a ticket please!",
    "One ticket, hurry up!",
    "Been waiting forever...",
    "Is anyone even working here?",
    "Can I get a ticket already?",
    "Hello? I'm in a rush!",
    "Take your time, no worries 😊",
    "I need two tickets please!",
    "My train leaves in 10 minutes!",
    "First time here, nice place!",
    "Do you accept UPI?",
    "Excuse me, I've been waiting.",
];

// ===== GAME STATE =====
let gameState = {
    score: 0,
    ticketsSold: 0,
    lives: 3,
    combo: 0,
    bestCombo: 0,
    currentQuestion: 0,
    timeLeft: CONFIG.TIMER_PER_QUESTION,
    timerInterval: null,
    isLocked: false,
    isPaused: false,
    customerAppearances: [],
    customerIdCounter: 0,
};

// ===== RANDOM HELPERS =====
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function generateAppearance(id) {
    return {
        id,
        name: CUSTOMER_NAMES[(id - 1) % CUSTOMER_NAMES.length],
        hairColor: pick(HAIR_COLORS),
        hairStyle: pick(HAIR_STYLES),
        skinTone: pick(SKIN_TONES),
        shirtColor: pick(SHIRT_COLORS),
        speech: pick(SPEECH_LINES),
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

// ===== TOAST SYSTEM =====
function showToast(message, type = 'info', icon = 'ℹ️') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('exiting');
        setTimeout(() => toast.remove(), 400);
    }, CONFIG.TOAST_DURATION);
}

// ===== CONFETTI SYSTEM =====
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

function launchConfetti() {
    confettiPieces = [];
    const colors = ['#fbbf24', '#22c55e', '#38bdf8', '#a78bfa', '#f472b6', '#ef4444', '#ffffff'];
    for (let i = 0; i < 80; i++) {
        confettiPieces.push({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 15,
            vy: -Math.random() * 18 - 5,
            w: Math.random() * 8 + 4,
            h: Math.random() * 6 + 3,
            color: pick(colors),
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 15,
            gravity: 0.4 + Math.random() * 0.2,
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
        p.life -= 0.008;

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
            r: Math.random() * 1.5 + 0.3,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random() * 0.3 + 0.05,
        });
    }
    animateParticles();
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

// ===== COMBO POPUP =====
function showCombo(combo) {
    if (combo < CONFIG.COMBO_THRESHOLD) return;
    const popup = document.getElementById('combo-popup');
    popup.textContent = `🔥 x${combo} COMBO!`;
    popup.classList.remove('hidden', 'show');
    void popup.offsetWidth;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 1200);
}

// ===== SCREEN SHAKE =====
function screenShake() {
    document.body.classList.add('screen-shake');
    setTimeout(() => document.body.classList.remove('screen-shake'), 400);
}

// ===== BUILD CHARACTER HTML =====
function buildPersonHTML(appearance) {
    const a = appearance;
    return `
        <div class="person">
            <div class="person-head ${a.skinTone}">
                <div class="hair ${a.hairColor} ${a.hairStyle}"></div>
                <div class="face">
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

// ===== UPDATE QUEUE DISPLAY =====
function updateQueue() {
    let total = Module.ccall("getCustomers", "number", [], []);
    const queueEl = document.getElementById('customer-queue');
    queueEl.innerHTML = '';

    for (let i = 0; i < total; i++) {
        const customerId = gameState.customerIdCounter - total + i + 1;
        const appearance = getAppearance(customerId > 0 ? customerId : i + 1);

        const customerDiv = document.createElement('div');
        customerDiv.className = 'queue-customer' + (i === 0 ? ' active' : '') + ' entering';
        customerDiv.style.animationDelay = (i * 0.1) + 's';
        customerDiv.innerHTML = `
            ${buildPersonHTML(appearance)}
            <span class="queue-label">${i === 0 ? '→ Next' : '#' + (i + 1)}</span>
        `;
        queueEl.appendChild(customerDiv);
    }

    const deskNum = document.getElementById('desk-number');
    if (deskNum) deskNum.textContent = gameState.ticketsSold + 1;
}

// ===== UPDATE CURRENT CUSTOMER =====
function updateCurrentCustomer() {
    let anger = Module.ccall("getAnger", "number", [], []);
    let patience = 100 - anger;

    let total = Module.ccall("getCustomers", "number", [], []);
    const customerId = gameState.customerIdCounter - total + 1;
    const appearance = getAppearance(customerId > 0 ? customerId : 1);

    // Portrait
    const portrait = document.getElementById('current-customer-visual');
    if (portrait) {
        const headEl = portrait.querySelector('.person-head');
        const hairEl = portrait.querySelector('.hair');
        const bodyEl = portrait.querySelector('.person-body');
        const mouthEl = portrait.querySelector('.mouth');

        if (headEl) headEl.className = `person-head ${appearance.skinTone}`;
        if (hairEl) hairEl.className = `hair ${appearance.hairColor} ${appearance.hairStyle}`;
        if (bodyEl) bodyEl.className = `person-body ${appearance.shirtColor}`;

        if (mouthEl) {
            mouthEl.className = 'mouth';
            if (patience > 70) mouthEl.classList.add('mouth-happy');
            else if (patience > 40) mouthEl.classList.add('mouth-neutral');
            else if (patience > 15) mouthEl.classList.add('mouth-angry');
            else mouthEl.classList.add('mouth-furious');
        }
    }

    document.getElementById('customer-name').textContent = appearance.name;

    document.getElementById('speech-text').textContent =
        patience > 60 ? appearance.speech :
        patience > 30 ? "Hurry up, I'm losing patience!" :
        patience > 10 ? "This is taking way too long!" :
        "I'm about to LEAVE! 😡";

    const fill = document.getElementById('anger-fill');
    fill.style.width = patience + '%';

    if (patience > 60) {
        fill.style.background = 'linear-gradient(90deg, #22c55e, #4ade80)';
    } else if (patience > 30) {
        fill.style.background = 'linear-gradient(90deg, #eab308, #facc15)';
    } else {
        fill.style.background = 'linear-gradient(90deg, #dc2626, #ef4444)';
    }

    const valEl = document.getElementById('anger-value');
    valEl.textContent = patience + '%';
    valEl.style.color = patience > 60 ? '#22c55e' : patience > 30 ? '#eab308' : '#ef4444';

    const emoji = document.getElementById('anger-emoji');
    emoji.textContent =
        patience > 80 ? '😊' :
        patience > 60 ? '🙂' :
        patience > 40 ? '😐' :
        patience > 20 ? '😠' :
        patience > 5 ? '🤬' : '💀';

    if (anger >= 100) {
        const isGameOver = deductLife("Customer lost all patience!");
        if (isGameOver) return;

        Module.ccall("serveCustomer", "number", [], []);
        updateQueue();
        updateCurrentCustomer();

        let remaining = Module.ccall("getCustomers", "number", [], []);
        if (remaining <= 0) {
            gameOver("All customers left!");
            return;
        }
    }
}

// ===== TIMER =====
function startTimer() {
    gameState.timeLeft = CONFIG.TIMER_PER_QUESTION;
    updateTimerDisplay();

    if (gameState.timerInterval) clearInterval(gameState.timerInterval);

    gameState.timerInterval = setInterval(() => {
        if (gameState.isPaused || gameState.isLocked) return;

        gameState.timeLeft--;
        updateTimerDisplay();

        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerEl = document.getElementById('timer');
    timerEl.textContent = gameState.timeLeft;

    if (gameState.timeLeft > 15) timerEl.style.color = '#22c55e';
    else if (gameState.timeLeft > 7) timerEl.style.color = '#eab308';
    else timerEl.style.color = '#ef4444';

    const circle = document.getElementById('timer-circle');
    if (circle) {
        const pct = gameState.timeLeft / CONFIG.TIMER_PER_QUESTION;
        circle.style.strokeDashoffset = (1 - pct) * 97.4;
        circle.style.stroke =
            pct > 0.5 ? '#22c55e' :
            pct > 0.25 ? '#eab308' : '#ef4444';
    }
}

function handleTimeout() {
    gameState.combo = 0;
    updateComboDisplay();

    Module.ccall("increaseAnger", "number", ["number"], [CONFIG.ANGER_PER_TIMEOUT]);
    updateCurrentCustomer();

    const isGameOver = deductLife("Time's up!");
    if (isGameOver) return;

    gameState.currentQuestion++;
    setTimeout(() => loadQuestion(), 800);
}

// ===== LIVES =====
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
        showToast("💀 Out of lives! Game Over!", 'error', '💔');
        setTimeout(() => {
            gameOver("You lost all your lives! (" + reason + ")");
        }, 500);
        return true;
    } else {
        showToast(`💔 ${reason} (${gameState.lives} ${gameState.lives === 1 ? 'life' : 'lives'} left)`, 'error', '💔');
        return false;
    }
}

// ===== SCORE & COMBO =====
function addScore(points) {
    const multiplier = Math.max(1, Math.floor(gameState.combo / 2));
    const total = points * multiplier;
    gameState.score += total;

    const scoreEl = document.getElementById('score');
    scoreEl.textContent = gameState.score;
    scoreEl.classList.add('score-pop');
    setTimeout(() => scoreEl.classList.remove('score-pop'), 400);
}

function updateComboDisplay() {
    const comboEl = document.getElementById('combo');
    comboEl.textContent = 'x' + gameState.combo;

    if (gameState.combo >= CONFIG.COMBO_THRESHOLD) {
        comboEl.style.color = '#fbbf24';
        comboEl.style.textShadow = '0 0 10px rgba(251,191,36,0.5)';
    } else {
        comboEl.style.color = '';
        comboEl.style.textShadow = '';
    }

    if (gameState.combo > gameState.bestCombo) {
        gameState.bestCombo = gameState.combo;
    }
}

// ===== LOAD QUESTION (from JS shuffled bank) =====
function loadQuestion() {
    const totalQ = shuffledQuestions.length;

    if (gameState.currentQuestion >= totalQ) {
        gameState.currentQuestion = 0;
        shuffleQuestions(); // reshuffle when all questions used
    }

    const qData = shuffledQuestions[gameState.currentQuestion];

    document.getElementById('question').textContent = qData.q;
    document.getElementById('question-number').textContent = 'Q' + (gameState.currentQuestion + 1);

    // Animate question card
    const card = document.getElementById('question-card');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = 'bubblePop 0.4s ease';

    let optionsEl = document.getElementById('options');
    optionsEl.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    for (let i = 0; i < 4; i++) {
        let button = document.createElement('button');
        button.innerHTML = `<span class="opt-letter">${letters[i]}</span>${qData.o[i]}`;
        button.style.animationDelay = (i * 0.08) + 's';

        (function(index) {
            button.onclick = function() {
                checkAnswer(index, this);
            };
        })(i);

        optionsEl.appendChild(button);
    }

    document.getElementById('q-progress').textContent =
        `${gameState.currentQuestion + 1} / ${totalQ}`;

    startTimer();
    gameState.isLocked = false;
}

// ===== CHECK ANSWER =====
function checkAnswer(selected, buttonEl) {
    if (gameState.isLocked) return;
    gameState.isLocked = true;

    clearInterval(gameState.timerInterval);

    const qData = shuffledQuestions[gameState.currentQuestion];
    const correct = qData.a;

    const allButtons = document.querySelectorAll('.options-grid button');
    allButtons.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        // === CORRECT ===
        buttonEl.classList.add('correct');
        allButtons[correct].classList.add('correct');

        gameState.combo++;
        updateComboDisplay();
        showCombo(gameState.combo);

        addScore(100 + gameState.timeLeft * 5);
        gameState.ticketsSold++;
        document.getElementById('sold').textContent = gameState.ticketsSold;

        Module.ccall("serveCustomer", "number", [], []);

        showToast("🎉 Correct! Ticket sold!", 'success', '✅');
        launchConfetti();

        gameState.customerIdCounter++;
        gameState.currentQuestion++;

        setTimeout(() => {
            updateQueue();
            updateCurrentCustomer();

            let remaining = Module.ccall("getCustomers", "number", [], []);
            if (remaining <= 0) {
                gameWin();
                return;
            }

            loadQuestion();
        }, CONFIG.QUESTION_LOCKOUT);

    } else {
        // === WRONG ===
        buttonEl.classList.add('wrong');
        allButtons[correct].classList.add('correct');

        gameState.combo = 0;
        updateComboDisplay();

        Module.ccall("increaseAnger", "number", ["number"], [CONFIG.ANGER_PER_WRONG]);
        updateCurrentCustomer();

        const isGameOver = deductLife("Wrong answer!");
        if (isGameOver) return;

        gameState.currentQuestion++;

        setTimeout(() => {
            loadQuestion();
        }, CONFIG.QUESTION_LOCKOUT);
    }
}

// ===== GAME OVER / WIN =====
function gameOver(message) {
    clearInterval(gameState.timerInterval);
    gameState.isLocked = true;

    document.getElementById('overlay-icon').textContent = '💀';
    document.getElementById('overlay-title').textContent = 'Game Over';
    document.getElementById('overlay-message').textContent = message;
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-tickets').textContent = gameState.ticketsSold;
    document.getElementById('final-combo').textContent = 'x' + gameState.bestCombo;
    document.getElementById('game-over-overlay').classList.remove('hidden');
}

function gameWin() {
    clearInterval(gameState.timerInterval);
    gameState.isLocked = true;

    launchConfetti();
    setTimeout(launchConfetti, 500);

    document.getElementById('overlay-icon').textContent = '🏆';
    document.getElementById('overlay-title').textContent = 'All Customers Served!';
    document.getElementById('overlay-message').textContent = 'Amazing work! You cleared the queue!';
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-tickets').textContent = gameState.ticketsSold;
    document.getElementById('final-combo').textContent = 'x' + gameState.bestCombo;
    document.getElementById('game-over-overlay').classList.remove('hidden');
}

// ===== RESTART =====
function restartGame() {
    document.getElementById('game-over-overlay').classList.add('hidden');

    gameState.score = 0;
    gameState.ticketsSold = 0;
    gameState.lives = 3;
    gameState.combo = 0;
    gameState.bestCombo = 0;
    gameState.currentQuestion = 0;
    gameState.isLocked = false;
    gameState.isPaused = false;
    gameState.customerAppearances = [];
    gameState.customerIdCounter = 5;

    document.getElementById('score').textContent = '0';
    document.getElementById('sold').textContent = '0';
    updateLivesDisplay();
    updateComboDisplay();

    Module.ccall("gameInit", null, [], []);

    // Reshuffle for a totally new random order
    shuffleQuestions();

    for (let i = 1; i <= 5; i++) {
        getAppearance(i);
    }

    updateQueue();
    updateCurrentCustomer();
    loadQuestion();
}

// ===== PAUSE =====
document.getElementById('btn-pause').addEventListener('click', () => {
    gameState.isPaused = !gameState.isPaused;
    const btn = document.getElementById('btn-pause');
    if (gameState.isPaused) {
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21"/></svg>';
        showToast('Game Paused', 'info', '⏸️');
    } else {
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
        showToast('Game Resumed', 'info', '▶️');
    }
});

// ===== RESTART BUTTON =====
document.getElementById('btn-restart').addEventListener('click', restartGame);

// ===== WASM MODULE INIT =====
var Module = {
    onRuntimeInitialized: function() {
        console.log("🎟️ Ticket Counter Premium — Game Engine Loaded!");

        Module.ccall("gameInit", null, [], []);

        // Shuffle all questions randomly
        shuffleQuestions();

        gameState.customerIdCounter = 5;

        for (let i = 1; i <= 5; i++) {
            getAppearance(i);
        }

        updateLivesDisplay();
        updateQueue();
        updateCurrentCustomer();
        loadQuestion();

        document.getElementById('status').textContent = '✅ Game Engine Connected — Good luck!';

        showToast('Welcome to Ticket Counter! Test your DSA knowledge to serve customers.', 'info', '🎟️');
    }
};
