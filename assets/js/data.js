// ========================================
// ShopElite - Product Data
// ========================================

// Product Database
const products = [
    {
        id: 1,
        name: "T-shirt Premium Cotton",
        category: "clothing",
        price: 29.99,
        oldPrice: 39.99,
        image: "https://picsum.photos/seed/tshirt1/400/300",
        description: "T-shirt en coton premium de haute qualité, confortable et durable. Disponible en plusieurs couleurs.",
        stock: 50,
        rating: 4.5,
        reviews: 23,
        featured: true,
        specifications: {
            "Matière": "100% Coton",
            "Tailles": "S, M, L, XL, XXL",
            "Couleurs": "Blanc, Noir, Gris, Bleu",
            "Entretien": "Lavage machine 30°C",
            "Origine": "Fabriqué en France"
        }
    },
    {
        id: 2,
        name: "Smartphone Pro Max",
        category: "electronics",
        price: 899.99,
        oldPrice: 1099.99,
        image: "https://picsum.photos/seed/phone1/400/300",
        description: "Smartphone dernière génération avec écran OLED, processeur ultra-rapide et appareil photo professionnel.",
        stock: 25,
        rating: 4.8,
        reviews: 156,
        featured: true,
        specifications: {
            "Écran": "6.7\" OLED",
            "Processeur": "A15 Bionic",
            "Mémoire": "256GB",
            "Appareil photo": "Triple capteur 48MP",
            "Batterie": "4500mAh"
        }
    },
    {
        id: 3,
        name: "Jean Slim Fit",
        category: "clothing",
        price: 59.99,
        oldPrice: null,
        image: "https://picsum.photos/seed/jean1/400/300",
        description: "Jean slim fit moderne, confortable et élégant. Parfait pour toutes les occasions.",
        stock: 35,
        rating: 4.3,
        reviews: 45,
        featured: false,
        specifications: {
            "Matière": "98% Coton, 2% Élasthanne",
            "Tailles": "28, 30, 32, 34, 36",
            "Couleurs": "Bleu foncé, Noir, Gris",
            "Style": "Slim Fit",
            "Origine": "Importé"
        }
    },
    {
        id: 4,
        name: "Laptop UltraBook",
        category: "electronics",
        price: 1299.99,
        oldPrice: 1499.99,
        image: "https://picsum.photos/seed/laptop1/400/300",
        description: "Ordinateur portable ultra-fin et performant, idéal pour le travail et les loisirs.",
        stock: 15,
        rating: 4.7,
        reviews: 89,
        featured: true,
        specifications: {
            "Écran": "14\" Full HD",
            "Processeur": "Intel Core i7",
            "Mémoire RAM": "16GB DDR4",
            "Stockage": "512GB SSD",
            "Autonomie": "12 heures"
        }
    },
    {
        id: 5,
        name: "Lampe de Bureau LED",
        category: "home",
        price: 34.99,
        oldPrice: null,
        image: "https://picsum.photos/seed/lamp1/400/300",
        description: "Lampe de bureau moderne avec éclairage LED réglable et design élégant.",
        stock: 60,
        rating: 4.2,
        reviews: 18,
        featured: false,
        specifications: {
            "Type": "LED",
            "Puissance": "10W",
            "Couleurs": "Blanc chaud, Blanc froid",
            "Dimensions": "40 x 25 x 15 cm",
            "Garantie": "2 ans"
        }
    },
    {
        id: 6,
        name: "Bestseller Fiction",
        category: "books",
        price: 19.99,
        oldPrice: 24.99,
        image: "https://picsum.photos/seed/book1/400/300",
        description: "Roman bestseller captivant qui vous tiendra en haleine du début à la fin.",
        stock: 100,
        rating: 4.6,
        reviews: 234,
        featured: true,
        specifications: {
            "Auteur": "Auteur Célèbre",
            "Pages": "450",
            "Format": "Poche",
            "Langue": "Français",
            "ISBN": "978-2-1234-5678-9"
        }
    },
    {
        id: 7,
        name: "Robe d'été",
        category: "clothing",
        price: 49.99,
        oldPrice: null,
        image: "https://picsum.photos/seed/dress1/400/300",
        description: "Robe d'été légère et élégante, parfaite pour les journées ensoleillées.",
        stock: 30,
        rating: 4.4,
        reviews: 67,
        featured: false,
        specifications: {
            "Matière": "Viscose",
            "Tailles": "XS, S, M, L",
            "Couleurs": "Floral, Uni",
            "Style": "Été",
            "Entretien": "Lavage délicat"
        }
    },
    {
        id: 8,
        name: "Tablette Pro",
        category: "electronics",
        price: 649.99,
        oldPrice: 799.99,
        image: "https://picsum.photos/seed/tablet1/400/300",
        description: "Tablette professionnelle avec écran haute résolution et performances exceptionnelles.",
        stock: 20,
        rating: 4.5,
        reviews: 112,
        featured: false,
        specifications: {
            "Écran": "11\" Retina",
            "Processeur": "M1",
            "Mémoire": "128GB",
            "Appareil photo": "12MP",
            "Connectivité": "WiFi 6, 5G"
        }
    },
    {
        id: 9,
        name: "Coussin Décoratif",
        category: "home",
        price: 24.99,
        oldPrice: null,
        image: "https://picsum.photos/seed/cushion1/400/300",
        description: "Coussin décoratif moderne pour ajouter une touche d'élégance à votre intérieur.",
        stock: 80,
        rating: 4.1,
        reviews: 34,
        featured: false,
        specifications: {
            "Dimensions": "45 x 45 cm",
            "Matière": "Coton et polyester",
            "Couleurs": "Multiple",
            "Entretien": "Lavage machine 30°C",
            "Remplissage": "Ouate hypoallergénique"
        }
    },
    {
        id: 10,
        name: "Guide de Cuisine",
        category: "books",
        price: 29.99,
        oldPrice: null,
        image: "https://picsum.photos/seed/cookbook1/400/300",
        description: "Livre de cuisine complet avec plus de 500 recettes du monde entier.",
        stock: 45,
        rating: 4.7,
        reviews: 178,
        featured: false,
        specifications: {
            "Auteur": "Chef Renommé",
            "Pages": "650",
            "Format": "Grand format",
            "Langue": "Français",
            "ISBN": "978-2-9876-5432-1"
        }
    },
    {
        id: 11,
        name: "Chaussures Sport",
        category: "clothing",
        price: 89.99,
        oldPrice: 119.99,
        image: "https://picsum.photos/seed/shoes1/400/300",
        description: "Chaussures de sport confortables et performantes pour toutes vos activités.",
        stock: 40,
        rating: 4.6,
        reviews: 92,
        featured: true,
        specifications: {
            "Pointures": "38, 39, 40, 41, 42, 43, 44, 45",
            "Matière": "Synthétique et mesh",
            "Couleurs": "Noir, Blanc, Rouge",
            "Technologie": "Amorti avancé",
            "Usage": "Running, Fitness"
        }
    },
    {
        id: 12,
        name: "Écouteurs Sans Fil",
        category: "electronics",
        price: 149.99,
        oldPrice: 199.99,
        image: "https://picsum.photos/seed/headphones1/400/300",
        description: "Écouteurs Bluetooth sans fil avec réduction de bruit active et qualité audio premium.",
        stock: 55,
        rating: 4.8,
        reviews: 267,
        featured: true,
        specifications: {
            "Type": "Intra-auriculaires",
            "Connectivité": "Bluetooth 5.0",
            "Autonomie": "24 heures avec boîtier",
            "Réduction bruit": "Active (ANC)",
            "Étanchéité": "IPX4"
        }
    }
];

// Categories
const categories = [
    { id: 'clothing', name: 'Vêtements', icon: 'fas fa-tshirt' },
    { id: 'electronics', name: 'Électronique', icon: 'fas fa-laptop' },
    { id: 'home', name: 'Maison', icon: 'fas fa-home' },
    { id: 'books', name: 'Livres', icon: 'fas fa-book' }
];

// Orders (simulated database)
let orders = [
    {
        id: 'ORD-001',
        customer: 'Jean Dupont',
        email: 'jean.dupont@email.com',
        date: '2024-01-15',
        items: [
            { productId: 1, quantity: 2, price: 29.99 },
            { productId: 6, quantity: 1, price: 19.99 }
        ],
        total: 79.97,
        status: 'delivered',
        shipping: {
            address: '123 Rue de la Paix',
            city: 'Paris',
            postalCode: '75001',
            country: 'France'
        }
    },
    {
        id: 'ORD-002',
        customer: 'Marie Martin',
        email: 'marie.martin@email.com',
        date: '2024-01-16',
        items: [
            { productId: 2, quantity: 1, price: 899.99 },
            { productId: 12, quantity: 1, price: 149.99 }
        ],
        total: 1049.98,
        status: 'processing',
        shipping: {
            address: '456 Avenue des Champs',
            city: 'Lyon',
            postalCode: '69000',
            country: 'France'
        }
    },
    {
        id: 'ORD-003',
        customer: 'Pierre Bernard',
        email: 'pierre.bernard@email.com',
        date: '2024-01-17',
        items: [
            { productId: 4, quantity: 1, price: 1299.99 },
            { productId: 5, quantity: 2, price: 34.99 }
        ],
        total: 1369.97,
        status: 'shipped',
        shipping: {
            address: '789 Boulevard Victor Hugo',
            city: 'Marseille',
            postalCode: '13000',
            country: 'France'
        }
    }
];

// Users (simulated database)
const users = [
    {
        id: 1,
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'jean.dupont@email.com',
        phone: '0612345678',
        password: 'password123', // In real app, this would be hashed
        address: {
            street: '123 Rue de la Paix',
            city: 'Paris',
            postalCode: '75001',
            country: 'France'
        },
        registeredAt: '2024-01-01',
        orders: ['ORD-001']
    },
    {
        id: 2,
        firstName: 'Marie',
        lastName: 'Martin',
        email: 'marie.martin@email.com',
        phone: '0623456789',
        password: 'password456', // In real app, this would be hashed
        address: {
            street: '456 Avenue des Champs',
            city: 'Lyon',
            postalCode: '69000',
            country: 'France'
        },
        registeredAt: '2024-01-05',
        orders: ['ORD-002']
    }
];

// Reviews (simulated database)
const reviews = [
    {
        productId: 1,
        userId: 1,
        rating: 5,
        comment: "Excellent t-shirt, très confortable et de bonne qualité. Je recommande !",
        date: '2024-01-10',
        helpful: 12
    },
    {
        productId: 1,
        userId: 2,
        rating: 4,
        comment: "Bon produit, taille un peu petite mais très joli.",
        date: '2024-01-12',
        helpful: 8
    },
    {
        productId: 2,
        userId: 1,
        rating: 5,
        comment: "Smartphone exceptionnel, performances incroyables !",
        date: '2024-01-14',
        helpful: 23
    }
];

// Promo codes
const promoCodes = [
    { code: 'WELCOME10', discount: 10, type: 'percentage', minAmount: 50 },
    { code: 'SUMMER20', discount: 20, type: 'percentage', minAmount: 100 },
    { code: 'FREESHIP', discount: 5, type: 'fixed', minAmount: 0 },
    { code: 'NEWUSER', discount: 15, type: 'percentage', minAmount: 30 }
];

// Utility functions for data management
const dataManager = {
    // Get all products
    getAllProducts: () => products,
    
    // Get product by ID
    getProductById: (id) => products.find(p => p.id === parseInt(id)),
    
    // Get products by category
    getProductsByCategory: (category) => products.filter(p => p.category === category),
    
    // Get featured products
    getFeaturedProducts: () => products.filter(p => p.featured),
    
    // Search products
    searchProducts: (query) => {
        const searchTerm = query.toLowerCase();
        return products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
    },
    
    // Filter products
    filterProducts: (filters) => {
        let filtered = [...products];
        
        if (filters.category) {
            filtered = filtered.filter(p => p.category === filters.category);
        }
        
        if (filters.minPrice) {
            filtered = filtered.filter(p => p.price >= filters.minPrice);
        }
        
        if (filters.maxPrice) {
            filtered = filtered.filter(p => p.price <= filters.maxPrice);
        }
        
        if (filters.rating) {
            filtered = filtered.filter(p => p.rating >= filters.rating);
        }
        
        if (filters.inStock) {
            filtered = filtered.filter(p => p.stock > 0);
        }
        
        return filtered;
    },
    
    // Sort products
    sortProducts: (products, sortBy) => {
        const sorted = [...products];
        
        switch (sortBy) {
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            case 'price-asc':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return sorted.sort((a, b) => b.price - a.price);
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'newest':
                return sorted.sort((a, b) => b.id - a.id);
            default:
                return sorted;
        }
    },
    
    // Get categories
    getCategories: () => categories,
    
    // Get category by ID
    getCategoryById: (id) => categories.find(c => c.id === id),
    
    // Get all orders
    getAllOrders: () => orders,
    
    // Get order by ID
    getOrderById: (id) => orders.find(o => o.id === id),
    
    // Get orders by customer
    getOrdersByCustomer: (customerEmail) => orders.filter(o => o.email === customerEmail),
    
    // Add new order
    addOrder: (orderData) => {
        const newOrder = {
            id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
            ...orderData,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        orders.push(newOrder);
        return newOrder;
    },
    
    // Update order status
    updateOrderStatus: (orderId, status) => {
        const order = orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            return true;
        }
        return false;
    },
    
    // Get all users
    getAllUsers: () => users,
    
    // Get user by email
    getUserByEmail: (email) => users.find(u => u.email === email),
    
    // Get user by ID
    getUserById: (id) => users.find(u => u.id === parseInt(id)),
    
    // Add new user
    addUser: (userData) => {
        const newUser = {
            id: users.length + 1,
            ...userData,
            registeredAt: new Date().toISOString().split('T')[0],
            orders: []
        };
        users.push(newUser);
        return newUser;
    },
    
    // Get reviews for product
    getReviewsByProduct: (productId) => reviews.filter(r => r.productId === productId),
    
    // Add review
    addReview: (reviewData) => {
        const newReview = {
            id: reviews.length + 1,
            ...reviewData,
            date: new Date().toISOString().split('T')[0],
            helpful: 0
        };
        reviews.push(newReview);
        return newReview;
    },
    
    // Validate promo code
    validatePromoCode: (code, cartTotal) => {
        const promo = promoCodes.find(p => p.code === code.toUpperCase());
        if (!promo) return null;
        
        if (cartTotal < promo.minAmount) return null;
        
        return promo;
    },
    
    // Get product statistics
    getProductStats: () => {
        const totalProducts = products.length;
        const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
        const lowStock = products.filter(p => p.stock < 10).length;
        const outOfStock = products.filter(p => p.stock === 0).length;
        
        return {
            totalProducts,
            totalStock,
            lowStock,
            outOfStock
        };
    },
    
    // Get order statistics
    getOrderStats: () => {
        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
        const pendingOrders = orders.filter(o => o.status === 'pending').length;
        const processingOrders = orders.filter(o => o.status === 'processing').length;
        const shippedOrders = orders.filter(o => o.status === 'shipped').length;
        const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
        
        return {
            totalOrders,
            totalRevenue,
            pendingOrders,
            processingOrders,
            shippedOrders,
            deliveredOrders
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dataManager, products, categories, orders, users, reviews, promoCodes };
}
