const PRODUCTS = [
    {
        id: 1,
        name: "Aura White Edition",
        price: 249,
        description: "The purest typing experience. Gateron White switches, PBT keycaps, and a minimalist aluminum frame.",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
        category: "Minimalist"
    },
    {
        id: 2,
        name: "Aura Midnight",
        price: 279,
        description: "Deep space aesthetics. Linear black switches with a weighted brass plate for stability.",
        image: "https://images.unsplash.com/photo-1618384881928-bb7529c9477c?auto=format&fit=crop&q=80&w=800",
        category: "Professional"
    },
    {
        id: 3,
        name: "Aura Neon Pulse",
        price: 299,
        description: "For the creators. RGB integrated per-key lighting with clicky blue switches for tactile feedback.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c367421?auto=format&fit=crop&q=80&w=800",
        category: "Gaming"
    },
    {
        id: 4,
        name: "Aura Stealth",
        price: 329,
        description: "The ultimate silent weapon. Lubricated silent switches and sound-dampening foam.",
        image: "https://images.unsplash.com/photo-1541140532154-b0566756a7c5?auto=format&fit=crop&q=80&w=800",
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
