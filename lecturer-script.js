// Lecturer dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!checkAuth() || localStorage.getItem('userRole') !== 'lecturer') {
        window.location.href = 'index.html';
        return;
    }
    
    // Set lecturer name
    document.getElementById('lecturerName').textContent = localStorage.getItem('userName');
    
    // Initialize dashboard
    loadClasses();
    updateStats();
    
    // Set up form handlers
    document.getElementById('createClassForm').addEventListener('submit', handleCreateClass);
});

// Sample data for demo
let classes = [
    {
        id: 1,
        courseName: 'operating Systems',
        courseCode: 'ICS205',
        date: '2025-09-08',
        time: '09:00',
        token: 'ABC123',
        students: [
            { name: 'Taofeek Olami', id: '21/52HL088', email: 'olami@unilorin.edu', status: 'present', time: '09:05' },
            { name: 'Usman Haykay', id: '21/52HL089', email: 'haykay@unilorin.edu', status: 'present', time: '09:03' },
            { name: 'Oladayo Quantum', id: '21/52HL090', email: 'quantum@unilorin.edu', status: 'present', time: '09:07' }
        ]
    },
    {
        id: 2,
        courseName: 'Object Oriented Programming',
        courseCode: 'ICS 313',
        date: '2025-09-10',
        time: '11:00',
        token: 'XYZ789',
        students: [
            { name: 'Kabeerah HalalNigress', id: '21/52HL040', email: 'halal@unilorin.edu', status: 'present', time: '12:05' },
            { name: 'Nurudeen Dlight', id: '21/52HL041', email: 'dlight@unilorin.edu', status: 'present', time: '12:03' },
        ]
    },
    {
        id: 3,
        courseName: 'Research Methods',
        courseCode: 'ICS 321',
        date: '2024-01-17',
        time: '14:00',
        token: 'WEB456',
        students: [
            { name: 'Muhammed Acce', id: '21/52HL080', email: 'acce@unilorin.edu', status: 'present', time: '16:04' },
            { name: 'Mahmud Aremzy', id: '21/52HL081', email: 'aremzy@unilorin.edu', status: 'present', time: '16:03' },
            { name: 'Mariam Bossdiamond', id: '21/52HL082', email: 'bossdiamond@unilorin.edu', status: 'present', time: '16:08' },
            { name: 'Lateef Kizzy', id: '21/52HL083', email: 'kizzy@unilorin.edu', status: 'present', time: '16:06' }
        ]
    }
];

function loadClasses() {
    const classesGrid = document.getElementById('classesGrid');
    classesGrid.innerHTML = '';
    
    classes.forEach(classItem => {
        const classCard = createClassCard(classItem);
        classesGrid.appendChild(classCard);
    });
}

function createClassCard(classItem) {
    const card = document.createElement('div');
    card.className = 'class-card';
    
    card.innerHTML = `
        <div class="class-header">
            <div class="class-info">
                <h3>${classItem.courseName}</h3>
                <p>${classItem.courseCode}</p>
            </div>
            <div class="class-token">${classItem.token}</div>
        </div>
        <div class="class-details">
            <div class="class-detail">
                <span>Date:</span>
                <strong>${formatDate(classItem.date)}</strong>
            </div>
            <div class="class-detail">
                <span>Time:</span>
                <strong>${classItem.time}</strong>
            </div>
            <div class="class-detail">
                <span>Students:</span>
                <strong>${classItem.students.length}</strong>
            </div>
        </div>
        <div class="class-actions">
            <button class="btn btn-success btn-small" onclick="viewAttendance(${classItem.id})">
                View Attendance
            </button>
        </div>
    `;
    
    return card;
}

function updateStats() {
    const totalClasses = classes.length;
    const totalStudents = [...new Set(classes.flatMap(c => c.students.map(s => s.id)))].length;
    const todayClasses = classes.filter(c => c.date === new Date().toISOString().split('T')[0]);
    const todayAttendance = todayClasses.length > 0 ? 
        Math.round((todayClasses.reduce((sum, c) => sum + c.students.length, 0) / todayClasses.length)) : 0;
    
    document.getElementById('totalClasses').textContent = totalClasses;
    document.getElementById('totalStudents').textContent = totalStudents;
    document.getElementById('todayAttendance').textContent = todayAttendance + '%';
    document.getElementById('activeClasses').textContent = todayClasses.length;
}

function showCreateClassModal() {
    document.getElementById('createClassModal').style.display = 'block';
    // Set default date to today
    document.getElementById('classDate').value = new Date().toISOString().split('T')[0];
}

function closeCreateClassModal() {
    document.getElementById('createClassModal').style.display = 'none';
    document.getElementById('createClassForm').reset();
}

function handleCreateClass(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const newClass = {
        id: classes.length + 1,
        courseName: formData.get('courseName'),
        courseCode: formData.get('courseCode'),
        date: formData.get('classDate'),
        time: formData.get('classTime'),
        token: generateToken(),
        students: []
    };
    
    classes.unshift(newClass);
    loadClasses();
    updateStats();
    closeCreateClassModal();
    
    // Show success message
    showSuccessMessage(`Class created successfully! Token: ${newClass.token}`);
}

function generateToken() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let token = '';
    for (let i = 0; i < 6; i++) {
        token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return token;
}

function viewAttendance(classId) {
    const classItem = classes.find(c => c.id === classId);
    if (!classItem) return;
    
    // Populate class details
    document.getElementById('classDetails').innerHTML = `
        <h4>${classItem.courseName} (${classItem.courseCode})</h4>
        <p><strong>Date:</strong> ${formatDate(classItem.date)}</p>
        <p><strong>Time:</strong> ${classItem.time}</p>
        <p><strong>Token:</strong> ${classItem.token}</p>
        <p><strong>Total Students:</strong> ${classItem.students.length}</p>
    `;
    
    // Populate attendance table
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    classItem.students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.email}</td>
            <td><span class="status-present">Present</span></td>
            <td>${student.time}</td>
        `;
        tbody.appendChild(row);
    });
    
    document.getElementById('attendanceModal').style.display = 'block';
}

function closeAttendanceModal() {
    document.getElementById('attendanceModal').style.display = 'none';
}

function exportAttendance() {
    // Simple CSV export functionality
    const table = document.getElementById('attendanceTable');
    let csv = [];
    
    // Get headers
    const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent);
    csv.push(headers.join(','));
    
    // Get data rows
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td')).map(td => {
            // Clean up the status cell
            return td.textContent.trim();
        });
        csv.push(cells.join(','));
    });
    
    // Download CSV
    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance_report.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

function printAttendance() {
    window.print();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d4edda;
        color: #155724;
        padding: 15px 20px;
        border-radius: 8px;
        border: 1px solid #c3e6cb;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Modal click outside to close
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}