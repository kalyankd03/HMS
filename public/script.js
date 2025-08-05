// Configuration
const API_BASE_URL = 'http://localhost:3000/api';
const GOOGLE_CLIENT_ID = '123456789-abcdefghijklmnop.apps.googleusercontent.com'; // Demo Client ID - Replace with your actual Google Client ID

// DOM Elements
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const tabBtns = document.querySelectorAll('.tab-btn');
const messageContainer = document.getElementById('messageContainer');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');
const registerPassword = document.getElementById('registerPassword');
const confirmPassword = document.getElementById('confirmPassword');
const strengthFill = document.querySelector('.strength-fill');
const strengthText = document.querySelector('.strength-text');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setupPasswordStrength();
    setupGoogleOAuth();
    checkRememberedUser();
}

// Event Listeners Setup
function setupEventListeners() {
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Password visibility toggles
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', togglePasswordVisibility);
    });

    // Password confirmation validation
    confirmPassword.addEventListener('input', validatePasswordConfirmation);

    // Message close button
    document.querySelector('.message-close')?.addEventListener('click', hideMessage);
}

// Tab Switching
function switchTab(tabName) {
    // Update tab buttons
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update form visibility
    document.querySelectorAll('.form-content').forEach(form => {
        form.classList.toggle('active', form.id === `${tabName}Form`);
    });
}

// Password Visibility Toggle
function togglePasswordVisibility(event) {
    const button = event.currentTarget;
    const input = button.parentElement.querySelector('input');
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Password Strength Indicator
function setupPasswordStrength() {
    registerPassword.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        updatePasswordStrengthUI(strength);
    });
}

function calculatePasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score < 2) return { level: 'weak', percentage: 25 };
    if (score < 3) return { level: 'fair', percentage: 50 };
    if (score < 4) return { level: 'good', percentage: 75 };
    return { level: 'strong', percentage: 100 };
}

function updatePasswordStrengthUI(strength) {
    strengthFill.className = `strength-fill ${strength.level}`;
    strengthFill.style.width = `${strength.percentage}%`;
    strengthText.textContent = `Password strength: ${strength.level}`;
}

// Password Confirmation Validation
function validatePasswordConfirmation() {
    const password = registerPassword.value;
    const confirm = this.value;
    
    if (confirm && password !== confirm) {
        this.setCustomValidity('Passwords do not match');
    } else {
        this.setCustomValidity('');
    }
}

// Login Handler
async function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(loginForm);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = document.getElementById('rememberMe').checked;

    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    setLoadingState(loginForm, true);

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Store token
            localStorage.setItem('hms_token', data.token);
            
            // Store user info if remember me is checked
            if (rememberMe) {
                localStorage.setItem('hms_user_email', email);
            } else {
                localStorage.removeItem('hms_user_email');
            }

            showMessage('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard after a short delay
            setTimeout(() => {
                window.location.replace('/dashboard.html');
            }, 1500);
        } else {
            showMessage(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('Network error. Please try again.', 'error');
    } finally {
        setLoadingState(loginForm, false);
    }
}

// Register Handler
async function handleRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(registerForm);
    const userData = {
        email: formData.get('email'),
        password: formData.get('password'),
        first_name: formData.get('first_name'),
        last_name: formData.get('last_name')
    };

    // Validation
    if (!userData.email || !userData.password || !userData.first_name || !userData.last_name) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    if (userData.password !== formData.get('confirm_password')) {
        showMessage('Passwords do not match', 'error');
        return;
    }

    if (!document.getElementById('agreeTerms').checked) {
        showMessage('Please agree to the terms and conditions', 'error');
        return;
    }

    setLoadingState(registerForm, true);

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (response.ok) {
            // Store token
            localStorage.setItem('hms_token', data.token);
            
            showMessage('Registration successful! Redirecting...', 'success');
            
            // Switch to login tab and redirect
            setTimeout(() => {
                switchTab('login');
                window.location.replace('/dashboard.html');
            }, 1500);
        } else {
            showMessage(data.error || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('Network error. Please try again.', 'error');
    } finally {
        setLoadingState(registerForm, false);
    }
}

// Google OAuth Setup
function setupGoogleOAuth() {
    console.log('Setting up Google OAuth...');
    
    // Update Google Client ID in the HTML
    const googleOnload = document.getElementById('g_id_onload');
    const fallbackBtn = document.getElementById('googleSignInFallback');
    
    if (googleOnload && GOOGLE_CLIENT_ID && GOOGLE_CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID') {
        googleOnload.setAttribute('data-client_id', GOOGLE_CLIENT_ID);
        console.log('Google OAuth configured with Client ID:', GOOGLE_CLIENT_ID);
        
        // Hide fallback button if Google's button should load
        if (fallbackBtn) {
            fallbackBtn.style.display = 'none';
        }
    } else {
        // If no Google Client ID is configured, show fallback button
        if (fallbackBtn) {
            fallbackBtn.style.display = 'flex';
            console.log('Showing fallback Google button');
        }
    }
    
    // Check if Google's script loaded
    setTimeout(() => {
        const googleButton = document.querySelector('.g_id_signin');
        if (googleButton && googleButton.children.length === 0) {
            console.log('Google button not loaded, showing fallback');
            if (fallbackBtn) {
                fallbackBtn.style.display = 'flex';
            }
        }
    }, 2000);
}

// Google OAuth Handler (called by Google's script)
window.handleGoogleSignIn = async function(response) {
    try {
        const result = await fetch(`${API_BASE_URL}/auth/google`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ idToken: response.credential })
        });

        const data = await result.json();

        if (result.ok) {
            // Store token
            localStorage.setItem('hms_token', data.token);
            
            showMessage('Google login successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.replace('/dashboard.html');
            }, 1500);
        } else {
            showMessage(data.error || 'Google login failed', 'error');
        }
    } catch (error) {
        console.error('Google OAuth error:', error);
        showMessage('Network error. Please try again.', 'error');
    }
};

// Fallback Google OAuth Handler (when Google Client ID is not configured)
window.handleGoogleSignInFallback = function() {
    showMessage('Google OAuth is not configured. Please set up Google Client ID in script.js', 'error');
    
    // Show instructions
    const instructions = `
        To enable Google OAuth:
        1. Go to Google Cloud Console
        2. Create OAuth 2.0 credentials
        3. Update GOOGLE_CLIENT_ID in script.js
        4. Add your domain to authorized origins
    `;
    
    console.log('Google OAuth Setup Instructions:', instructions);
    
    // You can also show a modal with instructions
    alert('Google OAuth is not configured. Please check the console for setup instructions.');
};

// Remember Me Functionality
function checkRememberedUser() {
    const rememberedEmail = localStorage.getItem('hms_user_email');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
}

// Loading State Management
function setLoadingState(form, isLoading) {
    const button = form.querySelector('.btn');
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');

    if (isLoading) {
        button.classList.add('loading');
        button.disabled = true;
    } else {
        button.classList.remove('loading');
        button.disabled = false;
    }
}

// Message System
function showMessage(text, type = 'success') {
    const message = messageContainer.querySelector('.message');
    const messageText = message.querySelector('.message-text');
    const messageIcon = message.querySelector('.message-icon');

    message.className = `message ${type}`;
    messageText.textContent = text;

    messageContainer.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideMessage();
    }, 5000);
}

function hideMessage() {
    messageContainer.style.display = 'none';
}

// Utility Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// API Helper Functions
async function makeApiCall(endpoint, options = {}) {
    const token = localStorage.getItem('hms_token');
    
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        }
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...defaultOptions,
        ...options
    });

    return response.json();
}

// Logout Function
async function logout() {
    try {
        const token = localStorage.getItem('hms_token');
        
        if (token) {
            // Call logout endpoint to invalidate token on server
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }).catch(error => {
                console.log('Server logout failed, continuing with client logout:', error);
            });
        }
        
        // Clear local storage
        localStorage.removeItem('hms_token');
        localStorage.removeItem('hms_user_email');
        
        // Show success message
        showMessage('Logged out successfully', 'success');
        
        // Redirect to login page after a short delay
        setTimeout(() => {
            window.location.href = '/index.html';
        }, 1000);
        
    } catch (error) {
        console.error('Logout error:', error);
        
        // Even if server logout fails, clear local storage
        localStorage.removeItem('hms_token');
        localStorage.removeItem('hms_user_email');
        
        showMessage('Logged out successfully', 'success');
        
        setTimeout(() => {
            window.location.href = '/index.html';
        }, 1000);
    }
}

// Make logout function globally available
window.logout = logout;



// Check if user is already logged in
function checkAuthStatus() {
    const token = localStorage.getItem('hms_token');
    
    if (token) {
        // Verify token validity
        makeApiCall('/auth/profile')
            .then(data => {
                if (data.user) {
                    // User is logged in, redirect to dashboard
                    console.log('User already logged in, redirecting to dashboard...');
                    window.location.replace('/dashboard.html');
                    return;
                }
            })
            .catch(() => {
                // Invalid token, remove it
                console.log('Invalid token, clearing storage...');
                localStorage.removeItem('hms_token');
                localStorage.removeItem('hms_user_email');
            });
    }
}

// Initialize auth check
checkAuthStatus();

// Session timeout management
let sessionTimeout;

function resetSessionTimeout() {
    clearTimeout(sessionTimeout);
    // Set timeout for 30 minutes of inactivity
    sessionTimeout = setTimeout(() => {
        showMessage('Session expired due to inactivity. Please login again.', 'error');
        logout();
    }, 30 * 60 * 1000); // 30 minutes
}

// Reset timeout on user activity
document.addEventListener('mousemove', resetSessionTimeout);
document.addEventListener('keypress', resetSessionTimeout);
document.addEventListener('click', resetSessionTimeout);

// Initialize session timeout
resetSessionTimeout();

// Prevent back button issues
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        // Page was loaded from back-forward cache
        window.location.reload();
    }
});

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
    const token = localStorage.getItem('hms_token');
    if (token) {
        // User is logged in, prevent going back to login page
        window.history.pushState(null, null, window.location.href);
    }
});

// Push initial state
window.history.pushState(null, null, window.location.href); 