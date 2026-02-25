// ========================================
// ShopElite - Main JavaScript
// ========================================

// Global variables
let currentUser = null;
let currentPage = 1;
let itemsPerPage = 12;
let currentFilters = {};
let currentSort = 'name';

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Load user session
    loadUserSession();
    
    // Initialize cart
    initializeCart();
    
    // Load page-specific content
    loadPageContent();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize animations
    initializeAnimations();
    
    console.log('ShopElite initialized successfully');
}

// Load user session
function loadUserSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
}

// Update user interface based on login status
function updateUserInterface() {
    const accountDropdown = document.querySelector('.dropdown-menu');
    if (accountDropdown && currentUser) {
        // Update account dropdown with user info
        const welcomeItem = document.createElement('li');
        welcomeItem.innerHTML = `<div class="dropdown-item-text">Bonjour, ${currentUser.firstName}</div>`;
        accountDropdown.insertBefore(welcomeItem, accountDropdown.firstChild);
        
        // Add logout option
        const logoutItem = document.createElement('li');
        logoutItem.innerHTML = `<a class="dropdown-item" href="#" onclick="logout()">Déconnexion</a>`;
        accountDropdown.appendChild(logoutItem);
    }
}

// Load page-specific content
function loadPageContent() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.split('/').pop().replace('.html', '') || 'index';
    
    switch (pageName) {
        case 'index':
            loadHomePage();
            break;
        case 'products':
            loadProductsPage();
            break;
        case 'product-detail':
            loadProductDetailPage();
            break;
        case 'cart':
            loadCartPage();
            break;
        case 'checkout':
            loadCheckoutPage();
            break;
        case 'login':
            loadLoginPage();
            break;
        case 'register':
            loadRegisterPage();
            break;
        case 'admin':
            loadAdminPage();
            break;
    }
}

// Load home page content
function loadHomePage() {
    // Load featured products
    const featuredContainer = document.getElementById('featured-products');
    if (featuredContainer) {
        const featuredProducts = dataManager.getFeaturedProducts();
        displayProducts(featuredProducts, featuredContainer, 4);
    }
    
    // Load hero banner
    const heroBanner = document.querySelector('.hero-section img');
    if (heroBanner) {
        heroBanner.src = 'https://picsum.photos/seed/hero/1200/600';
        heroBanner.alt = 'ShopElite - Votre boutique en ligne';
    }
}

// Load products page
function loadProductsPage() {
    // Load all products
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        const allProducts = dataManager.getAllProducts();
        displayProducts(allProducts, productsContainer);
    }
    
    // Setup filters
    setupProductFilters();
    
    // Setup sorting
    setupProductSorting();
    
    // Setup pagination
    setupPagination();
}

// Load product detail page
function loadProductDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        const product = dataManager.getProductById(parseInt(productId));
        if (product) {
            displayProductDetail(product);
            loadRelatedProducts(product.category);
        } else {
            showNotification('Produit non trouvé', 'error');
            window.location.href = 'products.html';
        }
    } else {
        window.location.href = 'products.html';
    }
}

// Load cart page
function loadCartPage() {
    displayCartItems();
    updateCartSummary();
    loadRelatedProducts();
}

// Load checkout page
function loadCheckoutPage() {
    if (getCartItems().length === 0) {
        showNotification('Votre panier est vide', 'warning');
        window.location.href = 'cart.html';
        return;
    }
    
    displayOrderSummary();
    setupCheckoutForm();
}

// Load login page
function loadLoginPage() {
    setupLoginForm();
    setupPasswordToggle();
}

// Load register page
function loadRegisterPage() {
    setupRegisterForm();
    setupPasswordToggle();
    setupPasswordValidation();
}

// Load admin page
function loadAdminPage() {
    // Check if user is admin
    if (!currentUser || currentUser.email !== 'admin@shopelite.com') {
        showNotification('Accès non autorisé', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    loadAdminDashboard();
    setupAdminNavigation();
}

// Display products in grid
function displayProducts(products, container, maxItems = null) {
    if (!container) return;
    
    const productsToShow = maxItems ? products.slice(0, maxItems) : products;
    
    container.innerHTML = productsToShow.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="card product-card h-100">
                <div class="position-relative">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    ${product.oldPrice ? `<span class="badge bg-danger">-${Math.round((1 - product.price / product.oldPrice) * 100)}%</span>` : ''}
                    ${product.stock < 10 ? `<span class="badge bg-warning">Stock limité</span>` : ''}
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <div class="mb-2">
                        <span class="price">${product.price.toFixed(2)}€</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)}€</span>` : ''}
                    </div>
                    <div class="mb-2">
                        ${generateStarRating(product.rating)}
                        <small class="text-muted">(${product.reviews} avis)</small>
                    </div>
                    <div class="mt-auto">
                        <button class="btn btn-primary w-100" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Ajouter au panier
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-outline-secondary w-100 mt-2">
                            Voir les détails
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add fade-in animation
    container.querySelectorAll('.product-card').forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
}

// Display product detail
function displayProductDetail(product) {
    const container = document.getElementById('product-detail-container');
    if (!container) return;
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }
    
    container.innerHTML = `
        <div class="col-md-6">
            <div class="product-detail-image">
                <img src="${product.image}" class="img-fluid" alt="${product.name}">
            </div>
        </div>
        <div class="col-md-6">
            <div class="product-info">
                <h1>${product.name}</h1>
                <div class="product-price">
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice.toFixed(2)}€</span>` : ''}
                    ${product.price.toFixed(2)}€
                </div>
                <div class="mb-3">
                    ${generateStarRating(product.rating)}
                    <span class="text-muted">(${product.reviews} avis)</span>
                </div>
                <div class="product-description">
                    ${product.description}
                </div>
                <div class="mb-3">
                    <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}">
                        ${product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock'}
                    </span>
                </div>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button onclick="decreaseQuantity()">-</button>
                        <input type="number" id="product-quantity" value="1" min="1" max="${product.stock}" readonly>
                        <button onclick="increaseQuantity()">+</button>
                    </div>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Ajouter au panier
                    </button>
                </div>
                <div class="mt-3">
                    <h6>Spécifications principales:</h6>
                    <ul class="list-unstyled">
                        ${Object.entries(product.specifications).slice(0, 3).map(([key, value]) => 
                            `<li><strong>${key}:</strong> ${value}</li>`
                        ).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Load product tabs content
    loadProductTabs(product);
}

// Load product tabs
function loadProductTabs(product) {
    // Description tab
    const descriptionTab = document.getElementById('product-description');
    if (descriptionTab) {
        descriptionTab.innerHTML = product.description;
    }
    
    // Specifications tab
    const specsTab = document.getElementById('product-specs');
    if (specsTab) {
        specsTab.innerHTML = Object.entries(product.specifications).map(([key, value]) => `
            <tr>
                <td><strong>${key}</strong></td>
                <td>${value}</td>
            </tr>
        `).join('');
    }
    
    // Reviews tab
    const reviewsTab = document.getElementById('reviews-tab');
    if (reviewsTab) {
        reviewsTab.textContent = `Avis (${product.reviews})`;
    }
    
    loadProductReviews(product.id);
}

// Load product reviews
function loadProductReviews(productId) {
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList) return;
    
    const reviews = dataManager.getReviewsByProduct(productId);
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p class="text-muted">Aucun avis pour ce produit.</p>';
        return;
    }
    
    reviewsList.innerHTML = reviews.map(review => `
        <div class="border-bottom pb-3 mb-3">
            <div class="d-flex justify-content-between mb-2">
                <strong>${review.userId}</strong>
                <small class="text-muted">${review.date}</small>
            </div>
            <div class="mb-2">
                ${generateStarRating(review.rating)}
            </div>
            <p class="mb-2">${review.comment}</p>
            <div>
                <button class="btn btn-sm btn-outline-secondary">
                    <i class="fas fa-thumbs-up"></i> Utile (${review.helpful})
                </button>
            </div>
        </div>
    `).join('');
}

// Load related products
function loadRelatedProducts(category = null) {
    const container = document.getElementById('related-products');
    if (!container) return;
    
    let relatedProducts;
    if (category) {
        relatedProducts = dataManager.getProductsByCategory(category).filter(p => !p.featured);
    } else {
        relatedProducts = dataManager.getAllProducts().slice(0, 4);
    }
    
    displayProducts(relatedProducts.slice(0, 4), container);
}

// Generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-warning"></i>';
    }
    
    return stars;
}

// Setup product filters
function setupProductFilters() {
    const categoryCheckboxes = document.querySelectorAll('input[type="checkbox"][id^="cat-"]');
    const priceRadios = document.querySelectorAll('input[type="radio"][name="price"]');
    
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });
    
    priceRadios.forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });
}

// Apply product filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('input[type="checkbox"][id^="cat-"]:checked'))
        .map(cb => cb.id.replace('cat-', ''));
    
    const selectedPrice = document.querySelector('input[type="radio"][name="price"]:checked')?.id;
    
    let filters = {};
    
    if (selectedCategories.length > 0) {
        filters.categories = selectedCategories;
    }
    
    if (selectedPrice && selectedPrice !== 'price-all') {
        const priceRange = selectedPrice.replace('price-', '');
        if (priceRange === '0-50') {
            filters.maxPrice = 50;
        } else if (priceRange === '50-100') {
            filters.minPrice = 50;
            filters.maxPrice = 100;
        } else if (priceRange === '100+') {
            filters.minPrice = 100;
        }
    }
    
    currentFilters = filters;
    loadFilteredProducts();
}

// Load filtered products
function loadFilteredProducts() {
    let filteredProducts = dataManager.getAllProducts();
    
    if (currentFilters.categories) {
        filteredProducts = filteredProducts.filter(p => 
            currentFilters.categories.includes(p.category)
        );
    }
    
    if (currentFilters.minPrice) {
        filteredProducts = filteredProducts.filter(p => p.price >= currentFilters.minPrice);
    }
    
    if (currentFilters.maxPrice) {
        filteredProducts = filteredProducts.filter(p => p.price <= currentFilters.maxPrice);
    }
    
    // Apply sorting
    filteredProducts = dataManager.sortProducts(filteredProducts, currentSort);
    
    // Update product count
    const productCount = document.getElementById('product-count');
    if (productCount) {
        productCount.textContent = filteredProducts.length;
    }
    
    // Display products
    const container = document.getElementById('products-container');
    if (container) {
        displayProducts(filteredProducts, container);
    }
}

// Setup product sorting
function setupProductSorting() {
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            loadFilteredProducts();
        });
    }
}

// Setup pagination
function setupPagination() {
    // Implementation would depend on total number of products
    // This is a simplified version
}

// Quantity controls for product detail
function increaseQuantity() {
    const input = document.getElementById('product-quantity');
    if (input) {
        const max = parseInt(input.max);
        const current = parseInt(input.value);
        if (current < max) {
            input.value = current + 1;
        }
    }
}

function decreaseQuantity() {
    const input = document.getElementById('product-quantity');
    if (input) {
        const current = parseInt(input.value);
        if (current > 1) {
            input.value = current - 1;
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.querySelector('input[type="search"]');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value;
            if (query.length > 2) {
                const results = dataManager.searchProducts(query);
                // Display search results
                console.log('Search results:', results);
            }
        });
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('form[action="#"]');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                showNotification('Inscription à la newsletter réussie!', 'success');
                this.reset();
            }
        });
    }
    
    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h5').textContent;
            // Navigate to products page with category filter
            window.location.href = `products.html?category=${categoryName.toLowerCase()}`;
        });
    });
}

// Initialize animations
function initializeAnimations() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.product-card, .category-card, .card').forEach(el => {
        observer.observe(el);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'error' ? 'danger' : type === 'warning' ? 'warning' : type === 'success' ? 'success' : 'primary'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: 3000
    });
    
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Create toast container
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = '1050';
    document.body.appendChild(container);
    return container;
}

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.clearCart = clearCart;
window.showNotification = showNotification;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.applyFilters = applyFilters;
