var products = [
    { id: 1, name: 'Nike Air Max', price: 129.99, category: 'Deportivos', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', rating: 4.5 },
    { id: 2, name: 'Adidas Ultraboost', price: 149.99, category: 'Deportivos', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop', rating: 4.8 },
    { id: 3, name: 'Converse Classic', price: 65.99, category: 'Casual', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=400&fit=crop', rating: 4.3 },
    { id: 4, name: 'Puma Running', price: 89.99, category: 'Deportivos', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop', rating: 4.6 },
    { id: 5, name: 'Vans Old Skool', price: 75.99, category: 'Casual', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop', rating: 4.4 },
    { id: 6, name: 'New Balance 574', price: 95.99, category: 'Casual', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop', rating: 4.7 },
    { id: 7, name: 'Reebok Classic', price: 79.99, category: 'Deportivos', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop', rating: 4.2 },
    { id: 8, name: 'Jordan Retro', price: 199.99, category: 'Premium', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop', rating: 4.9 }
];

var cart = [];
var favorites = [];
var selectedCategory = 'Todos';
var searchTerm = '';

var productsGrid = document.getElementById('productsGrid');
var cartBtn = document.getElementById('cartBtn');
var cartSidebar = document.getElementById('cartSidebar');
var cartOverlay = document.getElementById('cartOverlay');
var closeCart = document.getElementById('closeCart');
var cartCount = document.getElementById('cartCount');
var cartItems = document.getElementById('cartItems');
var totalPrice = document.getElementById('totalPrice');
var searchInput = document.getElementById('searchInput');
var categoryBtns = document.querySelectorAll('.category-btn');

function renderProducts() {
    var filtered = products.filter(function(product) {
        var matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        var matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    var html = '';
    filtered.forEach(function(product) {
        var isFavorite = favorites.includes(product.id);
        html += `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 
                            7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 
                            5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>

                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-category">${product.category}</p>
                    <div class="product-rating">
                        ⭐ <span class="rating-value">${product.rating}</span>
                    </div>

                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Agregar</button>
                    </div>
                </div>
            </div>`;
    });

    productsGrid.innerHTML = html;
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    renderProducts();
}

function addToCart(id) {
    var product = products.find(p => p.id === id);
    var existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Carrito vacío</p>
            </div>`;
        cartCount.classList.add('hidden');
        totalPrice.textContent = "$0.00";
        return;
    }

    cartCount.classList.remove('hidden');
    cartCount.textContent = cart.length;

    var total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" class="cart-item-image">
            <div class="cart-item-info">
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-quantity">Cantidad: ${item.quantity}</p>
                <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">X</button>
        </div>`;
    });

    totalPrice.textContent = "$" + total.toFixed(2);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

cartBtn.onclick = function () {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
};

closeCart.onclick = function () {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
};

cartOverlay.onclick = closeCart;

categoryBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCategory = btn.dataset.category;
        renderProducts();
    });
});

searchInput.oninput = function () {
    searchTerm = searchInput.value;
    renderProducts();
};

renderProducts();
