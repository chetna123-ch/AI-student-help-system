// Notes functionality
let notes = [];
let allTags = new Set();

// Load notes from localStorage
function loadNotes() {
    const saved = localStorage.getItem('notes');
    if (saved) {
        notes = JSON.parse(saved);
        notes.forEach(note => {
            note.tags.forEach(tag => allTags.add(tag));
        });
    }
    renderNotes();
    updateFilterTags();
}

// Save notes to localStorage
function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

// Add note
function addNote() {
    const title = document.getElementById('note-title').value.trim();
    const content = document.getElementById('note-content').value.trim();
    const tagsInput = document.getElementById('note-tags').value.trim();

    if (!title || !content) {
        alert('Please enter a title and content');
        return;
    }

    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(t => t) : [];
    
    const note = {
        id: Date.now(),
        title,
        content,
        tags,
        created: new Date().toLocaleDateString()
    };

    notes.unshift(note);
    tags.forEach(tag => allTags.add(tag));

    // Clear form
    document.getElementById('note-title').value = '';
    document.getElementById('note-content').value = '';
    document.getElementById('note-tags').value = '';

    saveNotes();
    renderNotes();
    updateFilterTags();
}

// Delete note
function deleteNote(id) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes = notes.filter(note => note.id !== id);
        saveNotes();
        renderNotes();
    }
}

// Edit note (simple implementation)
function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (note) {
        document.getElementById('note-title').value = note.title;
        document.getElementById('note-content').value = note.content;
        document.getElementById('note-tags').value = note.tags.join(', ');
        deleteNote(id);
        document.getElementById('note-title').focus();
    }
}

// Render notes
function renderNotes() {
    const grid = document.getElementById('notes-grid');
    
    if (notes.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1/-1"><h2>No notes yet</h2><p>Create your first note to get started!</p></div>';
        return;
    }

    grid.innerHTML = notes.map(note => `
        <div class="note-card">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            ${note.tags.length > 0 ? `
                <div class="note-tags">
                    ${note.tags.map(tag => `<span class="note-tag">#${tag}</span>`).join('')}
                </div>
            ` : ''}
            <small style="color: rgba(255, 255, 255, 0.6); margin-bottom: 1rem;">${note.created}</small>
            <div class="note-actions">
                <button class="note-btn" onclick="editNote(${note.id})">Edit</button>
                <button class="note-btn delete-btn" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Filter notes
function filterNotes() {
    const searchTerm = document.getElementById('search-notes').value.toLowerCase();
    const activeTags = Array.from(document.querySelectorAll('.filter-tag.active')).map(btn => btn.dataset.tag);

    const filtered = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchTerm) ||
                            note.content.toLowerCase().includes(searchTerm);
        
        if (activeTags.length === 0) return matchesSearch;
        
        const matchesTags = activeTags.some(tag => note.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    renderFilteredNotes(filtered);
}

// Render filtered notes
function renderFilteredNotes(filteredNotes) {
    const grid = document.getElementById('notes-grid');
    
    if (filteredNotes.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1/-1"><h2>No notes found</h2><p>Try adjusting your search or filter.</p></div>';
        return;
    }

    grid.innerHTML = filteredNotes.map(note => `
        <div class="note-card">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            ${note.tags.length > 0 ? `
                <div class="note-tags">
                    ${note.tags.map(tag => `<span class="note-tag">#${tag}</span>`).join('')}
                </div>
            ` : ''}
            <small style="color: rgba(255, 255, 255, 0.6); margin-bottom: 1rem;">${note.created}</small>
            <div class="note-actions">
                <button class="note-btn" onclick="editNote(${note.id})">Edit</button>
                <button class="note-btn delete-btn" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Update filter tags
function updateFilterTags() {
    const container = document.getElementById('filter-tags');
    container.innerHTML = Array.from(allTags).map(tag => `
        <button class="filter-tag" data-tag="${tag}" onclick="toggleFilterTag(this)">
            #${tag}
        </button>
    `).join('');
}

// Toggle filter tag
function toggleFilterTag(element) {
    element.classList.toggle('active');
    filterNotes();
}

// Add sample notes on first load
function addSampleNotes() {
    if (notes.length === 0) {
        const sampleNotes = [
            {
                id: Date.now() - 3000,
                title: 'JavaScript Fundamentals',
                content: '- Variables: var, let, const\n- Data types: string, number, boolean, object\n- Functions and arrow functions\n- Scope and closures\n- Async/Await vs Promises',
                tags: ['JavaScript', 'Programming'],
                created: new Date().toLocaleDateString()
            },
            {
                id: Date.now() - 2000,
                title: 'React Hooks',
                content: 'useState: Manages component state\nuseEffect: Handles side effects\nuseContext: Access context values\nuseReducer: Complex state management\nuseCallback: Memoize functions',
                tags: ['React', 'Web Development'],
                created: new Date().toLocaleDateString()
            },
            {
                id: Date.now() - 1000,
                title: 'Database Design Principles',
                content: '1. Normalization (1NF, 2NF, 3NF)\n2. Entity-Relationship Diagrams\n3. Primary and Foreign Keys\n4. Indexing for Performance\n5. ACID Properties',
                tags: ['Database', 'DBMS'],
                created: new Date().toLocaleDateString()
            }
        ];

        notes = sampleNotes;
        sampleNotes.forEach(note => {
            note.tags.forEach(tag => allTags.add(tag));
        });

        saveNotes();
        renderNotes();
        updateFilterTags();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    addSampleNotes();
    loadNotes();
});