// Student Class
class Student {
    constructor(name, math, science, english) {
        this.name = name;
        this.mathScore = math;
        this.scienceScore = science;
        this.englishScore = english;
    }

    totalMarks() {
        return this.mathScore + this.scienceScore + this.englishScore;
    }

    averageMarks() {
        return this.totalMarks() / 3;
    }
}

// Application State
let students = [];

// Load students from localStorage
function loadStudents() {
    const saved = localStorage.getItem('students');
    if (saved) {
        try {
            students = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading students:', e);
            students = [];
        }
    }
}

// Save students to localStorage
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

// DOM Elements
const studentForm = document.getElementById('studentForm');
const studentsList = document.getElementById('studentsList');
const statistics = document.getElementById('statistics');
const clearAllBtn = document.getElementById('clearAll');

// Event Listeners
studentForm.addEventListener('submit', handleAddStudent);
clearAllBtn.addEventListener('click', handleClearAll);

// Load students on page load
loadStudents();

// Handle Add Student
function handleAddStudent(e) {
    e.preventDefault();
    
    const name = document.getElementById('studentName').value.trim();
    const math = parseInt(document.getElementById('mathMarks').value);
    const science = parseInt(document.getElementById('scienceMarks').value);
    const english = parseInt(document.getElementById('englishMarks').value);

    // Validation
    if (!name) {
        alert('Please enter a student name!');
        return;
    }

    if (math < 0 || math > 100 || science < 0 || science > 100 || english < 0 || english > 100) {
        alert('Marks must be between 0 and 100!');
        return;
    }

    // Create student and add to list
    const student = new Student(name, math, science, english);
    students.push(student);

    // Save to localStorage
    saveStudents();

    // Reset form
    studentForm.reset();

    // Update UI
    updateStudentsList();
    updateStatistics();

    // Add visual feedback
    studentForm.classList.add('submitted');
    setTimeout(() => {
        studentForm.classList.remove('submitted');
    }, 300);
    
    // Focus on name input for better UX
    document.getElementById('studentName').focus();
}

// Handle Clear All
function handleClearAll() {
    if (students.length === 0) {
        return;
    }

    if (confirm('Are you sure you want to clear all students?')) {
        students = [];
        localStorage.removeItem('students');
        updateStudentsList();
        updateStatistics();
    }
}

// Update Students List
function updateStudentsList() {
    if (students.length === 0) {
        studentsList.innerHTML = '<p class="empty-message">No students added yet. Add a student to get started!</p>';
        return;
    }

    // Recreate Student objects from stored data
    const studentObjects = students.map(s => new Student(s.name, s.mathScore, s.scienceScore, s.englishScore));

    studentsList.innerHTML = studentObjects.map((student, index) => `
        <div class="student-card">
            <div class="student-info">
                <div class="student-name">${escapeHtml(student.name)}</div>
                <div class="student-marks">
                    <span>Math: ${student.mathScore}</span>
                    <span>Science: ${student.scienceScore}</span>
                    <span>English: ${student.englishScore}</span>
                </div>
            </div>
            <div class="student-stats">
                <div class="total-marks">Total: ${student.totalMarks()}</div>
                <div class="average-marks">Avg: ${student.averageMarks().toFixed(1)}</div>
            </div>
        </div>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Update Statistics
function updateStatistics() {
    if (students.length === 0) {
        statistics.innerHTML = '<p class="empty-message">Add students to see statistics</p>';
        return;
    }

    // Recreate Student objects from stored data
    const studentObjects = students.map(s => new Student(s.name, s.mathScore, s.scienceScore, s.englishScore));
    const sortedStudents = [...studentObjects].sort((a, b) => b.totalMarks() - a.totalMarks());
    const highest = sortedStudents[0];
    const lowest = sortedStudents[sortedStudents.length - 1];
    const classAverage = studentObjects.reduce((sum, student) => sum + student.averageMarks(), 0) / studentObjects.length;

    statistics.innerHTML = `
        <div class="stat-item highlight">
            <span class="stat-label">🏆 Highest Scorer</span>
            <span class="stat-value">${escapeHtml(highest.name)} (${highest.totalMarks()})</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">📊 Lowest Scorer</span>
            <span class="stat-value">${escapeHtml(lowest.name)} (${lowest.totalMarks()})</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">📈 Class Average</span>
            <span class="stat-value">${classAverage.toFixed(1)}</span>
        </div>
        <div class="stat-item">
            <span class="stat-label">👥 Total Students</span>
            <span class="stat-value">${students.length}</span>
        </div>
    `;
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}

function initialize() {
    updateStudentsList();
    updateStatistics();
}

