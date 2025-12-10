// Import data from the separate data-food.js file
import { getCategories, getFoodItemsByCategory, allFoodItems } from './data-food.js';

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM elements - we need to check if they exist on the page
const categoriesContainer = document.getElementById('categoriesContainer');
const foodGrid = document.getElementById('foodGrid');
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchInput = document.getElementById('searchInput');
const pageTitle = document.getElementById('pageTitle');

// Initialize the app
function init() {
    if (categoriesContainer) loadCategories();
    if (foodGrid) loadFoodItems();
    updateCartCount();
    
    // Event listeners - only if elements exist
    if (cartIcon) cartIcon.addEventListener('click', openCart);
    if (closeCart) closeCart.addEventListener('click', closeCartModal);
    if (overlay) overlay.addEventListener('click', closeCartModal);
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);
    if (searchInput) searchInput.addEventListener('input', filterFoodItems);
    
    // Close cart with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCartModal();
    });
}

// Load categories to the top section
function loadCategories() {
    const categories = getCategories();
    const currentPage = window.location.pathname.split('/').pop();
    
    categoriesContainer.innerHTML = '';
    
    categories.forEach(category => {
        const categoryItem = document.createElement('a');
        categoryItem.className = 'category-item';
        categoryItem.href = category.page;
        
        // Set active class for current page
        if (currentPage === category.page || 
            (currentPage === 'index.html' && category.name === 'All')) {
            categoryItem.classList.add('active');
        }
        
        categoryItem.innerHTML = `
            <div class="category-image">
                <img src="${category.image}" alt="${category.name}">
            </div>
            <div class="category-name">${category.name}</div>
        `;
        
        categoriesContainer.appendChild(categoryItem);
    });
}

// Load food items based on current page
function loadFoodItems() {
    const currentPage = window.location.pathname.split('/').pop();
    let category = 'All';
    
    // Map page to category
    const pageToCategory = {
        'index.html': 'All',
        'food-delivery.html': 'All',
        'biryani.html': 'Biryani',
        'south-indian.html': 'South Indian',
        'dosa.html': 'Dosa',
        'cakes.html': 'Cakes',
        'parotta.html': 'Parotta',
        'burgers.html': 'Burgers',
        'shawarma.html': 'Shawarma',
        'pizzas.html': 'Pizzas'
    };
    
    if (pageToCategory[currentPage]) {
        category = pageToCategory[currentPage];
        if (pageTitle) pageTitle.textContent = `${category} Items`;
    }
    
    const items = getFoodItemsByCategory(category);
    renderFoodItems(items);
}

// Render food items to the grid
function renderFoodItems(items) {
    if (!foodGrid) return;
    
    foodGrid.innerHTML = '';
    
    if (items.length === 0) {
        foodGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--gray);">
                <i class="fas fa-utensils" style="font-size: 3rem; margin-bottom: 15px;"></i>
                <h3>No items found</h3>
                <p>Try searching for something else!</p>
            </div>
        `;
        return;
    }
    
    items.forEach(item => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.innerHTML = `
            ${item.price > 250 ? '<div class="offer-badge">₹50 OFF</div>' : ''}
            <div class="price-badge">₹${item.price}</div>
            <div class="card-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="card-content">
                <h3 class="food-name">${item.name}</h3>
                <div class="food-rating">
                    <span class="rating-value">${item.rating}</span>
                    <span class="rating-time">${item.time}</span>
                </div>
                <p class="food-cuisine">${item.restaurant}</p>
                <div class="food-price">
                    <span class="price">₹${item.price}</span>
                    <button class="add-to-cart-btn" data-id="${item.id}">
                        <i class="fas fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        `;
        
        // Add click event to the Add button
        const addButton = foodCard.querySelector('.add-to-cart-btn');
        addButton.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(item.id);
        });
        
        foodGrid.appendChild(foodCard);
    });
}

// Filter food items based on search input
function filterFoodItems() {
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const currentPage = window.location.pathname.split('/').pop();
    let category = 'All';
    
    // Map page to category
    const pageToCategory = {
        'index.html': 'All',
        'food-delivery.html': 'All',
        'biryani.html': 'Biryani',
        'south-indian.html': 'South Indian',
        'dosa.html': 'Dosa',
        'cakes.html': 'Cakes',
        'parotta.html': 'Parotta',
        'burgers.html': 'Burgers',
        'shawarma.html': 'Shawarma',
        'pizzas.html': 'Pizzas'
    };
    
    if (pageToCategory[currentPage]) {
        category = pageToCategory[currentPage];
    }
    
    let filteredItems = category === 'All' ? allFoodItems : getFoodItemsByCategory(category);
    
    filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) || 
        item.category.toLowerCase().includes(searchTerm) ||
        item.restaurant.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
    
    renderFoodItems(filteredItems);
}

// Add item to cart
function addToCart(itemId) {
    const item = allFoodItems.find(item => item.id === itemId);
    if (!item) return;
    
    // Check if item already in cart
    const existingItemIndex = cart.findIndex(cartItem => cartItem.id === itemId);
    
    if (existingItemIndex > -1) {
        // Update quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new item
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }
    
    // Update cart in localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    
    // Show feedback
    showCartNotification('Item added to cart!');
}

// Show cart notification
function showCartNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.cart-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--accent);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Update cart count in header
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Open cart modal
function openCart() {
    cartModal.style.display = 'block';
    overlay.style.display = 'block';
    renderCartItems();
}

// Close cart modal
function closeCartModal() {
    cartModal.style.display = 'none';
    overlay.style.display = 'none';
}

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartTotal.textContent = '₹0';
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    cartItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">₹${item.price} × ${item.quantity} = ₹${itemTotal}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrease" data-index="${index}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn increase" data-index="${index}">+</button>
            </div>
        `;
        
        cartItems.appendChild(cartItemEl);
    });
    
    // Add event listeners to quantity buttons
    document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            updateCartItemQuantity(index, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            updateCartItemQuantity(index, 1);
        });
    });
    
    cartTotal.textContent = `₹${total}`;
}

// Update cart item quantity
function updateCartItemQuantity(index, change) {
    cart[index].quantity += change;
    
    // Remove item if quantity is 0 or less
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    // Update cart in localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    renderCartItems();
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order placed successfully! Total: ₹${total}\nThank you for your order!`);
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    closeCartModal();
    renderCartItems();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);