// Add new education entry
function addEducation() {
    const educationEntries = document.getElementById('education-entries');
    const newEntry = document.createElement('div');
    newEntry.className = 'education-entry';
    newEntry.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label>Degree</label>
                <input type="text" placeholder="Bachelor of Science in Computer Science">
            </div>
            <div class="form-group">
                <label>University</label>
                <input type="text" placeholder="University Name">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Graduation Year</label>
                <input type="text" placeholder="2024">
            </div>
            <div class="form-group">
                <label>GPA</label>
                <input type="text" placeholder="3.8/4.0">
            </div>
        </div>
        <button type="button" class="add-btn" style="background: rgba(239, 68, 68, 0.2); border-color: rgba(239, 68, 68, 0.5); color: #fff; margin-top: 0;" onclick="this.parentElement.remove()">- Remove</button>
    `;
    educationEntries.appendChild(newEntry);
}

// Add new experience entry
function addExperience() {
    const experienceEntries = document.getElementById('experience-entries');
    const newEntry = document.createElement('div');
    newEntry.className = 'experience-entry';
    newEntry.innerHTML = `
        <div class="form-group">
            <label>Job Title</label>
            <input type="text" placeholder="Software Developer Intern">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Company</label>
                <input type="text" placeholder="Tech Company Inc.">
            </div>
            <div class="form-group">
                <label>Duration</label>
                <input type="text" placeholder="June 2023 - August 2023">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
        </div>
        <button type="button" class="add-btn" style="background: rgba(239, 68, 68, 0.2); border-color: rgba(239, 68, 68, 0.5); color: #fff; margin-top: 0;" onclick="this.parentElement.remove()">- Remove</button>
    `;
    experienceEntries.appendChild(newEntry);
}

// Add new project entry
function addProject() {
    const projectEntries = document.getElementById('project-entries');
    const newEntry = document.createElement('div');
    newEntry.className = 'project-entry';
    newEntry.innerHTML = `
        <div class="form-group">
            <label>Project Name</label>
            <input type="text" placeholder="AI Student Planner">
        </div>
        <div class="form-group">
            <label>Technologies</label>
            <input type="text" placeholder="HTML, CSS, JavaScript, Chart.js">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea rows="3" placeholder="Describe the project, your role, and key features..."></textarea>
        </div>
        <div class="form-group">
            <label>Project Link (Optional)</label>
            <input type="url" placeholder="https://github.com/username/project">
        </div>
        <button type="button" class="add-btn" style="background: rgba(239, 68, 68, 0.2); border-color: rgba(239, 68, 68, 0.5); color: #fff; margin-top: 0;" onclick="this.parentElement.remove()">- Remove</button>
    `;
    projectEntries.appendChild(newEntry);
}

// Generate resume from form data
function generateResume() {
    const fullName = document.getElementById('full-name').value || 'Your Name';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '(555) 123-4567';
    const address = document.getElementById('address').value || 'City, State';
    const linkedin = document.getElementById('linkedin').value;
    const summary = document.getElementById('summary').value || 'Your professional summary will appear here...';
    const skills = document.getElementById('skills').value;

    // Update header
    document.getElementById('preview-name').textContent = fullName;
    document.getElementById('preview-email').textContent = email;
    document.getElementById('preview-phone').textContent = phone;
    document.getElementById('preview-address').textContent = address;

    if (linkedin) {
        document.getElementById('preview-linkedin').style.display = 'block';
        document.querySelector('#preview-linkedin a').href = linkedin;
    }

    // Update summary
    document.getElementById('preview-summary').textContent = summary;

    // Update skills
    if (skills) {
        const skillsArray = skills.split(',').map(skill => skill.trim());
        document.getElementById('preview-skills').innerHTML = skillsArray
            .map(skill => `<span class="skill-tag">${skill}</span>`)
            .join('');
    }

    // Update education
    const educationInputs = document.querySelectorAll('.education-entry');
    let educationHTML = '';
    educationInputs.forEach(entry => {
        const inputs = entry.querySelectorAll('input');
        if (inputs[0].value) {
            educationHTML += `
                <div class="education-item">
                    <h3>${inputs[0].value}</h3>
                    <p>${inputs[1].value} | ${inputs[2].value} | GPA: ${inputs[3].value}</p>
                </div>
            `;
        }
    });
    document.getElementById('preview-education').innerHTML = educationHTML || '<p>No education added</p>';

    // Update experience
    const experienceInputs = document.querySelectorAll('.experience-entry');
    let experienceHTML = '';
    experienceInputs.forEach(entry => {
        const inputs = entry.querySelectorAll('input');
        const textarea = entry.querySelector('textarea');
        if (inputs[0].value) {
            experienceHTML += `
                <div class="experience-item">
                    <h3>${inputs[0].value}</h3>
                    <p class="company-duration">${inputs[1].value} | ${inputs[2].value}</p>
                    <p>${textarea.value}</p>
                </div>
            `;
        }
    });
    document.getElementById('preview-experience').innerHTML = experienceHTML || '<p>No experience added</p>';

    // Update projects
    const projectInputs = document.querySelectorAll('.project-entry');
    let projectHTML = '';
    projectInputs.forEach(entry => {
        const inputs = entry.querySelectorAll('input');
        const textareas = entry.querySelectorAll('textarea');
        if (inputs[0].value) {
            const projectLink = inputs[3].value ? `<a href="${inputs[3].value}" class="project-link" target="_blank">View Project</a>` : '';
            projectHTML += `
                <div class="project-item">
                    <h3>${inputs[0].value}</h3>
                    <p class="project-tech">Technologies: ${inputs[1].value}</p>
                    <p>${textareas[0].value}</p>
                    ${projectLink}
                </div>
            `;
        }
    });
    document.getElementById('preview-projects').innerHTML = projectHTML || '<p>No projects added</p>';

    alert('Resume generated successfully! You can now preview or download it.');
}

// Download resume as PDF
function downloadResume() {
    const resumePaper = document.querySelector('.resume-paper');
    const fullName = document.getElementById('full-name').value || 'Resume';

    // Note: This uses a simple approach. For production, use a library like html2pdf or jspdf
    const printContent = resumePaper.innerHTML;
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${fullName} - Resume</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; }
                .resume-header { text-align: center; border-bottom: 2px solid #8b5cf6; padding-bottom: 15px; margin-bottom: 15px; }
                .resume-section { margin: 15px 0; }
                .resume-section h2 { color: #8b5cf6; border-bottom: 1px solid #8b5cf6; padding-bottom: 5px; }
                .skill-tag { background: #8b5cf6; color: white; padding: 4px 8px; border-radius: 20px; margin-right: 5px; }
            </style>
        </head>
        <body>
            ${printContent}
        </body>
        </html>
    `);
    printWindow.document.close();
    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// Toggle preview visibility
function togglePreview() {
    const preview = document.getElementById('resume-preview');
    preview.style.display = preview.style.display === 'none' ? 'block' : 'none';
}

// Auto-save to localStorage
function autoSave() {
    const formData = {
        fullName: document.getElementById('full-name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        linkedin: document.getElementById('linkedin').value,
        summary: document.getElementById('summary').value,
        skills: document.getElementById('skills').value
    };
    localStorage.setItem('resumeData', JSON.stringify(formData));
}

// Load saved data
function loadSavedData() {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('full-name').value = data.fullName || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('address').value = data.address || '';
        document.getElementById('linkedin').value = data.linkedin || '';
        document.getElementById('summary').value = data.summary || '';
        document.getElementById('skills').value = data.skills || '';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();

    // Auto-save on input
    document.getElementById('resume-form').addEventListener('input', autoSave);

    // Generate resume on page load
    generateResume();
});