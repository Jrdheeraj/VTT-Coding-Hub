// Application Data
const appData = {
    currentUser: {
        name: "Kannemadugu Dheeraj",
        email: "jrdheeraj5@gmail.com",
        rollNo: "23W51A0555",
        role: "admin",
        department: "CSE",
        problemsSolved: 52,
        points: 1580,
        badges: ["Beginner", "Problem Solver", "Quiz Master"]
    },

    problems: [
        {id: 1, title: "Two Sum", difficulty: "Easy", category: "Arrays", description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.", points: 10, solved: 145},
        {id: 2, title: "Binary Search", difficulty: "Easy", category: "Searching", description: "Implement binary search algorithm to find target element in sorted array.", points: 15, solved: 132},
        {id: 3, title: "Merge Sort", difficulty: "Medium", category: "Sorting", description: "Implement merge sort algorithm with O(n log n) time complexity.", points: 25, solved: 89},
        {id: 4, title: "Longest Palindrome", difficulty: "Medium", category: "Strings", description: "Find the longest palindromic substring in a given string.", points: 30, solved: 67},
        {id: 5, title: "Graph Traversal", difficulty: "Hard", category: "Graphs", description: "Implement DFS and BFS algorithms for graph traversal.", points: 50, solved: 34},
        {id: 6, title: "Valid Parentheses", difficulty: "Easy", category: "Stack", description: "Check if parentheses are balanced using stack data structure.", points: 15, solved: 98},
        {id: 7, title: "Maximum Subarray", difficulty: "Medium", category: "Dynamic Programming", description: "Find contiguous subarray with largest sum using Kadane's algorithm.", points: 35, solved: 76},
        {id: 8, title: "Fibonacci Sequence", difficulty: "Easy", category: "Mathematics", description: "Generate Fibonacci sequence using iterative and recursive approaches.", points: 12, solved: 156},
        {id: 9, title: "Quick Sort", difficulty: "Medium", category: "Sorting", description: "Implement quick sort with optimal pivot selection.", points: 28, solved: 63},
        {id: 10, title: "Linked List Reversal", difficulty: "Medium", category: "Linked Lists", description: "Reverse a singly linked list iteratively and recursively.", points: 22, solved: 91},
        {id: 11, title: "Breadth-First Search", difficulty: "Medium", category: "Graphs", description: "Implement BFS algorithm for tree and graph traversal.", points: 30, solved: 58},
        {id: 12, title: "Hash Table Implementation", difficulty: "Hard", category: "Hash Tables", description: "Build hash table with collision handling using chaining.", points: 45, solved: 29},
        {id: 13, title: "Tree Traversals", difficulty: "Easy", category: "Trees", description: "Implement inorder, preorder, and postorder tree traversals.", points: 18, solved: 104},
        {id: 14, title: "Dijkstra's Algorithm", difficulty: "Hard", category: "Graphs", description: "Find shortest path in weighted graph using Dijkstra's algorithm.", points: 60, solved: 21},
        {id: 15, title: "Binary Tree Height", difficulty: "Easy", category: "Trees", description: "Calculate height/depth of binary tree recursively.", points: 14, solved: 118}
    ],

    quizzes: {
        CN: [
            {question: "What is the full form of TCP?", options: ["Transmission Control Protocol", "Transfer Control Protocol", "Transport Control Protocol", "Transmit Control Protocol"], correct: 0, explanation: "TCP stands for Transmission Control Protocol"},
            {question: "Which layer handles routing in OSI model?", options: ["Physical", "Data Link", "Network", "Transport"], correct: 2, explanation: "Network layer (Layer 3) handles routing"},
            {question: "Default port for HTTP is?", options: ["21", "22", "80", "443"], correct: 2, explanation: "HTTP uses port 80 by default"},
            {question: "What does DNS stand for?", options: ["Domain Name System", "Dynamic Network Service", "Data Name Server", "Digital Network System"], correct: 0, explanation: "DNS translates domain names to IP addresses"},
            {question: "Which protocol is connectionless?", options: ["TCP", "UDP", "HTTP", "FTP"], correct: 1, explanation: "UDP is connectionless protocol"}
        ],
        DSA: [
            {question: "Time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1, explanation: "Binary search has O(log n) complexity"},
            {question: "Which follows LIFO principle?", options: ["Queue", "Stack", "Array", "Tree"], correct: 1, explanation: "Stack follows Last In First Out"},
            {question: "Best case of Quick Sort?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 1, explanation: "Quick sort best case is O(n log n)"},
            {question: "Preorder traversal visits?", options: ["Left-Root-Right", "Root-Left-Right", "Left-Right-Root", "Right-Root-Left"], correct: 1, explanation: "Preorder: Root-Left-Right"},
            {question: "Space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2, explanation: "Merge sort needs O(n) extra space"}
        ],
        OS: [
            {question: "What is a deadlock?", options: ["Process termination", "Memory overflow", "Circular wait condition", "CPU scheduling"], correct: 2, explanation: "Deadlock occurs when processes wait in circular chain"},
            {question: "Which gives shortest response time?", options: ["FCFS", "SJF", "Round Robin", "Priority"], correct: 2, explanation: "Round Robin provides shortest response time"},
            {question: "Virtual memory combines?", options: ["RAM only", "Disk only", "RAM and disk", "Cache only"], correct: 2, explanation: "Virtual memory uses both RAM and disk"},
            {question: "What is thrashing?", options: ["CPU overload", "Memory shortage", "Excessive paging", "Disk failure"], correct: 2, explanation: "Thrashing is excessive page swapping"},
            {question: "Banker's algorithm prevents?", options: ["Starvation", "Deadlock", "Race condition", "Memory leak"], correct: 1, explanation: "Banker's algorithm prevents deadlock"}
        ],
        DBMS: [
            {question: "ACID stands for?", options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Consistency, Integrity, Durability", "Atomicity, Correctness, Isolation, Durability", "Accuracy, Correctness, Integrity, Data"], correct: 0, explanation: "ACID: Atomicity, Consistency, Isolation, Durability"},
            {question: "2NF eliminates?", options: ["Partial dependencies", "Transitive dependencies", "Full dependencies", "Join dependencies"], correct: 0, explanation: "2NF eliminates partial dependencies"},
            {question: "Foreign key references?", options: ["Same table primary key", "Unique key", "Another table's primary key", "Index key"], correct: 2, explanation: "Foreign key references primary key of another table"},
            {question: "JOINS are used to?", options: ["Delete records", "Update records", "Combine tables", "Create tables"], correct: 2, explanation: "JOINs combine data from multiple tables"},
            {question: "Which is fastest JOIN?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], correct: 0, explanation: "INNER JOIN is typically fastest"}
        ]
    },

    jobs: [
        {id: 1, title: "Software Developer Intern", company: "TechCorp India", type: "Internship", location: "Hyderabad", deadline: "2025-10-15", description: "6-month internship for CSE students with hands-on experience in full-stack development", salary: "₹15,000/month", requirements: ["Python", "DSA", "Problem-solving"]},
        {id: 2, title: "Full Stack Developer", company: "StartupXYZ", type: "Full-time", location: "Bangalore", deadline: "2025-10-30", description: "React and Node.js developer position for passionate developers", salary: "₹6-8 LPA", requirements: ["React", "Node.js", "MongoDB"]},
        {id: 3, title: "Data Science Intern", company: "Analytics Pro", type: "Internship", location: "Chennai", deadline: "2025-11-05", description: "Machine learning and data analysis internship with industry mentors", salary: "₹12,000/month", requirements: ["Python", "ML", "Statistics"]},
        {id: 4, title: "Frontend Developer", company: "WebSolutions", type: "Full-time", location: "Pune", deadline: "2025-11-10", description: "Create responsive and beautiful user interfaces", salary: "₹5-7 LPA", requirements: ["HTML/CSS", "JavaScript", "React"]},
        {id: 5, title: "Android Developer Intern", company: "MobileFirst", type: "Internship", location: "Mumbai", deadline: "2025-10-25", description: "Native Android app development internship", salary: "₹18,000/month", requirements: ["Java/Kotlin", "Android SDK", "Git"]}
    ],

    forum: [
        {id: 1, title: "How to optimize recursive solutions?", author: "Ashok", category: "Coding Help", content: "I'm struggling with optimizing recursive solutions using dynamic programming. Any tips on memoization vs tabulation?", likes: 8, replies: 3, timestamp: "2025-09-29"},
        {id: 2, title: "VTT Hackathon 2025 Announcement 🎉", author: "Dheeraj K", category: "Announcements", content: "Excited to announce VTT's first inter-college hackathon! 48 hours of coding, innovative projects, and amazing prizes worth ₹50,000. Registration opens next week!", likes: 25, replies: 12, timestamp: "2025-09-28"},
        {id: 3, title: "Best System Design resources?", author: "Santhosh", category: "Learning Resources", content: "Can anyone suggest good resources for learning system design for placement interviews? Looking for both free and paid options.", likes: 15, replies: 7, timestamp: "2025-09-27"},
        {id: 4, title: "GATE 2026 study group?", author: "vahid", category: "General", content: "Looking for serious candidates to form GATE 2026 study group. Weekly meetings planned for problem solving and concept discussions.", likes: 12, replies: 5, timestamp: "2025-09-26"},
        {id: 5, title: "Debugging tips for competitive programming", author: "Vamshi Kumar", category: "Coding Help", content: "Share your best debugging techniques for CP contests. Time is crucial during contests!", likes: 18, replies: 9, timestamp: "2025-09-25"},
        {id: 6, title: "Internship Interview Experiences", author: "", category: "Learning Resources", content: "Sharing my recent internship interview experiences at top tech companies. AMA about the process!", likes: 22, replies: 14, timestamp: "2025-09-24"},
        {id: 7, title: "New DSA practice platform launched", author: "Kishore", category: "Announcements", content: "We've launched our internal DSA practice platform with 500+ problems. Check it out in the Coding section!", likes: 35, replies: 8, timestamp: "2025-09-23"},
        {id: 8, title: "Machine Learning study roadmap", author: "Shabber", category: "Learning Resources", content: "Comprehensive ML roadmap for beginners. From linear regression to deep learning - a complete guide.", likes: 28, replies: 11, timestamp: "2025-09-22"}
    ],

    // NEW: Projects array for project management
    projects: [
        {id: 1, title: "E-Commerce Platform", description: "Full-stack e-commerce web application with user authentication, product catalog, shopping cart, and payment integration", techStack: ["React", "Node.js", "MongoDB", "Express"], teamMembers: ["Kannemadugu Dheeraj", "Vahid"], visibility: "public", reviews: [{reviewer: "Bhargavi D", text: "Great project! The UI is very clean and user-friendly.", date: "2025-09-25"}], stars: 8, createdBy: "Kannemadugu Dheeraj", createdDate: "2025-09-15"},
        {id: 2, title: "Chat Application", description: "Real-time messaging application with user authentication, private and group chats, file sharing capabilities", techStack: ["React", "Socket.io", "Node.js", "MongoDB"], teamMembers: ["K.Ashok", "M.Santhosh"], visibility: "public", reviews: [], stars: 5, createdBy: "K.Ashok", createdDate: "2025-09-20"}
    ],

    leaderboard: [
        {name: "K.Dheeraj", points: 1580, problems: 52, rank: 1},
        {name: "K.Ashok", points: 1420, problems: 48, rank: 2},
        {name: "M.Santhosh", points: 1250, problems: 42, rank: 3},
    ]
};

// Global variables
let currentProblem = null;
let currentQuiz = null;
let currentQuestionIndex = 0;
let quizAnswers = [];
let quizTimeLeft = 600; // 10 minutes
let quizTimer = null;
let currentReviewProject = null; // NEW: For project reviews

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 VTT Coding Hub loading...');
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    loadDashboard();
    updateProjectStats(); // NEW: Update project statistics
    console.log('✅ VTT Coding Hub loaded successfully!');
}

function setupEventListeners() {
    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', handleNavigation);
    });

    // Filters
    const difficultyFilter = document.getElementById('difficultyFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const jobTypeFilter = document.getElementById('jobTypeFilter');
    const jobSearchInput = document.getElementById('jobSearchInput');
    const forumSearchInput = document.getElementById('forumSearchInput');

    if (difficultyFilter) difficultyFilter.addEventListener('change', filterProblems);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProblems);
    if (jobTypeFilter) jobTypeFilter.addEventListener('change', filterJobs);
    if (jobSearchInput) jobSearchInput.addEventListener('input', filterJobs);
    if (forumSearchInput) forumSearchInput.addEventListener('input', filterForumPosts);

    // Category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', handleCategoryFilter);
    });

    // Language selector for code editor
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', updateCodeTemplate);
    }

    // NEW: Project form submissions
    const projectForm = document.getElementById('projectAddForm');
    if (projectForm) {
        projectForm.addEventListener('submit', handleProjectSubmit);
    }

    const reviewForm = document.getElementById('reviewAddForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmit);
    }
}

function handleNavigation(e) {
    const section = e.target.dataset.section;
    if (!section) return;

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    e.target.classList.add('active');

    // Show section
    showSection(section);
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');

        // Load section data
        switch(sectionName) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'coding':
                loadProblems();
                break;
            case 'quiz':
                // Quiz subjects loaded from HTML
                break;
            case 'projects': // NEW: Projects section
                loadProjects();
                updateProjectStats();
                break;
            case 'jobs':
                loadJobs();
                break;
            case 'forum':
                loadForum();
                break;
            case 'profile':
                // Profile loaded from HTML
                break;
            case 'admin':
                // Admin panel loaded from HTML
                break;
        }
    }
}

// Dashboard Functions
function loadDashboard() {
    // Update stats
    document.getElementById('problemsSolvedStat').textContent = appData.currentUser.problemsSolved;
    document.getElementById('pointsStat').textContent = appData.currentUser.points;
    document.getElementById('badgesStat').textContent = appData.currentUser.badges.length;
    document.getElementById('rankStat').textContent = '#1';

    loadLeaderboard();
}

function loadLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;

    leaderboardList.innerHTML = appData.leaderboard.map(user => `
        <div class="leaderboard-item">
            <div class="leaderboard-rank">${user.rank}</div>
            <div class="leaderboard-name">${user.name}</div>
            <div class="leaderboard-points">${user.points} pts</div>
        </div>
    `).join('');
}

// Coding Practice Functions
function loadProblems() {
    displayProblems(appData.problems);
}

function displayProblems(problems) {
    const problemsList = document.getElementById('problemsList');
    if (!problemsList) return;

    problemsList.innerHTML = problems.map(problem => `
        <div class="problem-card" onclick="openProblem(${problem.id})">
            <div class="problem-header">
                <div class="problem-title">${problem.title}</div>
                <div class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</div>
            </div>
            <div class="problem-description">${problem.description.substring(0, 120)}...</div>
            <div class="problem-footer">
                <span class="category-badge">${problem.category}</span>
                <span class="points-badge">${problem.points} points</span>
                <span class="solved-count">${problem.solved} solved</span>
            </div>
        </div>
    `).join('');
}

function filterProblems() {
    const difficultyFilter = document.getElementById('difficultyFilter').value;
    const categoryFilter = document.getElementById('categoryFilter').value;

    let filteredProblems = appData.problems;

    if (difficultyFilter) {
        filteredProblems = filteredProblems.filter(p => p.difficulty === difficultyFilter);
    }

    if (categoryFilter) {
        filteredProblems = filteredProblems.filter(p => p.category === categoryFilter);
    }

    displayProblems(filteredProblems);
}

function openProblem(problemId) {
    currentProblem = appData.problems.find(p => p.id === problemId);
    if (!currentProblem) return;

    // Update modal content
    document.getElementById('problemTitle').textContent = currentProblem.title;
    document.getElementById('problemDifficulty').textContent = currentProblem.difficulty;
    document.getElementById('problemDifficulty').className = `difficulty-badge ${currentProblem.difficulty}`;
    document.getElementById('problemCategory').textContent = currentProblem.category;
    document.getElementById('problemPoints').textContent = `${currentProblem.points} points`;
    document.getElementById('problemDescription').textContent = currentProblem.description;

    // Set code template
    updateCodeTemplate();

    // Show modal
    document.getElementById('problemModal').classList.remove('hidden');
}

function updateCodeTemplate() {
    const language = document.getElementById('languageSelect').value;
    const codeEditor = document.getElementById('codeEditor');

    let template = '';
    switch(language) {
        case 'cpp':
            template = `#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    // Write your solution here
    
};

int main() {
    Solution sol;
    // Test your solution
    return 0;
}`;
            break;
        case 'java':
            template = `import java.util.*;

class Solution {
    // Write your solution here
    
}

public class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();
        // Test your solution
    }
}`;
            break;
        case 'python':
            template = `class Solution:
    def solve(self):
        # Write your solution here
        pass

# Test your solution
if __name__ == "__main__":
    sol = Solution()
    # Add test cases here`;
            break;
    }

    codeEditor.value = template;
}

function runCode() {
    const code = document.getElementById('codeEditor').value;
    const language = document.getElementById('languageSelect').value;

    if (!code.trim()) {
        showToast('Please write some code first!', 'error');
        return;
    }

    // Simulate code execution
    const outputDiv = document.getElementById('codeOutput');
    const outputText = document.getElementById('outputText');

    outputDiv.classList.remove('hidden');
    outputText.textContent = 'Running code...';

    setTimeout(() => {
        const sampleOutput = `✅ Code compiled successfully!
Language: ${language.toUpperCase()}
Execution time: 0.12s

Sample Test Case:
Input: [2, 7, 11, 15], target = 9
Output: [0, 1]
Expected: [0, 1]

✅ Test case passed!`;

        outputText.textContent = sampleOutput;
        showToast('Code executed successfully! 🎉', 'success');
    }, 1500);
}

function submitCode() {
    const code = document.getElementById('codeEditor').value;

    if (!code.trim()) {
        showToast('Please write some code before submitting!', 'error');
        return;
    }

    // Simulate submission
    setTimeout(() => {
        const success = Math.random() > 0.2; // 80% success rate

        if (success) {
            showToast(`🎉 Accepted! You earned ${currentProblem.points} points!`, 'success');

            // Update user stats
            appData.currentUser.problemsSolved++;
            appData.currentUser.points += currentProblem.points;

            // Check for new badges
            checkBadges();

            closeModal();
            loadDashboard();
        } else {
            showToast('❌ Wrong Answer. Please check your logic!', 'error');
        }
    }, 2000);
}

function checkBadges() {
    const user = appData.currentUser;
    const newBadges = [];

    if (user.problemsSolved >= 25 && !user.badges.includes('Problem Solver Pro')) {
        newBadges.push('Problem Solver Pro');
    }

    newBadges.forEach(badge => {
        user.badges.push(badge);
        showToast(`🏆 New badge earned: ${badge}!`, 'success');
    });
}

// Quiz Functions
function startQuiz(subject) {
    if (!appData.quizzes[subject]) return;

    currentQuiz = {
        subject: subject,
        questions: appData.quizzes[subject],
        startTime: Date.now()
    };

    currentQuestionIndex = 0;
    quizAnswers = new Array(currentQuiz.questions.length).fill(-1);
    quizTimeLeft = 600; // 10 minutes

    // Update modal
    document.getElementById('quizTitle').textContent = `${subject} Quiz`;

    // Start timer
    startQuizTimer();

    // Load first question
    loadQuizQuestion();

    // Show modal
    document.getElementById('quizModal').classList.remove('hidden');
}

function startQuizTimer() {
    quizTimer = setInterval(() => {
        quizTimeLeft--;
        updateQuizTimer();

        if (quizTimeLeft <= 0) {
            finishQuiz();
        }
    }, 1000);
}

function updateQuizTimer() {
    const minutes = Math.floor(quizTimeLeft / 60);
    const seconds = quizTimeLeft % 60;
    document.getElementById('quizTimer').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function loadQuizQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];

    // Update question
    document.getElementById('questionText').textContent = question.question;

    // Update progress
    const progress = ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('quizProgress').style.width = `${progress}%`;
    document.getElementById('questionCounter').textContent = 
        `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;

    // Update options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = question.options.map((option, index) => `
        <div class="option ${quizAnswers[currentQuestionIndex] === index ? 'selected' : ''}" 
             onclick="selectOption(${index})">
            ${String.fromCharCode(65 + index)}. ${option}
        </div>
    `).join('');

    // Update buttons
    document.getElementById('prevQuestionBtn').disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === currentQuiz.questions.length - 1) {
        document.getElementById('nextQuestionBtn').classList.add('hidden');
        document.getElementById('finishQuizBtn').classList.remove('hidden');
    } else {
        document.getElementById('nextQuestionBtn').classList.remove('hidden');
        document.getElementById('finishQuizBtn').classList.add('hidden');
    }
}

function selectOption(index) {
    quizAnswers[currentQuestionIndex] = index;

    // Update UI
    document.querySelectorAll('.option').forEach((option, i) => {
        option.classList.toggle('selected', i === index);
    });
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuizQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        loadQuizQuestion();
    }
}

function finishQuiz() {
    clearInterval(quizTimer);

    // Calculate score
    let correct = 0;
    currentQuiz.questions.forEach((question, index) => {
        if (quizAnswers[index] === question.correct) {
            correct++;
        }
    });

    const score = Math.round((correct / currentQuiz.questions.length) * 100);

    // Show results
    alert(`Quiz Completed! 🎉\n\nScore: ${score}%\nCorrect: ${correct}/${currentQuiz.questions.length}\n\n${score >= 90 ? '🏆 Excellent!' : score >= 70 ? '👍 Good job!' : '📚 Keep practicing!'}`);

    // Award badge if high score
    if (score >= 90 && !appData.currentUser.badges.includes('Quiz Master Pro')) {
        appData.currentUser.badges.push('Quiz Master Pro');
        showToast('🏆 New badge: Quiz Master Pro!', 'success');
    }

    closeQuizModal();
}

function closeQuizModal() {
    document.getElementById('quizModal').classList.add('hidden');
    if (quizTimer) {
        clearInterval(quizTimer);
        quizTimer = null;
    }
}

// NEW: Project Management Functions
function loadProjects() {
    displayProjects();
}

function updateProjectStats() {
    const user = appData.currentUser;
    const totalProjects = appData.projects.filter(p => p.visibility === 'public' || p.teamMembers.includes(user.name)).length;
    const myProjects = appData.projects.filter(p => p.teamMembers.includes(user.name)).length;
    const totalStars = appData.projects.reduce((sum, p) => sum + p.stars, 0);

    const totalProjectsEl = document.getElementById('totalProjects');
    const myProjectsEl = document.getElementById('myProjects');
    const starredProjectsEl = document.getElementById('starredProjects');

    if (totalProjectsEl) totalProjectsEl.textContent = totalProjects;
    if (myProjectsEl) myProjectsEl.textContent = myProjects;
    if (starredProjectsEl) starredProjectsEl.textContent = totalStars;
}

function displayProjects() {
    const container = document.getElementById('projectsList');
    if (!container) return;

    const user = appData.currentUser;
    const visibleProjects = appData.projects.filter(proj =>
        proj.visibility === 'public' || proj.teamMembers.includes(user.name)
    );

    container.innerHTML = visibleProjects.length ? visibleProjects.map(project => `
        <div class="project-card">
            <div class="project-header">
                <h3>${project.title}</h3>
                <div class="project-visibility">
                    <i class="fas fa-${project.visibility === 'public' ? 'globe' : 'lock'}"></i>
                    ${project.visibility}
                </div>
            </div>
            <p class="project-description">${project.description}</p>
            
            <div class="project-meta">
                <div class="tech-stack">
                    <strong>Tech Stack:</strong>
                    ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-team">
                    <strong>Team:</strong> ${project.teamMembers.join(', ')}
                </div>
            </div>
            
            <div class="project-stats">
                <span class="project-stars">
                    <i class="fas fa-star"></i> ${project.stars} stars
                </span>
                <span class="project-reviews">
                    <i class="fas fa-comment"></i> ${project.reviews.length} reviews
                </span>
            </div>
            
            <div class="project-actions">
                <button class="btn-primary" onclick="openProjectReviews(${project.id})">
                    <i class="fas fa-comments"></i> Reviews
                </button>
                <button class="btn-secondary" onclick="starProject(${project.id})">
                    <i class="fas fa-star"></i> Star
                </button>
            </div>
        </div>
    `).join('') : '<p>No projects to show.</p>';
}

function openProjectAddModal() {
    document.getElementById('projectAddModal').classList.remove('hidden');
}

function closeProjectAddModal() {
    document.getElementById('projectAddModal').classList.add('hidden');
    document.getElementById('projectAddForm').reset();
}

function handleProjectSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('projectTitle').value.trim();
    const description = document.getElementById('projectDescription').value.trim();
    const techStack = document.getElementById('projectTech').value.trim().split(',').map(s => s.trim());
    let teamMembers = document.getElementById('projectTeam').value.trim().split(',').map(s => s.trim()).filter(s => s);
    const visibility = document.getElementById('projectVisibility').value;

    if (!title || !description) {
        showToast('Please fill all required fields!', 'error');
        return;
    }

    // Add current user to team if not already included
    if (!teamMembers.includes(appData.currentUser.name)) {
        teamMembers.unshift(appData.currentUser.name);
    }

    const newProject = {
        id: appData.projects.length + 1,
        title,
        description,
        techStack,
        teamMembers,
        visibility,
        reviews: [],
        stars: 0,
        createdBy: appData.currentUser.name,
        createdDate: new Date().toISOString().split('T')[0]
    };

    appData.projects.push(newProject);
    closeProjectAddModal();
    showToast('Project created successfully! 🎉', 'success');
    displayProjects();
    updateProjectStats();
}

function starProject(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    if (project) {
        project.stars++;
        displayProjects();
        updateProjectStats();
        showToast(`⭐ You starred "${project.title}"!`, 'info');
    }
}

function openProjectReviews(projectId) {
    currentReviewProject = appData.projects.find(p => p.id === projectId);
    if (!currentReviewProject) return;

    document.getElementById('reviewProjectTitle').textContent = `Reviews for "${currentReviewProject.title}"`;
    displayReviews();
    document.getElementById('projectReviewModal').classList.remove('hidden');
}

function displayReviews() {
    const reviewList = document.getElementById('reviewList');
    if (!reviewList || !currentReviewProject) return;

    if (currentReviewProject.reviews.length === 0) {
        reviewList.innerHTML = '<p>No reviews yet. Be the first to review this project!</p>';
        return;
    }

    reviewList.innerHTML = currentReviewProject.reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <strong>${review.reviewer}</strong>
                <span class="review-date">${review.date}</span>
            </div>
            <p class="review-text">${review.text}</p>
        </div>
    `).join('');
}

function closeProjectReviewModal() {
    document.getElementById('projectReviewModal').classList.add('hidden');
    currentReviewProject = null;
}

function handleReviewSubmit(e) {
    e.preventDefault();

    if (!currentReviewProject) return;

    const reviewText = document.getElementById('reviewText').value.trim();
    if (!reviewText) {
        showToast('Please write a review!', 'error');
        return;
    }

    currentReviewProject.reviews.push({
        reviewer: appData.currentUser.name,
        text: reviewText,
        date: new Date().toLocaleDateString()
    });

    document.getElementById('reviewText').value = '';
    displayReviews();
    displayProjects(); // Update the project card
    showToast('Review added successfully! 💬', 'success');
}

// Jobs Functions
function loadJobs() {
    displayJobs(appData.jobs);
}

function displayJobs(jobs) {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;

    jobsList.innerHTML = jobs.map(job => `
        <div class="job-card">
            <div class="job-header">
                <div>
                    <div class="job-title">${job.title}</div>
                    <div class="job-company">${job.company}</div>
                </div>
                <div class="job-type ${job.type}">${job.type}</div>
            </div>
            <div class="job-description">${job.description}</div>
            <div class="job-details">
                <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                <span><i class="fas fa-rupee-sign"></i> ${job.salary}</span>
                <span><i class="fas fa-calendar"></i> ${job.deadline}</span>
            </div>
            <div class="job-requirements">
                <strong>Requirements:</strong>
                ${job.requirements.map(req => `<span class="requirement-tag">${req}</span>`).join('')}
            </div>
            <div class="job-actions">
                <button class="btn-primary" onclick="applyJob(${job.id})">
                    <i class="fas fa-paper-plane"></i> Apply
                </button>
                <button class="btn-secondary" onclick="saveJob(${job.id})">
                    <i class="fas fa-bookmark"></i> Save
                </button>
            </div>
        </div>
    `).join('');
}

function filterJobs() {
    const typeFilter = document.getElementById('jobTypeFilter').value;
    const searchTerm = document.getElementById('jobSearchInput').value.toLowerCase();

    let filteredJobs = appData.jobs;

    if (typeFilter) {
        filteredJobs = filteredJobs.filter(job => job.type === typeFilter);
    }

    if (searchTerm) {
        filteredJobs = filteredJobs.filter(job => 
            job.title.toLowerCase().includes(searchTerm) ||
            job.company.toLowerCase().includes(searchTerm) ||
            job.description.toLowerCase().includes(searchTerm)
        );
    }

    displayJobs(filteredJobs);
}

function applyJob(jobId) {
    const job = appData.jobs.find(j => j.id === jobId);
    showToast(`Application submitted for ${job.title}! 🎉`, 'success');
}

function saveJob(jobId) {
    const job = appData.jobs.find(j => j.id === jobId);
    showToast(`${job.title} saved to favorites! 💾`, 'info');
}

// Forum Functions
function loadForum() {
    displayForumPosts(appData.forum);
}

function displayForumPosts(posts) {
    const forumPosts = document.getElementById('forumPosts');
    if (!forumPosts) return;

    forumPosts.innerHTML = posts.map(post => `
        <div class="forum-post">
            <div class="post-header">
                <div class="post-title">${post.title}</div>
                <div class="post-meta">
                    By ${post.author} • ${post.timestamp} • ${post.category}
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <div class="post-action" onclick="likePost(${post.id})">
                    <i class="fas fa-heart"></i> ${post.likes} likes
                </div>
                <div class="post-action" onclick="replyPost(${post.id})">
                    <i class="fas fa-comment"></i> ${post.replies} replies
                </div>
                <div class="post-action">
                    <i class="fas fa-tag"></i> ${post.category}
                </div>
            </div>
        </div>
    `).join('');
}

function handleCategoryFilter(e) {
    const category = e.target.dataset.category;

    // Update active tab
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    e.target.classList.add('active');

    // Filter posts
    let filteredPosts = appData.forum;
    if (category !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === category);
    }

    displayForumPosts(filteredPosts);
}

function filterForumPosts() {
    const searchTerm = document.getElementById('forumSearchInput').value.toLowerCase();

    const filteredPosts = appData.forum.filter(post =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.content.toLowerCase().includes(searchTerm) ||
        post.author.toLowerCase().includes(searchTerm)
    );

    displayForumPosts(filteredPosts);
}

function likePost(postId) {
    const post = appData.forum.find(p => p.id === postId);
    if (post) {
        post.likes++;
        displayForumPosts(appData.forum);
        showToast('Post liked! 👍', 'success');
    }
}

function replyPost(postId) {
    const reply = prompt('Enter your reply:');
    if (reply && reply.trim()) {
        const post = appData.forum.find(p => p.id === postId);
        if (post) {
            post.replies++;
            showToast('Reply added! 💬', 'success');
            displayForumPosts(appData.forum);
        }
    }
}

function createNewPost() {
    const title = prompt('Post Title:');
    if (!title) return;

    const content = prompt('Post Content:');
    if (!content) return;

    const category = prompt('Category (Coding Help, Announcements, Learning Resources, General):') || 'General';

    const newPost = {
        id: appData.forum.length + 1,
        title: title,
        author: appData.currentUser.name,
        category: category,
        content: content,
        likes: 0,
        replies: 0,
        timestamp: new Date().toISOString().split('T')[0]
    };

    appData.forum.unshift(newPost);
    displayForumPosts(appData.forum);
    showToast('Post created successfully! 📝', 'success');
}

// Admin Functions
function addNewProblem() {
    const title = prompt('Problem Title:');
    if (!title) return;

    const difficulty = prompt('Difficulty (Easy, Medium, Hard):') || 'Easy';
    const category = prompt('Category:') || 'General';
    const description = prompt('Problem Description:');
    const points = parseInt(prompt('Points:')) || 10;

    if (description) {
        const newProblem = {
            id: appData.problems.length + 1,
            title: title,
            difficulty: difficulty,
            category: category,
            description: description,
            points: points,
            solved: 0
        };

        appData.problems.push(newProblem);
        showToast('Problem added successfully! ✅', 'success');

        // Refresh if on coding page
        if (document.getElementById('coding').classList.contains('active')) {
            loadProblems();
        }
    }
}

function addNewJob() {
    const title = prompt('Job Title:');
    if (!title) return;

    const company = prompt('Company Name:');
    const type = prompt('Type (Internship, Full-time):') || 'Full-time';
    const location = prompt('Location:');
    const description = prompt('Job Description:');
    const salary = prompt('Salary/Stipend:');
    const deadline = prompt('Deadline (YYYY-MM-DD):');

    if (company && description) {
        const newJob = {
            id: appData.jobs.length + 1,
            title: title,
            company: company,
            type: type,
            location: location || 'Remote',
            description: description,
            salary: salary || 'Competitive',
            deadline: deadline || '2025-12-31',
            requirements: ['As per JD']
        };

        appData.jobs.push(newJob);
        showToast('Job posted successfully! 💼', 'success');

        // Refresh if on jobs page
        if (document.getElementById('jobs').classList.contains('active')) {
            loadJobs();
        }
    }
}

function viewAnalytics() {
    alert(`📊 Platform Analytics\n\n👥 Total Users: 156\n💻 Problems Solved: 2,847\n📚 Quizzes Taken: 1,234\n💼 Job Applications: 89\n💬 Forum Posts: 234\n🚀 Projects: ${appData.projects.length}\n\n📈 Platform is growing! 🎉`);
}

function moderateForum() {
    showToast('Forum moderation panel opened! 🛡️', 'info');
}

// Utility Functions
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');

    // Set icon based on type
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };

    toastIcon.className = `toast-icon ${icons[type]}`;
    toastMessage.textContent = message;

    // Set toast type
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');

    // Auto hide after 3 seconds
    setTimeout(() => {
        hideToast();
    }, 3000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('hidden');
}

console.log('✅ VTT Coding Hub loaded successfully!');