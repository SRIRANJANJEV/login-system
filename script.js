class LoginSystem {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.getCurrentUser();
        this.init();
    }

    init() {
        if (window.location.pathname.includes('dashboard.html')) {
            this.checkAuth();
            this.updateDashboard();
        }
    }

    loadUsers() {
        const stored = localStorage.getItem('users');
        return stored ? JSON.parse(stored) : {};
    }

    saveUsers() {
        localStorage.setItem('users', JSON.stringify(this.users));
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString();
    }

    register(username, password) {
        if (this.users[username]) {
            return { success: false, message: 'Username already exists' };
        }

        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }

        this.users[username] = {
            password: this.hashPassword(password),
            createdAt: new Date().toISOString(),
            lastLogin: null
        };

        this.saveUsers();
        return { success: true, message: 'Registration successful! Please login.' };
    }

    login(username, password) {
        const user = this.users[username];
        
        if (!user) {
            return { success: false, message: 'Invalid username or password' };
        }

        if (user.password !== this.hashPassword(password)) {
            return { success: false, message: 'Invalid username or password' };
        }

        user.lastLogin = new Date().toISOString();
        this.saveUsers();

        const sessionData = {
            username: username,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('currentUser', JSON.stringify(sessionData));
        this.currentUser = sessionData;

        return { success: true, message: 'Login successful!' };
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = 'index.html';
    }

    getCurrentUser() {
        const stored = localStorage.getItem('currentUser');
        return stored ? JSON.parse(stored) : null;
    }

    checkAuth() {
        if (!this.currentUser) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }

    updateDashboard() {
        if (this.currentUser) {
            const welcomeMsg = document.getElementById('welcomeMessage');
            const profileInfo = document.getElementById('profileInfo');
            const lastLoginSpan = document.getElementById('lastLogin');

            if (welcomeMsg) {
                welcomeMsg.textContent = `Welcome, ${this.currentUser.username}!`;
            }

            if (profileInfo) {
                const user = this.users[this.currentUser.username];
                if (user) {
                    profileInfo.innerHTML = `
                        <p><strong>Username:</strong> ${this.currentUser.username}</p>
                        <p><strong>Member since:</strong> ${new Date(user.createdAt).toLocaleDateString()}</p>
                    `;
                }
            }

            if (lastLoginSpan) {
                const user = this.users[this.currentUser.username];
                if (user && user.lastLogin) {
                    lastLoginSpan.textContent = new Date(user.lastLogin).toLocaleString();
                } else {
                    lastLoginSpan.textContent = 'First time login';
                }
            }
        }
    }
}

const loginSystem = new LoginSystem();

function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');

    if (!username || !password) {
        showMessage(messageDiv, 'Please enter both username and password', 'error');
        return;
    }

    const result = loginSystem.login(username, password);
    
    if (result.success) {
        showMessage(messageDiv, result.message, 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showMessage(messageDiv, result.message, 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageDiv = document.getElementById('message');

    if (!username || !password || !confirmPassword) {
        showMessage(messageDiv, 'Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage(messageDiv, 'Passwords do not match', 'error');
        return;
    }

    const result = loginSystem.register(username, password);
    
    if (result.success) {
        showMessage(messageDiv, result.message, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    } else {
        showMessage(messageDiv, result.message, 'error');
    }
}

function showMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = 'mt-4 text-center text-sm p-2 rounded';
    
    if (type === 'success') {
        element.classList.add('bg-green-100', 'text-green-700');
    } else if (type === 'error') {
        element.classList.add('bg-red-100', 'text-red-700');
    }
    
    setTimeout(() => {
        element.textContent = '';
        element.className = 'mt-4 text-center text-sm';
    }, 5000);
}

function showRegistration() {
    window.location.href = 'register.html';
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        loginSystem.logout();
    }
}

function changePassword() {
    const newPassword = prompt('Enter new password:');
    if (newPassword && newPassword.length >= 6) {
        const username = loginSystem.currentUser.username;
        loginSystem.users[username].password = loginSystem.hashPassword(newPassword);
        loginSystem.saveUsers();
        alert('Password changed successfully!');
    } else if (newPassword) {
        alert('Password must be at least 6 characters long');
    }
}
