// ========================================
// ShopElite - Authentication Management
// ========================================

// Authentication functions
let currentUser = null;

// Initialize authentication
function initializeAuth() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
}

// Login function
function login(email, password) {
    const user = dataManager.getUserByEmail(email);
    
    if (!user) {
        showNotification('Email ou mot de passe incorrect', 'error');
        return false;
    }
    
    if (user.password !== password) {
        showNotification('Email ou mot de passe incorrect', 'error');
        return false;
    }
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateUserInterface();
    showNotification('Connexion réussie!', 'success');
    
    return true;
}

// Register function
function register(userData) {
    const existingUser = dataManager.getUserByEmail(userData.email);
    
    if (existingUser) {
        showNotification('Cet email est déjà utilisé', 'error');
        return false;
    }
    
    // Validate password
    if (userData.password.length < 8) {
        showNotification('Le mot de passe doit contenir au moins 8 caractères', 'error');
        return false;
    }
    
    if (userData.password !== userData.confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return false;
    }
    
    // Create new user
    const newUser = dataManager.addUser({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        password: userData.password,
        address: userData.address
    });
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateUserInterface();
    showNotification('Inscription réussie!', 'success');
    
    return true;
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    showNotification('Déconnexion réussie', 'info');
    
    // Redirect to home page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Update user interface
function updateUserInterface() {
    const accountDropdown = document.querySelector('.dropdown-menu');
    if (!accountDropdown) return;
    
    // Clear existing user-specific items
    const existingItems = accountDropdown.querySelectorAll('.user-specific');
    existingItems.forEach(item => item.remove());
    
    if (currentUser) {
        // Add user info
        const userInfo = document.createElement('li');
        userInfo.className = 'user-specific';
        userInfo.innerHTML = `
            <div class="dropdown-item-text">
                <strong>Bonjour, ${currentUser.firstName}</strong><br>
                <small class="text-muted">${currentUser.email}</small>
            </div>
        `;
        accountDropdown.insertBefore(userInfo, accountDropdown.firstChild);
        
        // Add logout option
        const logoutItem = document.createElement('li');
        logoutItem.className = 'user-specific';
        logoutItem.innerHTML = '<a class="dropdown-item" href="#" onclick="logout()">Déconnexion</a>';
        accountDropdown.appendChild(logoutItem);
        
        // Remove login/register options
        const loginItem = accountDropdown.querySelector('a[href="login.html"]');
        const registerItem = accountDropdown.querySelector('a[href="register.html"]');
        if (loginItem) loginItem.parentElement.style.display = 'none';
        if (registerItem) registerItem.parentElement.style.display = 'none';
        
        // Add my orders option
        const ordersItem = document.createElement('li');
        ordersItem.className = 'user-specific';
        ordersItem.innerHTML = '<a class="dropdown-item" href="#" onclick="showMyOrders()">Mes commandes</a>';
        accountDropdown.appendChild(ordersItem);
        
    } else {
        // Show login/register options
        const loginItem = accountDropdown.querySelector('a[href="login.html"]');
        const registerItem = accountDropdown.querySelector('a[href="register.html"]');
        if (loginItem) loginItem.parentElement.style.display = 'block';
        if (registerItem) registerItem.parentElement.style.display = 'block';
    }
}

// Check if user is logged in
function isLoggedIn() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Setup login form
function setupLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        if (login(email, password)) {
            // Redirect to previous page or home
            const returnUrl = new URLSearchParams(window.location.search).get('return') || 'index.html';
            window.location.href = returnUrl;
        }
    });
}

// Setup register form
function setupRegisterForm() {
    const form = document.getElementById('register-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: {
                street: document.getElementById('address').value,
                city: document.getElementById('city').value,
                postalCode: document.getElementById('postalCode').value,
                country: document.getElementById('country').value
            },
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            newsletter: document.getElementById('newsletter').checked
        };
        
        if (register(userData)) {
            // Redirect to home page
            window.location.href = 'index.html';
        }
    });
}

// Setup password toggle
function setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('#toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.parentElement.querySelector('input[type="password"], input[type="text"]');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
}

// Setup password validation
function setupPasswordValidation() {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    if (!passwordInput || !confirmPasswordInput) return;
    
    passwordInput.addEventListener('input', function() {
        validatePassword(this.value);
    });
    
    confirmPasswordInput.addEventListener('input', function() {
        validatePasswordMatch();
    });
}

// Validate password strength
function validatePassword(password) {
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    // Update password requirements display
    const requirementsList = document.getElementById('password-requirements');
    if (requirementsList) {
        requirementsList.innerHTML = `
            <div class="form-text">
                <div class="${requirements.length ? 'text-success' : 'text-danger'}">
                    <i class="fas fa-${requirements.length ? 'check' : 'times'}"></i> Au moins 8 caractères
                </div>
                <div class="${requirements.uppercase ? 'text-success' : 'text-danger'}">
                    <i class="fas fa-${requirements.uppercase ? 'check' : 'times'}"></i> Une majuscule
                </div>
                <div class="${requirements.lowercase ? 'text-success' : 'text-danger'}">
                    <i class="fas fa-${requirements.lowercase ? 'check' : 'times'}"></i> Une minuscule
                </div>
                <div class="${requirements.number ? 'text-success' : 'text-danger'}">
                    <i class="fas fa-${requirements.number ? 'check' : 'times'}"></i> Un chiffre
                </div>
                <div class="${requirements.special ? 'text-success' : 'text-danger'}">
                    <i class="fas fa-${requirements.special ? 'check' : 'times'}"></i> Un caractère spécial
                </div>
            </div>
        `;
    }
    
    return Object.values(requirements).every(req => req);
}

// Validate password match
function validatePasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const confirmInput = document.getElementById('confirmPassword');
    
    if (confirmPassword && password !== confirmPassword) {
        confirmInput.setCustomValidity('Les mots de passe ne correspondent pas');
        confirmInput.classList.add('is-invalid');
    } else {
        confirmInput.setCustomValidity('');
        confirmInput.classList.remove('is-invalid');
        if (confirmPassword) {
            confirmInput.classList.add('is-valid');
        }
    }
}

// Show user orders
function showMyOrders() {
    if (!currentUser) {
        showNotification('Veuillez vous connecter', 'warning');
        return;
    }
    
    const orders = dataManager.getOrdersByCustomer(currentUser.email);
    
    if (orders.length === 0) {
        showNotification('Vous n\'avez aucune commande', 'info');
        return;
    }
    
    // Create modal to display orders
    const modalHtml = `
        <div class="modal fade" id="ordersModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Mes Commandes</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        ${orders.map(order => `
                            <div class="card mb-3">
                                <div class="card-body">
                                    <div class="row">
                                        <div class="col-md-6">
                                            <h6>Commande #${order.id}</h6>
                                            <p class="text-muted">Date: ${order.date}</p>
                                            <p class="mb-0">Statut: <span class="badge bg-${getStatusColor(order.status)}">${getStatusText(order.status)}</span></p>
                                        </div>
                                        <div class="col-md-6 text-end">
                                            <h6>${formatPrice(order.total)}</h6>
                                            <small class="text-muted">${order.items.length} article(s)</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('ordersModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to page and show it
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('ordersModal'));
    modal.show();
}

// Get status color
function getStatusColor(status) {
    const colors = {
        'pending': 'warning',
        'processing': 'info',
        'shipped': 'primary',
        'delivered': 'success',
        'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}

// Get status text
function getStatusText(status) {
    const texts = {
        'pending': 'En attente',
        'processing': 'En traitement',
        'shipped': 'Expédiée',
        'delivered': 'Livrée',
        'cancelled': 'Annulée'
    };
    return texts[status] || status;
}

// Check authentication for protected pages
function checkAuthentication() {
    const protectedPages = ['checkout.html', 'admin.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !isLoggedIn()) {
        showNotification('Veuillez vous connecter pour accéder à cette page', 'warning');
        const returnUrl = encodeURIComponent(window.location.href);
        window.location.href = `login.html?return=${returnUrl}`;
        return false;
    }
    
    // Check admin access for admin page
    if (currentPage === 'admin.html' && currentUser?.email !== 'admin@shopelite.com') {
        showNotification('Accès non autorisé', 'error');
        window.location.href = 'index.html';
        return false;
    }
    
    return true;
}

// Social login (simulated)
function socialLogin(provider) {
    showNotification(`Connexion avec ${provider} en cours...`, 'info');
    
    // Simulate social login delay
    setTimeout(() => {
        // Create a mock user for social login
        const socialUser = {
            id: 999,
            firstName: 'Utilisateur',
            lastName: provider,
            email: `user@${provider.toLowerCase()}.com`,
            phone: '0600000000',
            password: 'social_login',
            address: {
                street: '123 Rue de la République',
                city: 'Paris',
                postalCode: '75001',
                country: 'France'
            },
            registeredAt: new Date().toISOString().split('T')[0],
            orders: []
        };
        
        currentUser = socialUser;
        localStorage.setItem('currentUser', JSON.stringify(socialUser));
        updateUserInterface();
        showNotification(`Connexion avec ${provider} réussie!`, 'success');
        
        // Redirect to home page
        window.location.href = 'index.html';
    }, 1500);
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    checkAuthentication();
    
    // Setup forms based on current page
    if (window.location.pathname.includes('login.html')) {
        setupLoginForm();
        setupPasswordToggle();
    }
    
    if (window.location.pathname.includes('register.html')) {
        setupRegisterForm();
        setupPasswordToggle();
        setupPasswordValidation();
    }
});

// Export functions for global access
window.login = login;
window.register = register;
window.logout = logout;
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;
window.showMyOrders = showMyOrders;
window.socialLogin = socialLogin;
window.validatePassword = validatePassword;
window.validatePasswordMatch = validatePasswordMatch;
