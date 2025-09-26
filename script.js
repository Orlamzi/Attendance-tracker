// Main login script
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const role = document.getElementById('role').value;
        
        // Simple validation for demo purposes
        if (validateLogin(email, password, role)) {
            // Store user info in localStorage for demo
            localStorage.setItem('userRole', role);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', getUserName(email, role));
            
            // Redirect based on role
            if (role === 'lecturer') {
                window.location.href = 'lecturer-dashboard.html';
            } else {
                window.location.href = 'student-dashboard.html';
            }
        } else {
            showError('Invalid credentials. Please check the demo accounts.');
        }
    });
});

function validateLogin(email, password, role) {
    // Demo validation - in real app, this would be server-side
    const validCredentials = {
        'lecturer@unilorin.edu': { password: 'lecturer123', role: 'lecturer' },
        'student@unilorin.edu': { password: 'student123', role: 'student' }
    };
    
    const user = validCredentials[email];
    return user && user.password === password && user.role === role;
}

function getUserName(email, role) {
    const names = {
        'lecturer@unilorin.edu': 'Dr. Orlamzi',
        'student@university.edu': 'Taofeek Olami'
    };
    return names[email] || 'User';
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
        background: #f8d7da;
        color: #721c24;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 20px;
        border: 1px solid #f5c6cb;
        text-align: center;
    `;
    errorDiv.textContent = message;
    
    const form = document.getElementById('loginForm');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Utility function to check if user is logged in
function checkAuth() {
    const userRole = localStorage.getItem('userRole');
    if (!userRole) {
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Logout function
function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}