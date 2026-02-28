// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements once the document is fully loaded
    const registerForm = document.querySelector('#register-form form');
    const loginForm = document.querySelector('#login-form form');
    const errorMessage = document.querySelector('#error-message');
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    
    // Toggle password visibility
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
    
    // Handle registration
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Clear any previous error messages
            if (errorMessage) errorMessage.textContent = '';
            
            // Get form values
            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validate name
            if (name.length < 3) {
                showError('Name must be at least 3 characters long');
                return;
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showError('Please enter a valid email address');
                return;
            }
            
            // Validate password
            if (password.length < 6) {
                showError('Password must be at least 6 characters long');
                return;
            }
            
            // Validate passwords match
            if (password !== confirmPassword) {
                showError('Passwords do not match');
                return;
            }
            
            // Get existing users
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Check if email already exists
            if (users.some(user => user.email === email)) {
                showError('Email already registered. Please login instead.');
                return;
            }
            
            // Add new user
            users.push({
                name,
                email,
                password
            });
            
            // Save updated users
            localStorage.setItem('users', JSON.stringify(users));
            
            // Display success message
            showSuccess('Registration successful! Redirecting to login...');
            
            // Redirect to login page after a short delay
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }
    
    // Handle login
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Clear any previous error messages
            if (errorMessage) errorMessage.textContent = '';
            
            // Get form values
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            
            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users')) || [];
            
            // Find user with matching email and password
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Store current user in localStorage
                localStorage.setItem('currentUser', JSON.stringify({
                    name: user.name,
                    email: user.email
                }));
                
                // Display success message
                showSuccess('Login successful! Redirecting...');
                
                // Redirect to home page after a short delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showError('Invalid email or password');
            }
        });
    }

    // Check if user is already logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser && (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html'))) {
        window.location.href = 'index.html';
    }
    
    // Update authentication status in the header
    updateAuthStatus();
    
    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.color = '#e74c3c';
            errorMessage.style.backgroundColor = '#fde8e8';
            errorMessage.style.display = 'block';
        }
    }
    
    function showSuccess(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.color = '#27ae60';
            errorMessage.style.backgroundColor = '#d4edda';
            errorMessage.style.display = 'block';
        }
    }
});

// Handle logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Update auth status in navigation
function updateAuthStatus() {
    const authLinks = document.getElementById('auth-links');
    if (!authLinks) return;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        authLinks.innerHTML = `
            <div class="user-menu">
                <i class="fas fa-user"></i> <span>${currentUser.name}</span>
                <button onclick="handleLogout()" class="logout-btn">Logout</button>
            </div>
        `;
    } else {
        authLinks.innerHTML = '<a href="login.html" class="login-btn"><i class="fas fa-user"></i></a>';
    }
} 