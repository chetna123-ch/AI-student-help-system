// Chatbot responses
const responses = {
    'study tips': [
        "Great question! Here are some effective study tips: 1) Use active recall instead of passive reading. 2) Space out your study sessions (spaced repetition). 3) Teach the material to someone else. 4) Get enough sleep - your brain consolidates memories during sleep. 5) Stay hydrated and eat brain-boosting foods like nuts and berries.",
        "For better study habits: Create a dedicated study space, use the Pomodoro technique (25 minutes study + 5 minutes break), and review your notes within 24 hours of class. Also, try mind mapping for visual learners!"
    ],
    'time management': [
        "Time management is crucial for students! Try the Eisenhower Matrix to prioritize tasks: divide them into urgent/important categories. Use a planner or digital calendar to schedule your day. Remember to include buffer time between activities and stick to your schedule while being flexible.",
        "Effective time management tips: Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound). Use time-blocking in your calendar. Review your week every Sunday and adjust as needed. Don't forget to schedule breaks and leisure time!"
    ],
    'exam preparation': [
        "For exam prep: Start early and create a study schedule. Focus on understanding concepts rather than memorizing. Practice with past papers. Get 7-8 hours of sleep before the exam. During the exam, read questions carefully and manage your time wisely.",
        "Exam preparation strategy: 1) Review syllabus and create topic-wise plan. 2) Use active learning techniques. 3) Join study groups for discussion. 4) Take regular mock tests. 5) Focus on weak areas. 6) Maintain health during prep period."
    ],
    'motivation': [
        "Staying motivated can be challenging! Set small, achievable goals and celebrate when you reach them. Visualize your success. Surround yourself with positive people. Remember why you started your educational journey. Take breaks to avoid burnout.",
        "Motivation boosters: Create a vision board of your goals. Listen to inspiring podcasts. Reward yourself after completing tasks. Track your progress visually. Find an accountability partner. Remember that consistency beats perfection!"
    ],
    'career guidance': [
        "For career guidance: Identify your interests and strengths. Research different career paths. Network with professionals in your field of interest. Gain practical experience through internships. Keep learning and updating your skills.",
        "Career planning tips: 1) Self-assessment of skills and interests. 2) Research industry trends. 3) Build a professional network. 4) Gain relevant experience. 5) Set career goals. 6) Continuous learning and skill development."
    ],
    'default': [
        "I'm here to help with your study-related questions! You can ask me about study tips, time management, exam preparation, motivation, or career guidance. What would you like to know?",
        "Feel free to ask me anything about studying effectively, managing your time, preparing for exams, staying motivated, or planning your career. I'm here to support your academic journey!",
        "I'm your AI study assistant! I can provide advice on study techniques, time management, exam strategies, motivation tips, and career guidance. What topic interests you most?"
    ]
};

// DOM elements
const chatMessages = document.getElementById('chat-messages');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');

// Send message function
function sendMessage() {
    const message = messageInput.value.trim();
    if (message === '') return;

    addMessage(message, 'user');
    messageInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Simulate AI response delay
    setTimeout(() => {
        hideTypingIndicator();
        generateResponse(message.toLowerCase());
    }, 1000 + Math.random() * 2000);
}

// Handle quick message buttons
function sendQuickMessage(topic) {
    addMessage(topic, 'user');

    showTypingIndicator();

    setTimeout(() => {
        hideTypingIndicator();
        generateResponse(topic);
    }, 1000 + Math.random() * 2000);
}

// Generate AI response
function generateResponse(userMessage) {
    let responseCategory = 'default';

    // Determine response category based on keywords
    if (userMessage.includes('study') || userMessage.includes('learn') || userMessage.includes('tips')) {
        responseCategory = 'study tips';
    } else if (userMessage.includes('time') || userMessage.includes('manage') || userMessage.includes('schedule')) {
        responseCategory = 'time management';
    } else if (userMessage.includes('exam') || userMessage.includes('test') || userMessage.includes('prepare')) {
        responseCategory = 'exam preparation';
    } else if (userMessage.includes('motivat') || userMessage.includes('inspire') || userMessage.includes('lazy')) {
        responseCategory = 'motivation';
    } else if (userMessage.includes('career') || userMessage.includes('job') || userMessage.includes('future')) {
        responseCategory = 'career guidance';
    }

    const responsesArray = responses[responseCategory];
    const randomResponse = responsesArray[Math.floor(Math.random() * responsesArray.length)];

    addMessage(randomResponse, 'bot');
}

// Add message to chat
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const avatar = sender === 'bot' ? '🤖' : '👤';
    const avatarBg = sender === 'bot' ? 'linear-gradient(45deg, #8b5cf6, #06b6d4)' : 'linear-gradient(45deg, #10b981, #06b6d4)';

    messageDiv.innerHTML = `
        <div class="message-avatar" style="background: ${avatarBg}">${avatar}</div>
        <div class="message-content">
            <p>${content}</p>
            <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-message';
    typingDiv.id = 'typing-indicator';

    typingDiv.innerHTML = `
        <div class="message-avatar" style="background: linear-gradient(45deg, #8b5cf6, #06b6d4)">🤖</div>
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;

    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Handle Enter key press
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    messageInput.focus();
});