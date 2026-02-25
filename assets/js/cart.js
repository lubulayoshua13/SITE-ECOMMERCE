// ========================================
// ShopElite - Shopping Cart Management
// ========================================

// Cart management functions
let cart = [];

// Initialize cart
function initializeCart() {
    const savedCart = localStorage.getItem('shopelite_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartUI();
}

// Get cart items
function getCartItems() {
    return cart;
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = dataManager.getProductById(productId);
    if (!product) {
        showNotification('Produit non trouvé', 'error');
        return;
    }

    if (product.stock < quantity) {
        showNotification('Stock insuffisant', 'warning');
        return;
    }

    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
            showNotification('Stock insuffisant', 'warning');
            return;
        }
        existingItem.quantity = newQuantity;
    } else {
        cart.push({
            productId: productId,
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} ajouté au panier`, 'success');
    
    // Update button state
    const addButton = event?.target;
    if (addButton) {
        const originalText = addButton.innerHTML;
        addButton.innerHTML = '<i class="fas fa-check"></i> Ajouté';
        addButton.disabled = true;
        
        setTimeout(() => {
            addButton.innerHTML = originalText;
            addButton.disabled = false;
        }, 2000);
    }
}

// Remove item from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.productId === productId);
    if (itemIndex > -1) {
        const product = dataManager.getProductById(productId);
        cart.splice(itemIndex, 1);
        saveCart();
        updateCartUI();
        showNotification(`${product.name} retiré du panier`, 'info');
    }
}

// Update cart item quantity
function updateCartItemQuantity(productId, newQuantity) {
    const product = dataManager.getProductById(productId);
    if (!product) return;

    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > product.stock) {
        showNotification('Stock insuffisant', 'warning');
        return;
    }

    const item = cart.find(item => item.productId === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartUI();
    }
}

// Clear cart
function clearCart() {
    if (confirm('Êtes-vous sûr de vouloir vider votre panier?')) {
        cart = [];
        saveCart();
        updateCartUI();
        showNotification('Panier vidé', 'info');
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('shopelite_cart', JSON.stringify(cart));
}

// Update cart UI
function updateCartUI() {
    updateCartCount();
    updateCartTotal();
    
    // Update cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
        updateCartSummary();
    }
    
    // Update checkout page if on checkout page
    if (window.location.pathname.includes('checkout.html')) {
        displayOrderSummary();
    }
}

// Update cart count in navigation
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        element.style.display = totalItems > 0 ? 'inline-block' : 'none';
    });
}

// Calculate cart totals
function calculateCartTotals() {
    let subtotal = 0;
    let totalItems = 0;
    
    cart.forEach(item => {
        const product = dataManager.getProductById(item.productId);
        if (product) {
            subtotal += product.price * item.quantity;
            totalItems += item.quantity;
        }
    });
    
    const shipping = subtotal > 0 ? 5 : 0; // Free shipping over 100€ would be implemented here
    const tax = subtotal * 0.2; // 20% TVA
    const total = subtotal + shipping + tax;
    
    return {
        subtotal,
        shipping,
        tax,
        total,
        totalItems
    };
}

// Update cart total
function updateCartTotal() {
    const totals = calculateCartTotals();
    
    // Update cart summary elements
    const subtotalElements = document.querySelectorAll('#subtotal, #order-subtotal');
    const shippingElements = document.querySelectorAll('#shipping, #order-shipping');
    const taxElements = document.querySelectorAll('#tax, #order-tax');
    const totalElements = document.querySelectorAll('#total, #order-total');
    
    subtotalElements.forEach(el => {
        if (el) el.textContent = formatPrice(totals.subtotal);
    });
    
    shippingElements.forEach(el => {
        if (el) el.textContent = formatPrice(totals.shipping);
    });
    
    taxElements.forEach(el => {
        if (el) el.textContent = formatPrice(totals.tax);
    });
    
    totalElements.forEach(el => {
        if (el) el.textContent = formatPrice(totals.total);
    });
}

// Display cart items
function displayCartItems() {
    const container = document.getElementById('cart-items');
    const emptyMessage = document.getElementById('empty-cart');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '';
        if (emptyMessage) {
            emptyMessage.style.display = 'block';
        }
        return;
    }
    
    if (emptyMessage) {
        emptyMessage.style.display = 'none';
    }
    
    container.innerHTML = cart.map(item => {
        const product = dataManager.getProductById(item.productId);
        if (!product) return '';
        
        return `
            <div class="cart-item">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${product.image}" alt="${product.name}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-3">
                        <h5>${product.name}</h5>
                        <small class="text-muted">${product.category}</small>
                    </div>
                    <div class="col-md-2">
                        <div class="price">${formatPrice(product.price)}</div>
                    </div>
                    <div class="col-md-3">
                        <div class="quantity-control">
                            <button onclick="updateCartItemQuantity(${product.productId}, ${item.quantity - 1})">-</button>
                            <input type="number" value="${item.quantity}" min="1" max="${product.stock}" 
                                   onchange="updateCartItemQuantity(${product.productId}, parseInt(this.value))">
                            <button onclick="updateCartItemQuantity(${product.productId}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="col-md-2 text-end">
                        <div class="fw-bold">${formatPrice(product.price * item.quantity)}</div>
                        <button class="btn btn-sm btn-outline-danger mt-2" onclick="removeFromCart(${product.productId})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Update cart summary
function updateCartSummary() {
    const totals = calculateCartTotals();
    
    // Update summary elements
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = formatPrice(totals.subtotal);
    if (shippingEl) shippingEl.textContent = formatPrice(totals.shipping);
    if (taxEl) taxEl.textContent = formatPrice(totals.tax);
    if (totalEl) totalEl.textContent = formatPrice(totals.total);
    
    // Update checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// Display order summary (for checkout page)
function displayOrderSummary() {
    const container = document.getElementById('order-items');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-muted">Votre panier est vide</p>';
        return;
    }
    
    container.innerHTML = cart.map(item => {
        const product = dataManager.getProductById(item.productId);
        if (!product) return '';
        
        return `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                    <div class="fw-bold">${product.name}</div>
                    <small class="text-muted">Quantité: ${item.quantity}</small>
                </div>
                <div>${formatPrice(product.price * item.quantity)}</div>
            </div>
        `;
    }).join('');
}

// Apply promo code
function applyPromoCode() {
    const codeInput = document.getElementById('promo-code');
    const messageEl = document.getElementById('promo-message');
    
    if (!codeInput || !messageEl) return;
    
    const code = codeInput.value.trim();
    if (!code) {
        showNotification('Veuillez entrer un code promo', 'warning');
        return;
    }
    
    const totals = calculateCartTotals();
    const promo = dataManager.validatePromoCode(code, totals.subtotal);
    
    if (!promo) {
        messageEl.textContent = 'Code promo invalide ou non applicable';
        messageEl.className = 'text-danger';
        messageEl.style.display = 'block';
        return;
    }
    
    let discountAmount = 0;
    if (promo.type === 'percentage') {
        discountAmount = totals.subtotal * (promo.discount / 100);
    } else {
        discountAmount = promo.discount;
    }
    
    messageEl.textContent = `Code promo appliqué: -${formatPrice(discountAmount)}`;
    messageEl.className = 'text-success';
    messageEl.style.display = 'block';
    
    // Update total with discount
    const newTotal = totals.total - discountAmount;
    const totalEl = document.getElementById('total');
    if (totalEl) {
        totalEl.textContent = formatPrice(newTotal);
    }
    
    // Store promo code for checkout
    localStorage.setItem('applied_promo', JSON.stringify(promo));
}

// Checkout process
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Votre panier est vide', 'warning');
        return;
    }
    
    if (!currentUser) {
        showNotification('Veuillez vous connecter pour continuer', 'info');
        window.location.href = 'login.html';
        return;
    }
    
    window.location.href = 'checkout.html';
}

// Place order
function placeOrder(orderData) {
    const orderItems = cart.map(item => {
        const product = dataManager.getProductById(item.productId);
        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product.price
        };
    });
    
    const totals = calculateCartTotals();
    
    const order = {
        ...orderData,
        items: orderItems,
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        customer: currentUser
    };
    
    const newOrder = dataManager.addOrder(order);
    
    // Clear cart after successful order
    cart = [];
    saveCart();
    updateCartUI();
    
    // Clear promo code
    localStorage.removeItem('applied_promo');
    
    return newOrder;
}

// Setup cart page event listeners
function setupCartPageListeners() {
    // Apply promo code button
    const applyPromoBtn = document.getElementById('apply-promo');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', applyPromoCode);
    }
    
    // Promo code input enter key
    const promoInput = document.getElementById('promo-code');
    if (promoInput) {
        promoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyPromoCode();
            }
        });
    }
    
    // Clear cart button (if exists)
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
}

// Initialize cart page
if (window.location.pathname.includes('cart.html')) {
    document.addEventListener('DOMContentLoaded', setupCartPageListeners);
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.clearCart = clearCart;
window.applyPromoCode = applyPromoCode;
window.proceedToCheckout = proceedToCheckout;
window.placeOrder = placeOrder;
