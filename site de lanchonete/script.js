// Menu Items Data
const menuItems = [
    {
        id: 1,
        name: 'X-Burger Clássico',
        description: 'Hambúrguer artesanal, queijo, alface, tomate e molho especial',
        price: 25.90,
        image: 'https://i.pinimg.com/736x/87/28/01/87280182469221cbeb7c825e82d870bb.jpg'
    },
    {
        id: 2,
        name: 'X-Bacon',
        description: 'Hambúrguer, bacon crocante, queijo cheddar e cebola caramelizada',
        price: 29.90,
        image: 'https://i.pinimg.com/1200x/65/19/ab/6519ab079930e427d9e0970d2c1faa7d.jpg'
    },
    {
        id: 3,
        name: 'X-Salada Premium',
        description: 'Hambúrguer, queijo, alface, tomate, cebola roxa e maionese verde',
        price: 27.90,
        image: 'https://i.pinimg.com/736x/96/3a/a0/963aa0aa6dac52f7fb06d1c316780ab6.jpg'
    },
    {
        id: 4,
        name: 'X-Tudo',
        description: 'Hambúrguer duplo, bacon, ovo, queijo, presunto, alface e tomate',
        price: 35.90,
        image: 'https://i.pinimg.com/1200x/46/e0/84/46e084709e224e9bad70456bcc8902f3.jpg'
    },
    {
        id: 5,
        name: 'X-Frango',
        description: 'Filé de frango grelhado, queijo, alface, tomate e maionese',
        price: 24.90,
        image: 'https://i.pinimg.com/736x/3b/6d/0b/3b6d0ba93537af46049652555761fcd4.jpg'
    },
    {
        id: 6,
        name: 'X-Vegano',
        description: 'Hambúrguer de grão-de-bico, alface, tomate, cebola e molho tahine',
        price: 26.90,
        image: 'https://i.pinimg.com/736x/a6/79/45/a67945110be93df76f1da11c25b0cdb2.jpg'
    }
];

// Cart State
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    setupEventListeners();
    loadCartFromStorage();
});

// Render Menu Items
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">R$ ${item.price.toFixed(2)}</span>
                </div>
                <p class="menu-item-description">${item.description}</p>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
    saveCartToStorage();
    showNotification('Item adicionado ao carrinho!');
}

// Update Cart
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render Cart Items
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Seu carrinho está vazio</div>';
        document.getElementById('cartTotal').textContent = 'R$ 0,00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">R$ ${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        </div>
    `).join('');

    updateCartTotal();
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `R$ ${total.toFixed(2)}`;
}

// Increase Quantity
function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity++;
        renderCartItems();
        updateCart();
        saveCartToStorage();
    }
}

// Decrease Quantity
function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        renderCartItems();
        updateCart();
        saveCartToStorage();
    }
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    renderCartItems();
    updateCart();
    saveCartToStorage();
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart Modal
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    
    // Checkout Modal
    document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
    document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
    document.getElementById('cancelCheckout').addEventListener('click', closeCheckout);
    document.getElementById('confirmOrder').addEventListener('click', confirmOrder);
    
    // Success Modal
    document.getElementById('closeSuccess').addEventListener('click', closeSuccess);
    
    // Close modals on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Open Cart
function openCart() {
    renderCartItems();
    document.getElementById('cartModal').classList.add('active');
}

// Close Cart
function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

// Open Checkout
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Seu carrinho está vazio!');
        return;
    }
    closeCart();
    document.getElementById('checkoutModal').classList.add('active');
}

// Close Checkout
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('checkoutForm').reset();
}

// Confirm Order
function confirmOrder() {
    const form = document.getElementById('checkoutForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const orderNumber = Math.floor(Math.random() * 10000) + 1000;
    document.getElementById('orderNumber').textContent = `#${orderNumber}`;
    
    closeCheckout();
    document.getElementById('successModal').classList.add('active');
    
    // Clear cart
    cart = [];
    updateCart();
    saveCartToStorage();
}

// Close Success
function closeSuccess() {
    document.getElementById('successModal').classList.remove('active');
}

// Show Notification
function showNotification(message) {
    // Simple notification (you can enhance this with a toast library)
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--accent-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('burgerCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('burgerCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);