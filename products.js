// Product data
const products = [
    {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        category: 'electronics',
        price: 59.99,
        oldPrice: 79.99,
        image: 'https://images.pexels.com/photos/10104407/pexels-photo-10104407.jpeg',
        description: 'High-quality wireless headphones with noise cancellation and long battery life.',
        featured: true,
        rating: 4.5,
        stock: 15
    },
    {
        id: 2,
        name: 'Smartphone X Pro',
        category: 'electronics',
        price: 899.99,
        oldPrice: 999.99,
        image: 'https://images.pexels.com/photos/20765271/pexels-photo-20765271.jpeg',
        description: 'Latest smartphone with high-resolution camera and powerful processor.',
        featured: true,
        rating: 4.8,
        stock: 10
    },
    {
        id: 3,
        name: 'Men\'s Casual T-Shirt',
        category: 'fashion',
        price: 24.99,
        oldPrice: 29.99,
        image: 'https://images.pexels.com/photos/18394309/pexels-photo-18394309.jpeg',
        description: 'Comfortable cotton t-shirt for everyday wear.',
        featured: true,
        rating: 4.2,
        stock: 50
    },
    {
        id: 4,
        name: 'Women\'s Running Shoes',
        category: 'fashion',
        price: 89.99,
        oldPrice: 119.99,
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
        description: 'Lightweight and comfortable running shoes with excellent support.',
        featured: true,
        rating: 4.7,
        stock: 25
    },
    {
        id: 5,
        name: 'Smart Watch Series 5',
        category: 'electronics',
        price: 199.99,
        oldPrice: 249.99,
        image: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg',
        description: 'Track your fitness, receive notifications, and more with this advanced smartwatch.',
        featured: true,
        rating: 4.6,
        stock: 20
    },
    {
        id: 6,
        name: 'Coffee Maker Deluxe',
        category: 'home',
        price: 129.99,
        oldPrice: 159.99,
        image: 'https://images.pexels.com/photos/30222434/pexels-photo-30222434.jpeg',
        description: 'Programmable coffee maker with built-in grinder for the perfect cup every time.',
        featured: true,
        rating: 4.4,
        stock: 12
    },
    {
        id: 7,
        name: 'Moisturizing Face Cream',
        category: 'beauty',
        price: 34.99,
        oldPrice: 44.99,
        image: 'https://images.pexels.com/photos/6543550/pexels-photo-6543550.jpeg',
        description: 'Hydrating face cream with natural ingredients for all skin types.',
        featured: true,
        rating: 4.3,
        stock: 30
    },
    {
        id: 8,
        name: 'Stainless Steel Cookware Set',
        category: 'home',
        price: 199.99,
        oldPrice: 249.99,
        image: 'https://images.pexels.com/photos/27988910/pexels-photo-27988910.jpeg',
        description: 'Complete set of high-quality stainless steel pots and pans.',
        featured: true,
        rating: 4.5,
        stock: 8
    },
    {
        id: 9,
        name: 'Wireless Charging Pad',
        category: 'electronics',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/7952558/pexels-photo-7952558.jpeg',
        description: 'Fast wireless charging for compatible smartphones and devices.',
        featured: false,
        rating: 4.2,
        stock: 22
    },
    {
        id: 10,
        name: 'Anti-Aging Serum',
        category: 'beauty',
        price: 49.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/33756895/pexels-photo-33756895.jpeg',
        description: 'Powerful anti-aging serum that reduces fine lines and wrinkles.',
        featured: false,
        rating: 4.7,
        stock: 15
    },
    {
        id: 11,
        name: 'Bluetooth Portable Speaker',
        category: 'electronics',
        price: 79.99,
        oldPrice: 99.99,
        image: 'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg',
        description: 'Waterproof portable speaker with amazing sound quality.',
        featured: false,
        rating: 4.4,
        stock: 18
    },
    {
        id: 12,
        name: 'Women\'s Designer Handbag',
        category: 'fashion',
        price: 129.99,
        oldPrice: 159.99,
        image: 'https://images.pexels.com/photos/33708893/pexels-photo-33708893.jpeg',
        description: 'Elegant and spacious designer handbag for any occasion.',
        featured: false,
        rating: 4.6,
        stock: 10
    },
    {
        id: 13,
        name: 'Ultra HD 4K Smart TV',
        category: 'electronics',
        price: 799.99,
        oldPrice: 899.99,
        image: 'https://images.pexels.com/photos/28549934/pexels-photo-28549934.jpeg',
        description: '55-inch 4K Ultra HD Smart TV with voice control and streaming apps built-in.',
        featured: false,
        rating: 4.7,
        stock: 7
    },
    {
        id: 14,
        name: 'Ergonomic Office Chair',
        category: 'home',
        price: 249.99,
        oldPrice: 299.99,
        image: 'https://images.pexels.com/photos/2528116/pexels-photo-2528116.jpeg',
        description: 'Comfortable ergonomic office chair with lumbar support and adjustable features.',
        featured: false,
        rating: 4.5,
        stock: 12
    },
    {
        id: 15,
        name: 'Men\'s Leather Wallet',
        category: 'fashion',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/915915/pexels-photo-915915.jpeg',
        description: 'Genuine leather wallet with multiple card slots and RFID protection.',
        featured: false,
        rating: 4.3,
        stock: 25
    },
    {
        id: 16,
        name: 'Vitamin C Brightening Serum',
        category: 'beauty',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg',
        description: 'Brightening serum with Vitamin C to even skin tone and boost radiance.',
        featured: false,
        rating: 4.4,
        stock: 20
    },
    {
        id: 17,
        name: 'Robot Vacuum Cleaner',
        category: 'home',
        price: 299.99,
        oldPrice: 349.99,
        image: 'https://images.pexels.com/photos/4112723/pexels-photo-4112723.jpeg',
        description: 'Smart robot vacuum with mapping technology and app control.',
        featured: false,
        rating: 4.6,
        stock: 8
    },
    {
        id: 18,
        name: 'Wireless Gaming Mouse',
        category: 'electronics',
        price: 69.99,
        oldPrice: 89.99,
        image: 'https://images.pexels.com/photos/6932751/pexels-photo-6932751.jpeg',
        description: 'High-precision wireless gaming mouse with customizable buttons and RGB lighting.',
        featured: false,
        rating: 4.5,
        stock: 15
    },
    {
        id: 19,
        name: 'Women\'s Yoga Pants',
        category: 'fashion',
        price: 49.99,
        oldPrice: 59.99,
        image: 'https://images.pexels.com/photos/3259592/pexels-photo-3259592.jpeg',
        description: 'Stretchy, comfortable yoga pants with high waist and pocket design.',
        featured: false,
        rating: 4.7,
        stock: 30
    },
    {
        id: 20,
        name: 'Scented Soy Candle Set',
        category: 'home',
        price: 34.99,
        oldPrice: 44.99,
        image: 'https://images.pexels.com/photos/4790549/pexels-photo-4790549.jpeg',
        description: 'Set of 3 natural soy candles with relaxing essential oil scents.',
        featured: false,
        rating: 4.2,
        stock: 22
    },
    {
        id: 21,
        name: 'Noise-Cancelling Earbuds',
        category: 'electronics',
        price: 129.99,
        oldPrice: 149.99,
        image: 'https://images.pexels.com/photos/14694339/pexels-photo-14694339.jpeg',
        description: 'True wireless earbuds with active noise cancellation and water resistance.',
        featured: false,
        rating: 4.6,
        stock: 14
    },
    {
        id: 22,
        name: 'Hyaluronic Acid Moisturizer',
        category: 'beauty',
        price: 24.99,
        oldPrice: 32.99,
        image: 'https://images.pexels.com/photos/14920155/pexels-photo-14920155.jpeg',
        description: 'Deeply hydrating moisturizer with hyaluronic acid for plump, hydrated skin.',
        featured: false,
        rating: 4.5,
        stock: 18
    },
    {
        id: 23,
        name: 'Men\'s Slim Fit Jeans',
        category: 'fashion',
        price: 59.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/603022/pexels-photo-603022.jpeg',
        description: 'Classic slim fit jeans with stretch for comfort and style.',
        featured: false,
        rating: 4.3,
        stock: 25
    },
    {
        id: 24,
        name: 'Digital Air Fryer',
        category: 'home',
        price: 89.99,
        oldPrice: 119.99,
        image: 'https://images.pexels.com/photos/29461935/pexels-photo-29461935.jpeg',
        description: 'Digital air fryer with multiple cooking functions and large capacity.',
        featured: false,
        rating: 4.7,
        stock: 10
    },
    {
        id: 25,
        name: 'Fitness Tracker Band',
        category: 'electronics',
        price: 49.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/7671475/pexels-photo-7671475.jpeg',
        description: 'Waterproof fitness tracker with heart rate monitor and sleep tracking.',
        featured: false,
        rating: 4.4,
        stock: 20
    },
    {
        id: 26,
        name: 'Bamboo Bed Sheets Set',
        category: 'home',
        price: 79.99,
        oldPrice: 99.99,
        image: 'https://images.pexels.com/photos/6249905/pexels-photo-6249905.jpeg',
        description: 'Soft and cooling bamboo bed sheets, Queen size with deep pockets.',
        featured: false,
        rating: 4.6,
        stock: 15
    },
    {
        id: 27,
        name: 'Retinol Night Cream',
        category: 'beauty',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/31856771/pexels-photo-31856771.jpeg',
        description: 'Anti-aging night cream with retinol to reduce wrinkles while you sleep.',
        featured: false,
        rating: 4.5,
        stock: 12
    },
    {
        id: 28,
        name: 'Women\'s Leather Boots',
        category: 'fashion',
        price: 119.99,
        oldPrice: 149.99,
        image: 'https://images.pexels.com/photos/10634232/pexels-photo-10634232.jpeg',
        description: 'Stylish ankle boots made with genuine leather and comfortable heel.',
        featured: false,
        rating: 4.7,
        stock: 8
    },
    {
        id: 29,
        name: 'Portable Bluetooth Keyboard',
        category: 'electronics',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/19089182/pexels-photo-19089182.jpeg',
        description: 'Slim, portable Bluetooth keyboard compatible with tablets and smartphones.',
        featured: false,
        rating: 4.3,
        stock: 22
    },
    {
        id: 30,
        name: 'Ceramic Plant Pot Set',
        category: 'home',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/776656/pexels-photo-776656.jpeg',
        description: 'Set of 3 decorative ceramic plant pots in different sizes.',
        featured: false,
        rating: 4.2,
        stock: 18
    },
    {
        id: 31,
        name: 'Men\'s Dress Shirt',
        category: 'fashion',
        price: 49.99,
        oldPrice: 59.99,
        image: 'https://images.pexels.com/photos/2635315/pexels-photo-2635315.jpeg',
        description: 'Classic fit dress shirt with wrinkle-resistant fabric.',
        featured: false,
        rating: 4.4,
        stock: 25
    },
    {
        id: 32,
        name: 'Clay Face Mask',
        category: 'beauty',
        price: 19.99,
        oldPrice: 24.99,
        image: 'https://images.pexels.com/photos/6543581/pexels-photo-6543581.jpeg',
        description: 'Purifying clay mask that draws out impurities and tightens pores.',
        featured: false,
        rating: 4.3,
        stock: 30
    },
    {
        id: 33,
        name: 'Security Camera',
        category: 'electronics',
        price: 79.99,
        oldPrice: 99.99,
        image: 'https://images.pexels.com/photos/96612/pexels-photo-96612.jpeg',
        description: 'HD security camera with motion detection and night vision.',
        featured: false,
        rating: 4.5,
        stock: 12
    },
    {
        id: 34,
        name: 'Luxury Throw Blanket',
        category: 'home',
        price: 59.99,
        oldPrice: 79.99,
        image: 'https://images.pexels.com/photos/27399646/pexels-photo-27399646.jpeg',
        description: 'Soft, plush throw blanket perfect for cozy evenings on the couch.',
        featured: false,
        rating: 4.6,
        stock: 20
    },
    {
        id: 35,
        name: 'Women\'s Sunglasses',
        category: 'fashion',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/33773033/pexels-photo-33773033.jpeg',
        description: 'Stylish UV-protected sunglasses with polarized lenses.',
        featured: false,
        rating: 4.2,
        stock: 15
    },
    {
        id: 36,
        name: 'Portable External SSD',
        category: 'electronics',
        price: 119.99,
        oldPrice: 149.99,
        image: 'https://images.pexels.com/photos/4633278/pexels-photo-4633278.jpeg',
        description: '1TB portable external SSD with high-speed data transfer.',
        featured: false,
        rating: 4.8,
        stock: 10
    },
    {
        id: 37,
        name: 'Exfoliating Body Scrub',
        category: 'beauty',
        price: 22.99,
        oldPrice: 27.99,
        image: 'https://images.pexels.com/photos/9475412/pexels-photo-9475412.jpeg',
        description: 'Natural exfoliating body scrub that leaves skin smooth and refreshed.',
        featured: false,
        rating: 4.4,
        stock: 22
    },
    {
        id: 38,
        name: 'Men\'s Running Shorts',
        category: 'fashion',
        price: 34.99,
        oldPrice: 44.99,
        image: 'https://images.pexels.com/photos/4348622/pexels-photo-4348622.jpeg',
        description: 'Lightweight, quick-dry running shorts with built-in liner.',
        featured: false,
        rating: 4.5,
        stock: 28
    },
    {
        id: 39,
        name: 'Smart LED Light Bulbs',
        category: 'home',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/11105159/pexels-photo-11105159.jpeg',
        description: 'Set of 4 smart LED bulbs that can be controlled via app or voice.',
        featured: false,
        rating: 4.6,
        stock: 15
    },
    {
        id: 40,
        name: 'Wireless Gaming Headset',
        category: 'electronics',
        price: 99.99,
        oldPrice: 129.99,
        image: 'https://images.pexels.com/photos/7869238/pexels-photo-7869238.jpeg',
        description: 'Immersive gaming headset with surround sound and noise-cancelling microphone.',
        featured: false,
        rating: 4.7,
        stock: 12
    },
    {
        id: 41,
        name: 'Decorative Wall Mirror',
        category: 'home',
        price: 69.99,
        oldPrice: 89.99,
        image: 'https://images.pexels.com/photos/5793642/pexels-photo-5793642.jpeg',
        description: 'Round decorative wall mirror with elegant gold frame.',
        featured: false,
        rating: 4.3,
        stock: 8
    },
    {
        id: 42,
        name: 'Lip Balm Collection',
        category: 'beauty',
        price: 15.99,
        oldPrice: 19.99,
        image: 'https://images.pexels.com/photos/15191189/pexels-photo-15191189.jpeg',
        description: 'Set of 5 hydrating lip balms in different flavors.',
        featured: false,
        rating: 4.2,
        stock: 35
    },
    {
        id: 43,
        name: 'Women\'s Crossbody Bag',
        category: 'fashion',
        price: 49.99,
        oldPrice: 59.99,
        image: 'https://images.pexels.com/photos/16690455/pexels-photo-16690455.jpeg',
        description: 'Compact crossbody bag with adjustable strap and multiple compartments.',
        featured: false,
        rating: 4.5,
        stock: 18
    },
    {
        id: 44,
        name: 'Smart Doorbell Camera',
        category: 'electronics',
        price: 149.99,
        oldPrice: 179.99,
        image: 'https://images.pexels.com/photos/13007854/pexels-photo-13007854.jpeg',
        description: 'HD video doorbell with two-way audio and motion detection alerts.',
        featured: false,
        rating: 4.6,
        stock: 10
    },
    {
        id: 45,
        name: 'Non-Stick Baking Set',
        category: 'home',
        price: 49.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/15245003/pexels-photo-15245003.jpeg',
        description: 'Complete non-stick baking set including pans, sheets, and molds.',
        featured: false,
        rating: 4.4,
        stock: 15
    },
    {
        id: 46,
        name: 'Men\'s Leather Belt',
        category: 'fashion',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/27790607/pexels-photo-27790607.jpeg',
        description: 'Genuine leather belt with classic buckle design.',
        featured: false,
        rating: 4.3,
        stock: 25
    },
    {
        id: 47,
        name: 'Hair Styling Kit',
        category: 'beauty',
        price: 89.99,
        oldPrice: 109.99,
        image: 'https://images.pexels.com/photos/20357444/pexels-photo-20357444.jpeg',
        description: 'Professional hair styling kit with dryer, straightener, and curling wand.',
        featured: false,
        rating: 4.7,
        stock: 8
    },
    {
        id: 48,
        name: 'Wireless Earphones',
        category: 'electronics',
        price: 49.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/9130507/pexels-photo-9130507.jpeg',
        description: 'Bluetooth earphones with long battery life and comfortable fit.',
        featured: false,
        rating: 4.4,
        stock: 20
    },
    {
        id: 49,
        name: 'Luxury Scented Candle',
        category: 'home',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/1123256/pexels-photo-1123256.jpeg',
        description: 'Long-lasting luxury scented candle in elegant glass container.',
        featured: false,
        rating: 4.5,
        stock: 18
    },
    {
        id: 50,
        name: 'Women\'s Silk Scarf',
        category: 'fashion',
        price: 29.99,
        oldPrice: 39.99,
        image: 'https://images.pexels.com/photos/6924155/pexels-photo-6924155.jpeg',
        description: 'Elegant silk scarf with beautiful printed pattern.',
        featured: false,
        rating: 4.3,
        stock: 22
    },
    {
        id: 51,
        name: 'Portable Power Bank',
        category: 'electronics',
        price: 39.99,
        oldPrice: 49.99,
        image: 'https://images.pexels.com/photos/518530/pexels-photo-518530.jpeg',
        description: '20000mAh power bank with fast charging and multiple ports.',
        featured: false,
        rating: 4.6,
        stock: 25
    },
    {
        id: 52,
        name: 'Organic Shampoo & Conditioner',
        category: 'beauty',
        price: 24.99,
        oldPrice: 29.99,
        image: 'https://images.pexels.com/photos/8467970/pexels-photo-8467970.jpeg',
        description: 'Natural, organic shampoo and conditioner set for all hair types.',
        featured: false,
        rating: 4.4,
        stock: 20
    },
    {
        id: 53,
        name: 'Men\'s Wool Sweater',
        category: 'fashion',
        price: 69.99,
        oldPrice: 89.99,
        image: 'https://images.pexels.com/photos/33720561/pexels-photo-33720561.jpeg',
        description: 'Warm wool blend sweater with classic crew neck design.',
        featured: false,
        rating: 4.5,
        stock: 15
    },
    {
        id: 54,
        name: 'Smart Home Hub',
        category: 'electronics',
        price: 129.99,
        oldPrice: 149.99,
        image: 'https://images.pexels.com/photos/33104382/pexels-photo-33104382.jpeg',
        description: 'Central smart home hub to control all your connected devices.',
        featured: false,
        rating: 4.7,
        stock: 10
    },
    {
        id: 55,
        name: 'Luxury Bath Towel Set',
        category: 'home',
        price: 59.99,
        oldPrice: 79.99,
        image: 'https://images.pexels.com/photos/3872899/pexels-photo-3872899.jpeg',
        description: 'Set of 6 plush cotton bath towels in assorted colors.',
        featured: false,
        rating: 4.6,
        stock: 12
    },
    {
        id: 56,
        name: 'Facial Cleansing Brush',
        category: 'beauty',
        price: 49.99,
        oldPrice: 69.99,
        image: 'https://images.pexels.com/photos/8740309/pexels-photo-8740309.jpeg',
        description: 'Electric facial cleansing brush with multiple speed settings.',
        featured: false,
        rating: 4.5,
        stock: 18
    },
    {
        id: 57,
        name: 'Women\'s Winter Coat',
        category: 'fashion',
        price: 149.99,
        oldPrice: 199.99,
        image: 'https://images.pexels.com/photos/837129/pexels-photo-837129.jpeg',
        description: 'Warm winter coat with faux fur hood and water-resistant exterior.',
        featured: false,
        rating: 4.8,
        stock: 8
    },
    {
        id: 58,
        name: 'Digital Drawing Tablet',
        category: 'electronics',
        price: 199.99,
        oldPrice: 249.99,
        image: 'https://images.pexels.com/photos/4348342/pexels-photo-4348342.jpeg',
        description: 'Professional drawing tablet with pressure sensitivity and wireless capability.',
        featured: false,
        rating: 4.7,
        stock: 7
    },
    {
        id: 59,
        name: 'Adjustable Desk Lamp',
        category: 'home',
        price: 44.99,
        oldPrice: 59.99,
        image: 'https://images.pexels.com/photos/8327749/pexels-photo-8327749.jpeg',
        description: 'LED desk lamp with adjustable brightness and color temperature.',
        featured: false,
        rating: 4.4,
        stock: 20
    },
    {
        id: 60,
        name: 'Men\'s Watch',
        category: 'fashion',
        price: 199.99,
        oldPrice: 249.99,
        image: 'https://images.pexels.com/photos/33789944/pexels-photo-33789944.jpeg',
        description: 'Classic stainless steel watch with analog display and leather strap.',
        featured: false,
        rating: 4.6,
        stock: 10
    }
];

// Function to create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-icons">
                    <a href="#" class="quick-view" data-id="${product.id}"><i class="fas fa-eye"></i></a>
                    <a href="#" class="add-to-wishlist" data-id="${product.id}"><i class="fas fa-heart"></i></a>
                </div>
            </div>
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title"><a href="product-details.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-price">
                    <div>
                        <span class="price">$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <a href="#" class="add-to-cart" data-id="${product.id}"><i class="fas fa-shopping-cart"></i></a>
                </div>
            </div>
        </div>
    `;
}

// Function to display featured products on homepage
function displayFeaturedProducts() {
    const featuredProductsContainer = document.getElementById('featured-products');
    if (!featuredProductsContainer) return;
    
    const featuredProducts = products.filter(product => product.featured);
    
    featuredProductsContainer.innerHTML = featuredProducts
        .map(product => createProductCard(product))
        .join('');
}

// Function to display products by category
function displayProductsByCategory(category) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    let filteredProducts;
    
    if (category && category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    } else {
        filteredProducts = products;
    }
    
    productsContainer.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join('');
    
    // Update product count
    const productCount = document.getElementById('product-count');
    if (productCount) {
        productCount.textContent = `${filteredProducts.length} Products Found`;
    }
}

// Function to get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Function to display product details
function displayProductDetails() {
    const productDetailsContainer = document.getElementById('product-details-container');
    if (!productDetailsContainer) return;
    
    const productId = getUrlParameter('id');
    if (!productId) {
        productDetailsContainer.innerHTML = '<p>Product not found</p>';
        return;
    }
    
    const product = getProductById(productId);
    if (!product) {
        productDetailsContainer.innerHTML = '<p>Product not found</p>';
        return;
    }
    
    productDetailsContainer.innerHTML = `
        <div class="product-details-grid">
            <div class="product-details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-details-info">
                <h1>${product.name}</h1>
                <div class="product-details-meta">
                    <div class="product-details-rating">
                        ${generateStarRating(product.rating)}
                        <span>(${product.rating})</span>
                    </div>
                    <span class="product-details-category">Category: ${product.category}</span>
                    <span class="product-details-stock">${product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}</span>
                </div>
                <div class="product-details-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <p class="product-details-description">${product.description}</p>
                <div class="product-details-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn minus">-</button>
                        <input type="number" value="1" min="1" max="${product.stock}" id="product-quantity">
                        <button class="quantity-btn plus">+</button>
                    </div>
                    <button class="btn add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                    <button class="btn-icon add-to-wishlist-btn" data-id="${product.id}"><i class="fas fa-heart"></i></button>
                </div>
            </div>
        </div>
    `;
    
    // Set up quantity selector
    setupQuantitySelector();
}

// Function to generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let starsHtml = '';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    
    // Add half star if needed
    if (halfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Add empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    
    return starsHtml;
}

// Function to set up quantity selector
function setupQuantitySelector() {
    const quantityInput = document.getElementById('product-quantity');
    if (!quantityInput) return;
    
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    
    minusBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        const currentValue = parseInt(quantityInput.value);
        const max = parseInt(quantityInput.getAttribute('max'));
        if (currentValue < max) {
            quantityInput.value = currentValue + 1;
        }
    });
}

// Function to filter products by price range
function filterProductsByPrice(minPrice, maxPrice) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    const category = document.querySelector('.category-filter.active')?.dataset.category || 'all';
    
    let filteredProducts;
    
    if (category && category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    } else {
        filteredProducts = [...products];
    }
    
    filteredProducts = filteredProducts.filter(product => {
        return product.price >= minPrice && product.price <= maxPrice;
    });
    
    productsContainer.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join('');
    
    // Update product count
    const productCount = document.getElementById('product-count');
    if (productCount) {
        productCount.textContent = `${filteredProducts.length} Products Found`;
    }
}

// Function to sort products
function sortProducts(sortBy) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    const category = document.querySelector('.category-filter.active')?.dataset.category || 'all';
    
    let filteredProducts;
    
    if (category && category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    } else {
        filteredProducts = [...products];
    }
    
    switch (sortBy) {
        case 'price-low-high':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high-low':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-a-z':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-z-a':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        default:
            // Default sorting (featured)
            break;
    }
    
    productsContainer.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join('');
}

// Export functions for use in other scripts
window.shopEase = {
    products,
    displayFeaturedProducts,
    displayProductsByCategory,
    displayProductDetails,
    getProductById,
    filterProductsByPrice,
    sortProducts
};