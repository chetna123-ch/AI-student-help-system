// Timetable functionality
function generateTimetable() {
    const subject = document.getElementById('subject-input').value || 'Subject';
    const hours = parseInt(document.getElementById('hours-input').value) || 2;
    const examDate = document.getElementById('exam-date').value;

    if (!examDate) {
        alert('Please select an exam date');
        return;
    }

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const grid = document.getElementById('timetable-grid');
    grid.innerHTML = '';

    days.forEach((day, index) => {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'timetable-day';
        
        // Vary study hours by day for more realistic schedule
        let dayHours = hours;
        if (day === 'Saturday' || day === 'Sunday') {
            dayHours = Math.ceil(hours * 1.5);
        }

        dayDiv.innerHTML = `
            <h3>${day}</h3>
            <p>Study Time</p>
            <div class="study-hours">${dayHours}h</div>
            <div class="subject">${subject}</div>
        `;
        grid.appendChild(dayDiv);
    });

    alert(`Timetable generated! ${subject} study sessions created for ${getDaysUntilExam(examDate)} days until exam.`);
}

function getDaysUntilExam(examDate) {
    const exam = new Date(examDate);
    const today = new Date();
    const diff = exam - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function applyTemplate(templateType) {
    const now = new Date();
    const futureDate = new Date(now.getTime() + (14 * 24 * 60 * 60 * 1000)); // 2 weeks
    const dateString = futureDate.toISOString().split('T')[0];
    
    document.getElementById('exam-date').value = dateString;

    switch(templateType) {
        case 'balanced':
            document.getElementById('subject-input').value = 'Multiple Subjects';
            document.getElementById('hours-input').value = 2;
            break;
        case 'intensive':
            document.getElementById('subject-input').value = 'Intensive Study';
            document.getElementById('hours-input').value = 4;
            break;
        case 'weekend':
            document.getElementById('subject-input').value = 'Weekend Focus';
            document.getElementById('hours-input').value = 1;
            break;
        case 'gradual':
            document.getElementById('subject-input').value = 'Gradual Build-up';
            document.getElementById('hours-input').value = 3;
            break;
    }

    generateTimetable();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set default exam date to 2 weeks from now
    const futureDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    const dateString = futureDate.toISOString().split('T')[0];
    document.getElementById('exam-date').value = dateString;
});