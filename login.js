// login.js - Authentication handling for CAREER CRAFT

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    updateNavbar(currentUser);
    updateCartCount();

    // Login form handling
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form handling
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Password toggle buttons
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    if (togglePasswordButtons.length > 0) {
        togglePasswordButtons.forEach(button => {
            button.addEventListener('click', togglePasswordVisibility);
        });
    }

    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});

// Update navbar based on authentication status
function updateNavbar(user) {
    const authSection = document.querySelector('.auth-section');
    if (!authSection) return;

    if (user) {
        // User is logged in
        authSection.innerHTML = `
            <div class="user-dropdown">
                <button class="user-dropdown-btn">
                    <i class="fas fa-user-circle"></i>
                    <span>${user.name}</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="user-dropdown-content">
                    <a href="profile.html">My Profile</a>
                    <a href="my-resumes.html">My Resumes</a>
                    <a href="account-settings.html">Account Settings</a>
                    <a href="#" id="logout-btn">Logout</a>
                </div>
            </div>
            <a href="cart.html" class="cart-icon">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count" id="cart-count">0</span>
            </a>
        `;

        // Add event listener to dropdown toggle
        const dropdownBtn = document.querySelector('.user-dropdown-btn');
        if (dropdownBtn) {
            dropdownBtn.addEventListener('click', function() {
                document.querySelector('.user-dropdown-content').classList.toggle('show');
            });
        }

        // Add event listener to logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }
    } else {
        // User is not logged in
        authSection.innerHTML = `
            <a href="login.html">Login</a>
            <a href="register.html">Register</a>
            <a href="cart.html" class="cart-icon">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count" id="cart-count">0</span>
            </a>
        `;
    }
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember')?.checked || false;
    const errorMessage = document.getElementById('error-message');
    
    // Validate inputs
    if (!email || !password) {
        showError(errorMessage, 'Please enter both email and password');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Find matching user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Set current user in localStorage
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        }));
        
        // Save email if remember me is checked
        if (rememberMe) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
        
        // Show success message
        errorMessage.textContent = 'Login successful! Redirecting...';
        errorMessage.style.display = 'block';
        errorMessage.style.backgroundColor = '#d4edda';
        errorMessage.style.color = '#155724';
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showError(errorMessage, 'Invalid email or password');
    }
}

// Handle register form submission
function handleRegister(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const agreeTerms = document.getElementById('agree-terms').checked;
    const errorMessage = document.getElementById('error-message');
    
    // Validate inputs
    if (!fullname || !email || !password || !confirmPassword) {
        showError(errorMessage, 'Please fill in all fields');
        return;
    }
    
    if (password.length < 6) {
        showError(errorMessage, 'Password must be at least 6 characters long');
        return;
    }
    
    if (password !== confirmPassword) {
        showError(errorMessage, 'Passwords do not match');
        return;
    }
    
    if (!agreeTerms) {
        showError(errorMessage, 'You must agree to the Terms of Service and Privacy Policy');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if email already exists
    if (users.some(user => user.email === email)) {
        showError(errorMessage, 'This email is already registered. Please use a different email or login');
        return;
    }
    
    // Add new user
    const newUser = {
        id: Date.now().toString(),
        name: fullname,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Save updated users
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message
    errorMessage.textContent = 'Registration successful! Redirecting to login...';
    errorMessage.style.display = 'block';
    errorMessage.style.backgroundColor = '#d4edda';
    errorMessage.style.color = '#155724';
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Toggle password visibility
function togglePasswordVisibility() {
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
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    
    // Remove user from localStorage
    localStorage.removeItem('currentUser');
    
    // Redirect to home page
    window.location.href = 'index.html';
}

// Show error message
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    element.style.backgroundColor = '#ffe6e6';
    element.style.color = '#d63031';
}

// Update cart count
function updateCartCount() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartCountElements = document.querySelectorAll('.cart-count');
    
    cartCountElements.forEach(element => {
        element.textContent = cartItems.length;
    });
} 