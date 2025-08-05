// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthAndLoadUser();
});

async function checkAuthAndLoadUser() {
    const token = localStorage.getItem('hms_token');
    
    if (!token) {
        window.location.replace('/index.html');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/api/auth/profile', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            const data = await response.json();
            displayUserInfo(data.user);
        } else {
            // Token is invalid
            localStorage.removeItem('hms_token');
            window.location.replace('/index.html');
        }
    } catch (error) {
        console.error('Error loading user info:', error);
        localStorage.removeItem('hms_token');
        window.location.replace('/index.html');
    }
}

function displayUserInfo(user) {
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const userAvatar = document.getElementById('userAvatar');

    // Display user name
    userName.textContent = `${user.first_name} ${user.last_name}`;
    userEmail.textContent = user.email;

    // Display avatar (if available) or initials
    if (user.avatar_url) {
        userAvatar.innerHTML = `<img src="${user.avatar_url}" alt="Avatar" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
    } else {
        const initials = `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase();
        userAvatar.innerHTML = `<span style="font-size: 1.2rem; font-weight: 600;">${initials}</span>`;
    }
}

async function handleLogout() {
    try {
        console.log('Logout initiated...');
        
        // Show loading state
        const logoutBtn = document.querySelector('.logout-btn');
        logoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging out...';
        logoutBtn.disabled = true;
        
        const token = localStorage.getItem('hms_token');
        
        if (token) {
            // Call logout endpoint to invalidate token on server
            try {
                await fetch('http://localhost:3000/api/auth/logout', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                console.log('Server logout successful');
            } catch (error) {
                console.log('Server logout failed, continuing with client logout:', error);
            }
        }
        
        // Clear local storage
        localStorage.removeItem('hms_token');
        localStorage.removeItem('hms_user_email');
        
        // Show success message
        showLogoutMessage('Logged out successfully!');
        
        // Redirect to login page after a short delay
        setTimeout(() => {
            window.location.replace('/index.html');
        }, 1500);
        
    } catch (error) {
        console.error('Logout error:', error);
        
        // Even if server logout fails, clear local storage
        localStorage.removeItem('hms_token');
        localStorage.removeItem('hms_user_email');
        
        showLogoutMessage('Logged out successfully!');
        
        setTimeout(() => {
            window.location.replace('/index.html');
        }, 1500);
    }
}

function showLogoutMessage(message) {
    // Create a simple message display
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ed573;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        font-weight: 500;
    `;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// Make logout function globally accessible
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutButton');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
        console.log('Logout button event listener attached');
    } else {
        console.log('Logout button not found');
    }
});
