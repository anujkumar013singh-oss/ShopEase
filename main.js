document.addEventListener('DOMContentLoaded', function() {
    // Initialize featured products on homepage
    if (document.getElementById('featured-products')) {
        window.shopEase.displayFeaturedProducts();
    }
    
    // Initialize product listing page
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        const category = getUrlParameter('category') || 'all';
        window.shopEase.displayProductsByCategory(category);
        
        // Set active category filter
        const categoryFilters = document.querySelectorAll('.category-filter');
        categoryFilters.forEach(filter => {
            if (filter.dataset.category === category) {
                filter.classList.add('active');
            }
            
            filter.addEventListener('click', function(e) {
                e.preventDefault();
                categoryFilters.forEach(f => f.classList.remove('active'));
                this.classList.add('active');
                window.shopEase.displayProductsByCategory(this.dataset.category);
            });
        });
        
        // Set up price filter
        const priceRange = document.getElementById('price-range');
        const minPriceDisplay = document.getElementById('min-price');
        const maxPriceDisplay = document.getElementById('max-price');
        
        if (priceRange && minPriceDisplay && maxPriceDisplay) {
            const prices = window.shopEase.products.map(product => product.price);
            const minPrice = Math.min(...prices);
            const maxPrice = Math.max(...prices);
            
            priceRange.setAttribute('min', minPrice);
            priceRange.setAttribute('max', maxPrice);
            priceRange.setAttribute('value', maxPrice);
            
            minPriceDisplay.textContent = `$${minPrice.toFixed(2)}`;
            maxPriceDisplay.textContent = `$${maxPrice.toFixed(2)}`;
            
            priceRange.addEventListener('input', function() {
                const value = parseInt(this.value);
                maxPriceDisplay.textContent = `$${value.toFixed(2)}`;
                window.shopEase.filterProductsByPrice(minPrice, value);
            });
        }
        
        // Set up sorting
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                window.shopEase.sortProducts(this.value);
            });
        }
    }
    
    // Initialize product details page
    if (document.getElementById('product-details-container')) {
        window.shopEase.displayProductDetails();
    }
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
    
    // Search form toggle
    const searchIcon = document.getElementById('search-icon');
    const searchForm = document.querySelector('.search-form');
    
    if (searchIcon && searchForm) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            searchForm.classList.toggle('active');
        });
    }
    
    // Initialize shopping cart
    initCart();
    
    // Add event listeners for add to cart buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
            const productId = button.dataset.id;
            addToCart(productId, 1);
        }
        
        if (e.target.classList.contains('add-to-cart-btn')) {
            e.preventDefault();
            const productId = e.target.dataset.id;
            const quantity = parseInt(document.getElementById('product-quantity').value);
            addToCart(productId, quantity);
        }
    });
    
    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    }
});

// Function to get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Shopping Cart Functions
function initCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    updateCartCount();
    
    // Initialize cart page if we're on it
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
    
    // Initialize checkout page if we're on it
    if (document.getElementById('order-summary')) {
        displayOrderSummary();
    }
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const cart = getCart();
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = count;
    }
}

function addToCart(productId, quantity) {
    const product = window.shopEase.getProductById(productId);
    if (!product) return;
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === parseInt(productId));
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart(cart);
    
    // Show confirmation message
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== parseInt(productId));
    saveCart(updatedCart);
    
    // Update cart display if on cart page
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
}

function updateCartItemQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === parseInt(productId));
    
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
    }
    
    saveCart(cart);
    
    // Update cart display if on cart page
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cart = getCart();
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any products to your cart yet.</p>
                <a href="products.html" class="btn">Continue Shopping</a>
            </div>
        `;
        cartTotalElement.textContent = '$0.00';
        return;
    }
    
    let cartHTML = '';
    let cartTotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartTotal += itemTotal;
        
        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3><a href="product-details.html?id=${item.id}">${item.name}</a></h3>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus">-</button>
                    <input type="number" value="${item.quantity}" min="1" class="quantity-input" data-id="${item.id}">
                    <button class="quantity-btn plus">+</button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
    
    // Add event listeners for quantity buttons and remove buttons
    const quantityInputs = document.querySelectorAll('.quantity-input');
    quantityInputs.forEach(input => {
        input.addEventListener('change', function() {
            updateCartItemQuantity(this.dataset.id, this.value);
        });
    });
    
    const minusButtons = document.querySelectorAll('.quantity-btn.minus');
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.nextElementSibling;
            const currentValue = parseInt(input.value);
            if (currentValue > 1) {
                input.value = currentValue - 1;
                updateCartItemQuantity(input.dataset.id, input.value);
            }
        });
    });
    
    const plusButtons = document.querySelectorAll('.quantity-btn.plus');
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            input.value = parseInt(input.value) + 1;
            updateCartItemQuantity(input.dataset.id, input.value);
        });
    });
    
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            removeFromCart(this.dataset.id);
        });
    });
}

function displayOrderSummary() {
    const orderSummaryContainer = document.getElementById('order-summary');
    const orderTotalElement = document.getElementById('order-total');
    const cart = getCart();
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let summaryHTML = '';
    let orderTotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        orderTotal += itemTotal;
        
        summaryHTML += `
            <div class="order-item">
                <div class="order-item-details">
                    <h4>${item.name} x ${item.quantity}</h4>
                </div>
                <div class="order-item-price">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    // Add shipping cost (fixed at $10 for this example)
    const shippingCost = 10;
    orderTotal += shippingCost;
    
    summaryHTML += `
        <div class="order-item">
            <div class="order-item-details">
                <h4>Shipping</h4>
            </div>
            <div class="order-item-price">$${shippingCost.toFixed(2)}</div>
        </div>
    `;
    
    orderSummaryContainer.innerHTML = summaryHTML;
    orderTotalElement.textContent = `$${orderTotal.toFixed(2)}`;
    
    // Set up checkout form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processOrder();
        });
    }
}

function processOrder() {
    // In a real application, this would send the order to a server
    // For this example, we'll just show a success message and clear the cart
    
    // Validate form fields
    const requiredFields = document.querySelectorAll('#checkout-form [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Clear cart and redirect to order confirmation
    localStorage.setItem('cart', JSON.stringify([]));
    window.location.href = 'order-confirmation.html';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hide and remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}