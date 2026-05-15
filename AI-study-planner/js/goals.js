// Goals functionality
let goals = [];

const motivationalQuotes = [
    "The only impossible journey is the one you never begin. - Tony Robbins",
    "Success is not final, failure is not fatal. - Winston Churchill",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "It does not matter how slowly you go as long as you do not stop. - Confucius",
    "Everything you want is on the other side of fear. - George Addair",
    "Success is the sum of small efforts repeated day in and day out. - Robert Collier",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Your limitation—it's only your imagination. Rise above it."
];

// Load goals from localStorage
function loadGoals() {
    const saved = localStorage.getItem('goals');
    if (saved) {
        goals = JSON.parse(saved);
    } else {
        // Add sample goals
        goals = [
            { id: 1, text: 'Complete JavaScript course', category: 'skill', completed: false },
            { id: 2, text: 'Score 90% in Math exam', category: 'academic', completed: false },
            { id: 3, text: 'Read 2 tech books', category: 'study', completed: false }
        ];
        saveGoals();
    }
    renderGoals();
    updateStats();
}

// Save goals to localStorage
function saveGoals() {
    localStorage.setItem('goals', JSON.stringify(goals));
}

// Add goal
function addGoal() {
    const input = document.getElementById('goal-input');
    const category = document.getElementById('goal-category').value;
    const text = input.value.trim();

    if (!text) {
        alert('Please enter a goal');
        return;
    }

    goals.push({
        id: Date.now(),
        text,
        category,
        completed: false
    });

    input.value = '';
    saveGoals();
    renderGoals();
    updateStats();
}

// Toggle goal completion
function toggleGoal(id) {
    const goal = goals.find(g => g.id === id);
    if (goal) {
        goal.completed = !goal.completed;
        saveGoals();
        renderGoals();
        updateStats();
    }
}

// Remove goal
function removeGoal(id) {
    if (confirm('Delete this goal?')) {
        goals = goals.filter(g => g.id !== id);
        saveGoals();
        renderGoals();
        updateStats();
    }
}

// Render goals
function renderGoals() {
    const list = document.getElementById('goals-list');

    if (goals.length === 0) {
        list.innerHTML = '<div class="empty-state"><h3>No goals yet</h3><p>Create your first goal to get started!</p></div>';
        return;
    }

    list.innerHTML = goals.map(goal => `
        <div class="goal-item ${goal.completed ? 'completed' : ''}" onclick="toggleGoal(${goal.id})">
            <div class="goal-checkbox"></div>
            <div class="goal-content">
                <div class="goal-title">${goal.text}</div>
                <span class="goal-category">${goal.category}</span>
            </div>
            <button class="goal-remove" onclick="removeGoal(${goal.id}); event.stopPropagation();">✕</button>
        </div>
    `).join('');
}

// Update statistics
function updateStats() {
    const total = goals.length;
    const completed = goals.filter(g => g.completed).length;
    const inProgress = total - completed;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById('total-goals').textContent = total;
    document.getElementById('completed-goals').textContent = completed;
    document.getElementById('progress-goals').textContent = inProgress;
    document.getElementById('completion-percent').textContent = percentage + '%';
    document.getElementById('progress-value').textContent = completed;

    // Update progress ring
    const circumference = 565.48;
    const offset = circumference - (percentage / 100) * circumference;
    document.querySelector('.progress-ring-fill').style.strokeDashoffset = offset;
}

// Get new motivational quote
function getNewQuote() {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    document.getElementById('quote-text').textContent = `"${randomQuote}"`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadGoals();
    getNewQuote();

    // Enter key to add goal
    document.getElementById('goal-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addGoal();
        }
    });
});