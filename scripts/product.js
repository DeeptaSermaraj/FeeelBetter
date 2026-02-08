/**
 * FeelBetter - Product Page Logic
 * Handles dynamic content loading and Add to Cart functionality
 */

const products = {
    smile: {
        id: 'smile',
        title: "Make Them Smile",
        icon: "😊",
        price: 249,
        description: "This emotion box is created to bring an instant, genuine smile to someone’s face. A small surprise packed with warmth, care, and happy vibes that can turn an ordinary day into a beautiful one.\n\nSometimes, the best gift is simply making someone smile for no reason.",
        color: "#FFF4E6" // Soft Orange
    },
    loved: {
        id: 'loved',
        title: "Make Them Feel Loved",
        icon: "❤️",
        price: 349,
        description: "This box is designed to make someone feel deeply special, valued, and remembered. A heartfelt surprise that says what words sometimes cannot express.\n\nBecause everyone deserves to feel loved in the most beautiful way.",
        color: "#FFEBEB" // Soft Pink
    },
    sorry: {
        id: 'sorry',
        title: "Say Sorry",
        icon: "🥺",
        price: 299,
        description: "When mistakes happen and words feel heavy, this emotion box speaks gently for you. A thoughtful surprise that helps heal hearts and rebuild warmth.\n\nA soft way to say, “I truly didn’t mean to hurt you.”",
        color: "#E6F4F1" // Soft Teal
    },
    motivate: {
        id: 'motivate',
        title: "Motivate Them",
        icon: "💪",
        price: 299,
        description: "This box is meant to lift someone’s spirit when they need strength the most.\n\nWhether they are preparing for exams, building their career, growing a business, or going through a tough phase — this surprise reminds them that they are capable, strong, and not alone.\n\nA little push of encouragement packed with heart.",
        color: "#F0E6FF" // Soft Purple
    },
    comfort: {
        id: 'comfort',
        title: "Comfort Them",
        icon: "🤍",
        price: 349,
        description: "For days when someone feels low, tired, or emotionally overwhelmed, this box brings gentle comfort and warmth.\n\nA caring surprise that feels like a soft hug delivered to their doorstep.\n\nBecause sometimes, comfort is the greatest gift.",
        color: "#F5F5F5" // Soft Grey
    },
    surprise: {
        id: 'surprise',
        title: "Surprise Them",
        icon: "🎁",
        price: 249,
        description: "A mystery emotion box created purely to surprise and delight.\nNo reason needed. No occasion required.\n\nJust a beautiful unexpected moment that they will always remember.",
        color: "#FFF9C4" // Soft Yellow
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = products[productId];

    const container = document.getElementById('product-content');

    if (!product) {
        container.innerHTML = `<div class="text-center" style="grid-column: 1/-1"><h2>Feeling not found. <a href="index.html">Return Home</a></h2></div>`;
        return;
    }

    // Update Page Title
    document.title = `${product.title} - FeeelBetter.in`;

    // Render Content
    container.innerHTML = `
        <div class="product-visual" style="background-color: ${product.color}">
            ${product.icon}
        </div>
        
        <div class="product-info">
            <h1>${product.title}</h1>
            <div class="price-tag">₹${product.price}</div>
            
            <div class="description" style="white-space: pre-line;">
                <p>${product.description}</p>
            </div>

            <div class="trust-badge">
                <i class="ph ph-sparkle" style="font-size: 1.5rem;"></i>
                <span>Every box is a surprise. Items may change, but the feeling we deliver never changes.</span>
            </div>

            <form id="add-to-cart-form">
                <div class="form-group">
                    <label class="form-label">Who is this for?</label>
                    <input type="text" name="receiverName" class="form-input" required placeholder="e.g., Anjali (The one who needs a smile)">
                </div>

                <div class="form-group">
                    <label class="form-label">Where should we send this feeling?</label>
                    <textarea name="receiverAddress" class="form-textarea" rows="2" required placeholder="Full address for the surprise delivery..."></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Your Message</label>
                    <textarea name="message" class="form-textarea" rows="4" required placeholder="Tell them why they matter... Speak from your heart."></textarea>
                </div>

                <div class="form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <label class="form-label">From (Your Name)</label>
                        <input type="text" name="senderName" class="form-input" required placeholder="So they know it's you">
                    </div>
                     <div>
                        <label class="form-label">Your Phone</label>
                        <input type="tel" name="senderPhone" class="form-input" required placeholder="For delivery updates">
                    </div>
                </div>

                <button type="submit" class="btn btn-primary add-to-cart-btn">
                    Pack this Feeling <i class="ph ph-heart"></i>
                </button>
            </form>
        </div>
    `;

    // Handle Form Submission
    document.getElementById('add-to-cart-form').addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const cartItem = {
            id: Date.now(), // Unique ID for cart item
            productId: product.id,
            title: product.title,
            price: product.price,
            icon: product.icon,
            details: Object.fromEntries(formData.entries())
        };

        addToCart(cartItem);
    });
});

function addToCart(item) {
    const cart = JSON.parse(localStorage.getItem('feelbetter_cart')) || [];
    cart.push(item);
    localStorage.setItem('feelbetter_cart', JSON.stringify(cart));

    // Update Badge
    App.updateCartCount();

    // Redirect to Cart
    window.location.href = 'cart.html';
}
