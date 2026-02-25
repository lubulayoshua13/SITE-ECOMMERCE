// ========================================
// ShopElite - Admin Dashboard Management
// ========================================

// Admin dashboard functions
let currentSection = 'dashboard';

// Initialize admin dashboard
function initializeAdmin() {
    // Check admin authentication
    if (!currentUser || currentUser.email !== 'admin@shopelite.com') {
        showNotification('Accès non autorisé', 'error');
        window.location.href = 'login.html';
        return;
    }
    
    loadAdminDashboard();
    setupAdminNavigation();
    setupAdminEventListeners();
}

// Load admin dashboard
function loadAdminDashboard() {
    loadDashboardStats();
    loadRecentOrders();
    loadStockStatus();
}

// Load dashboard statistics
function loadDashboardStats() {
    const productStats = dataManager.getProductStats();
    const orderStats = dataManager.getOrderStats();
    
    // Update statistics cards
    updateStatCard('revenue', orderStats.totalRevenue, '€');
    updateStatCard('orders', orderStats.totalOrders);
    updateStatCard('products', productStats.totalProducts);
    updateStatCard('customers', dataManager.getAllUsers().length);
}

// Update stat card
function updateStatCard(type, value, suffix = '') {
    const cards = document.querySelectorAll('.border-left-primary, .border-left-success, .border-left-info, .border-left-warning');
    
    const typeToCard = {
        'revenue': 0, // Primary card
        'orders': 1,  // Success card
        'products': 2, // Info card
        'customers': 3 // Warning card
    };
    
    const cardIndex = typeToCard[type];
    if (cardIndex !== undefined && cards[cardIndex]) {
        const valueElement = cards[cardIndex].querySelector('.h5.mb-0');
        if (valueElement) {
            valueElement.textContent = formatNumber(value) + suffix;
        }
    }
}

// Format number for display
function formatNumber(num) {
    return new Intl.NumberFormat('fr-FR').format(num);
}

// Load recent orders
function loadRecentOrders() {
    const container = document.getElementById('recent-orders');
    if (!container) return;
    
    const orders = dataManager.getAllOrders().slice(-5).reverse();
    
    container.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${formatPrice(order.total)}</td>
            <td><span class="badge bg-${getStatusColor(order.status)}">${getStatusText(order.status)}</span></td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-outline-secondary" onclick="updateOrderStatus('${order.id}', 'processing')">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load stock status
function loadStockStatus() {
    const container = document.getElementById('stock-status');
    if (!container) return;
    
    const products = dataManager.getAllProducts();
    const lowStockProducts = products.filter(p => p.stock < 10);
    const outOfStockProducts = products.filter(p => p.stock === 0);
    
    container.innerHTML = `
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-center">
                <span>Produits en stock faible</span>
                <span class="badge bg-warning">${lowStockProducts.length}</span>
            </div>
            ${lowStockProducts.slice(0, 3).map(p => `
                <small class="text-muted d-block">${p.name}: ${p.stock} unités</small>
            `).join('')}
        </div>
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-center">
                <span>Produits en rupture</span>
                <span class="badge bg-danger">${outOfStockProducts.length}</span>
            </div>
            ${outOfStockProducts.slice(0, 3).map(p => `
                <small class="text-muted d-block">${p.name}</small>
            `).join('')}
        </div>
        <div>
            <div class="d-flex justify-content-between align-items-center">
                <span>Total produits</span>
                <span class="badge bg-info">${products.length}</span>
            </div>
        </div>
    `;
}

// Setup admin navigation
function setupAdminNavigation() {
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = this.getAttribute('data-section');
            if (section) {
                showAdminSection(section);
            }
        });
    });
}

// Show admin section
function showAdminSection(section) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.style.display = 'none';
    });
    
    // Show selected section
    const sectionElement = document.getElementById(`${section}-section`);
    if (sectionElement) {
        sectionElement.style.display = 'block';
    }
    
    // Update navigation
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-section="${section}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Load section-specific content
    loadAdminSectionContent(section);
    
    currentSection = section;
}

// Load admin section content
function loadAdminSectionContent(section) {
    switch (section) {
        case 'dashboard':
            loadAdminDashboard();
            break;
        case 'products':
            loadProductsManagement();
            break;
        case 'orders':
            loadOrdersManagement();
            break;
        case 'customers':
            loadCustomersManagement();
            break;
        case 'categories':
            loadCategoriesManagement();
            break;
        case 'analytics':
            loadAnalyticsSection();
            break;
        case 'settings':
            loadSettingsSection();
            break;
    }
}

// Load products management
function loadProductsManagement() {
    const container = document.getElementById('products-table');
    if (!container) return;
    
    const products = dataManager.getAllProducts();
    
    container.innerHTML = products.map(product => `
        <tr>
            <td>
                <img src="${product.image}" alt="${product.name}" width="50" height="50" class="rounded">
            </td>
            <td>${product.name}</td>
            <td>${getCategoryName(product.category)}</td>
            <td>${formatPrice(product.price)}</td>
            <td>
                <span class="badge ${product.stock > 10 ? 'bg-success' : product.stock > 0 ? 'bg-warning' : 'bg-danger'}">
                    ${product.stock}
                </span>
            </td>
            <td>
                <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}">
                    ${product.stock > 0 ? 'Actif' : 'Inactif'}
                </span>
            </td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-outline-danger" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load orders management
function loadOrdersManagement() {
    const container = document.getElementById('orders-table');
    if (!container) return;
    
    const orders = dataManager.getAllOrders().reverse();
    
    container.innerHTML = orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${order.items.length} articles</td>
            <td>${formatPrice(order.total)}</td>
            <td>
                <select class="form-select form-select-sm" onchange="updateOrderStatus('${order.id}', this.value)">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>En attente</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>En traitement</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Expédiée</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Livrée</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Annulée</option>
                </select>
            </td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-outline-success" onclick="printOrder('${order.id}')">
                        <i class="fas fa-print"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load customers management
function loadCustomersManagement() {
    // This would be implemented if we had a customers section
    console.log('Loading customers management...');
}

// Load categories management
function loadCategoriesManagement() {
    // This would be implemented if we had a categories section
    console.log('Loading categories management...');
}

// Load analytics section
function loadAnalyticsSection() {
    // This would be implemented if we had an analytics section
    console.log('Loading analytics...');
}

// Load settings section
function loadSettingsSection() {
    // This would be implemented if we had a settings section
    console.log('Loading settings...');
}

// Setup admin event listeners
function setupAdminEventListeners() {
    // Add product form
    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addProduct();
        });
    }
    
    // Search functionality
    const searchInput = document.querySelector('input[type="search"]');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            filterAdminTable(query);
        });
    }
}

// Add new product
function addProduct() {
    const productData = {
        id: dataManager.getAllProducts().length + 1,
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        price: parseFloat(document.getElementById('product-price').value),
        stock: parseInt(document.getElementById('product-stock').value),
        image: document.getElementById('product-image').value || `https://picsum.photos/seed/product${Date.now()}/400/300`,
        description: document.getElementById('product-description').value,
        rating: 0,
        reviews: 0,
        featured: false,
        specifications: {
            "Catégorie": getCategoryName(document.getElementById('product-category').value),
            "Prix": formatPrice(parseFloat(document.getElementById('product-price').value)),
            "Stock": document.getElementById('product-stock').value + " unités"
        }
    };
    
    // Add to products array (in real app, this would save to database)
    products.push(productData);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addProductModal'));
    modal.hide();
    
    // Reset form
    document.getElementById('add-product-form').reset();
    
    // Refresh products table
    if (currentSection === 'products') {
        loadProductsManagement();
    }
    
    // Update dashboard stats
    loadDashboardStats();
    
    showNotification('Produit ajouté avec succès', 'success');
}

// Edit product
function editProduct(productId) {
    const product = dataManager.getProductById(productId);
    if (!product) return;
    
    // Fill modal with product data
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-description').value = product.description;
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('addProductModal'));
    modal.show();
    
    // Change modal title
    document.querySelector('#addProductModal .modal-title').textContent = 'Modifier un produit';
    
    // Change add button to update button
    const addButton = document.querySelector('#addProductModal .btn-primary');
    addButton.textContent = 'Mettre à jour';
    addButton.onclick = () => updateProduct(productId);
}

// Update product
function updateProduct(productId) {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return;
    
    // Update product data
    products[productIndex] = {
        ...products[productIndex],
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        price: parseFloat(document.getElementById('product-price').value),
        stock: parseInt(document.getElementById('product-stock').value),
        image: document.getElementById('product-image').value || products[productIndex].image,
        description: document.getElementById('product-description').value
    };
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addProductModal'));
    modal.hide();
    
    // Reset modal
    document.querySelector('#addProductModal .modal-title').textContent = 'Ajouter un produit';
    const addButton = document.querySelector('#addProductModal .btn-primary');
    addButton.textContent = 'Ajouter';
    addButton.onclick = addProduct;
    
    // Reset form
    document.getElementById('add-product-form').reset();
    
    // Refresh products table
    if (currentSection === 'products') {
        loadProductsManagement();
    }
    
    showNotification('Produit mis à jour avec succès', 'success');
}

// Delete product
function deleteProduct(productId) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) return;
    
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return;
    
    const productName = products[productIndex].name;
    products.splice(productIndex, 1);
    
    // Refresh products table
    if (currentSection === 'products') {
        loadProductsManagement();
    }
    
    // Update dashboard stats
    loadDashboardStats();
    
    showNotification(`${productName} supprimé avec succès`, 'success');
}

// View order details
function viewOrder(orderId) {
    const order = dataManager.getOrderById(orderId);
    if (!order) return;
    
    // Create modal with order details
    const modalHtml = `
        <div class="modal fade" id="orderModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Détails de la commande #${order.id}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <h6>Client</h6>
                                <p>${order.customer}<br>${order.email}</p>
                            </div>
                            <div class="col-md-6">
                                <h6>Adresse de livraison</h6>
                                <p>${order.shipping.address}<br>
                                   ${order.shipping.postalCode} ${order.shipping.city}<br>
                                   ${order.shipping.country}</p>
                            </div>
                        </div>
                        <h6>Articles</h6>
                        <div class="table-responsive">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Produit</th>
                                        <th>Quantité</th>
                                        <th>Prix unitaire</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${order.items.map(item => {
                                        const product = dataManager.getProductById(item.productId);
                                        return `
                                            <tr>
                                                <td>${product ? product.name : 'Produit inconnu'}</td>
                                                <td>${item.quantity}</td>
                                                <td>${formatPrice(item.price)}</td>
                                                <td>${formatPrice(item.price * item.quantity)}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                        <div class="row mt-3">
                            <div class="col-md-6">
                                <h6>Récapitulatif</h6>
                                <p>Sous-total: ${formatPrice(order.subtotal)}<br>
                                   Livraison: ${formatPrice(order.shipping)}<br>
                                   TVA: ${formatPrice(order.tax)}<br>
                                   <strong>Total: ${formatPrice(order.total)}</strong></p>
                            </div>
                            <div class="col-md-6">
                                <h6>Statut</h6>
                                <select class="form-select" onchange="updateOrderStatus('${order.id}', this.value)">
                                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>En attente</option>
                                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>En traitement</option>
                                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Expédiée</option>
                                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Livrée</option>
                                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Annulée</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal
    const existingModal = document.getElementById('orderModal');
    if (existingModal) existingModal.remove();
    
    // Add modal and show
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = new bootstrap.Modal(document.getElementById('orderModal'));
    modal.show();
}

// Update order status
function updateOrderStatus(orderId, status) {
    if (dataManager.updateOrderStatus(orderId, status)) {
        showNotification('Statut de la commande mis à jour', 'success');
        
        // Refresh current section if needed
        if (currentSection === 'orders' || currentSection === 'dashboard') {
            loadAdminSectionContent(currentSection);
        }
    }
}

// Print order
function printOrder(orderId) {
    const order = dataManager.getOrderById(orderId);
    if (!order) return;
    
    // Create printable content
    const printContent = `
        <html>
            <head>
                <title>Commande #${order.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .section { margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>ShopElite</h1>
                    <h2>Commande #${order.id}</h2>
                    <p>Date: ${order.date}</p>
                </div>
                
                <div class="section">
                    <h3>Client</h3>
                    <p>${order.customer}<br>${order.email}</p>
                </div>
                
                <div class="section">
                    <h3>Adresse de livraison</h3>
                    <p>${order.shipping.address}<br>
                       ${order.shipping.postalCode} ${order.shipping.city}<br>
                       ${order.shipping.country}</p>
                </div>
                
                <div class="section">
                    <h3>Articles</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Produit</th>
                                <th>Quantité</th>
                                <th>Prix unitaire</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items.map(item => {
                                const product = dataManager.getProductById(item.productId);
                                return `
                                    <tr>
                                        <td>${product ? product.name : 'Produit inconnu'}</td>
                                        <td>${item.quantity}</td>
                                        <td>${formatPrice(item.price)}</td>
                                        <td>${formatPrice(item.price * item.quantity)}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="section">
                    <h3>Récapitulatif</h3>
                    <p>Sous-total: ${formatPrice(order.subtotal)}<br>
                       Livraison: ${formatPrice(order.shipping)}<br>
                       TVA: ${formatPrice(order.tax)}<br>
                       <strong>Total: ${formatPrice(order.total)}</strong></p>
                </div>
            </body>
        </html>
    `;
    
    // Open print window
    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
}

// Filter admin table
function filterAdminTable(query) {
    const table = document.querySelector('.table');
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

// Get category name
function getCategoryName(categoryId) {
    const category = dataManager.getCategoryById(categoryId);
    return category ? category.name : categoryId;
}

// Initialize admin on page load
if (window.location.pathname.includes('admin.html')) {
    document.addEventListener('DOMContentLoaded', initializeAdmin);
}

// Export functions for global access
window.addProduct = addProduct;
window.editProduct = editProduct;
window.updateProduct = updateProduct;
window.deleteProduct = deleteProduct;
window.viewOrder = viewOrder;
window.updateOrderStatus = updateOrderStatus;
window.printOrder = printOrder;
window.showAdminSection = showAdminSection;
