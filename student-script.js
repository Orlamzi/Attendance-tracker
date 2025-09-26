// Student dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!checkAuth() || localStorage.getItem('userRole') !== 'student') {
        window.location.href = 'index.html';
        return;
    }
    
    // Set student name
    document.getElementById('studentName').textContent = localStorage.getItem('userName');
    
    // Initialize dashboard
    loadAttendanceHistory();
    updateStats();
    
    // Set up form handlers
    document.getElementById('markAttendanceForm').addEventListener('submit', handleMarkAttendance);
    
    // Auto-uppercase token input
    document.getElementById('attendanceToken').addEventListener('input', function(e) {
        e.target.value = e.target.value.toUpperCase();
    });
});

// Sample attendance history data
let attendanceHistory = [
    {
        courseName: 'Computer Science 101',
        courseCode: 'CS101',
        date: '2024-01-15',
        time: '09:05',
        status: 'Present'
    },
    {
        courseName: 'Data Structures',
        courseCode: 'CS201',
        date: '2024-01-14',
        time: '11:02',
        status: 'Present'
    },
    {
        courseName: 'Web Development',
        courseCode: 'CS301',
        date: '2024-01-13',
        time: '14:01',
        status: 'Present'
    },
    {
        courseName: 'Database Systems',
        courseCode: 'CS202',
        date: '2024-01-12',
        time: '10:03',
        status: 'Present'
    },
    {
        courseName: 'Software Engineering',
        courseCode: 'CS302',
        date: '2024-01-11',
        time: '15:05',
        status: 'Present'
    }
];

// Available tokens for demo (in real app, these would come from server)
const availableTokens = {
    'ABC123': {
        courseName: 'Computer Science 101',
        courseCode: 'CS101',
        date: new Date().toISOString().split('T')[0],
        time: '09:00'
    },
    'XYZ789': {
        courseName: 'Data Structures',
        courseCode: 'CS201',
        date: new Date().toISOString().split('T')[0],
        time: '11:00'
    },
    'WEB456': {
        courseName: 'Web Development',
        courseCode: 'CS301',
        date: new Date().toISOString().split('T')[0],
        time: '14:00'
    }
};

function loadAttendanceHistory() {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = '';
    
    // Sort by date (most recent first)
    const sortedHistory = [...attendanceHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedHistory.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.courseName}</td>
            <td>${record.courseCode}</td>
            <td>${formatDate(record.date)}</td>
            <td>${record.time}</td>
            <td><span class="status-present">${record.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function updateStats() {
    const totalAttended = attendanceHistory.length;
    const totalClasses = 32; // Mock total classes
    const attendanceRate = ((totalAttended / totalClasses) * 100).toFixed(1);
    const streak = 5; // Mock current streak
    
    document.getElementById('totalAttended').textContent = totalAttended;
    document.getElementById('totalClasses').textContent = totalClasses;
    document.getElementById('attendanceRate').textContent = attendanceRate + '%';
    document.getElementById('streak').textContent = streak;
}

function showMarkAttendanceModal() {
    document.getElementById('markAttendanceModal').style.display = 'block';
}

function closeMarkAttendanceModal() {
    document.getElementById('markAttendanceModal').style.display = 'none';
    document.getElementById('markAttendanceForm').reset();
}

function handleMarkAttendance(e) {
    e.preventDefault();
    
    const token = document.getElementById('attendanceToken').value.toUpperCase();
    
    // Check if token is valid
    if (!availableTokens[token]) {
        showError('Invalid attendance token. Please check with your lecturer.');
        return;
    }
    
    // Check if already marked attendance for this class today
    const classInfo = availableTokens[token];
    const alreadyMarked = attendanceHistory.some(record => 
        record.courseCode === classInfo.courseCode && 
        record.date === classInfo.date
    );
    
    if (alreadyMarked) {
        showError('You have already marked attendance for this class today.');
        return;
    }
    
    // Mark attendance
    const newRecord = {
        courseName: classInfo.courseName,
        courseCode: classInfo.courseCode,
        date: classInfo.date,
        time: new Date().toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit' 
        }),
        status: 'Present'
    };
    
    attendanceHistory.unshift(newRecord);
    loadAttendanceHistory();
    updateStats();
    closeMarkAttendanceModal();
    
    // Show success modal
    showSuccessModal(classInfo);
}

function showSuccessModal(classInfo) {
    document.getElementById('successDetails').innerHTML = `
        <p><strong>Course:</strong> ${classInfo.courseName}</p>
        <p><strong>Course Code:</strong> ${classInfo.courseCode}</p>
        <p><strong>Date:</strong> ${formatDate(classInfo.date)}</p>
        <p><strong>Time Marked:</strong> ${new Date().toLocaleTimeString()}</p>
    `;
    document.getElementById('successModal').style.display = 'block';
}

function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function showError(message) {
    // Remove existing error messages
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create and show error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f8d7da;
        color: #721c24;
        padding: 15px 20px;
        border-radius: 8px;
        border: 1px solid #f5c6cb;
        z-index: 1001;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        max-width: 300px;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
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