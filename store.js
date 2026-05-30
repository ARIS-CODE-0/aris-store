const PRODUCTS = [
    {
        id: 1,
        name: "Aura White Edition",
        price: 249,
        description: "The purest typing experience. Gateron White switches, PBT keycaps, and a minimalist aluminum frame.",
        image: "assets/prod1.jpg",
        category: "Minimalist"
    },
    {
        id: 2,
        name: "Aura Midnight",
        price: 279,
        description: "Deep space aesthetics. Linear black switches with a weighted brass plate for stability.",
        image: "assets/prod2.jpg",
        category: "Professional"
    },
    {
        id: 3,
        name: "Aura Neon Pulse",
        price: 299,
        description: "For the creators. RGB integrated per-key lighting with clicky blue switches for tactile feedback.",
        image: "assets/prod3.jpg",
        category: "Gaming"
    },
    {
        id: 4,
        name: "Aura Stealth",
        price: 329,
        description: "The ultimate silent weapon. Lubricated silent switches and sound-dampening foam.",
        image: "assets/prod4.jpg",
        category: "Office"
    }
];

function getCart() {
    return JSON.parse(localStorage.getItem('aura_cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const cart = getCart();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}

document.addEventListener('DOMContentLoaded', updateCartCount);
