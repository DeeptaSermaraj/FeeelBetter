/**
 * FeelBetter - Cart Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('feelbetter_cart')) || [];
    const container = document.getElementById('cart-items');
    const actions = document.getElementById('cart-actions');
    const totalEl = document.getElementById('cart-total');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart fade-in">
                <i class="ph ph-basket"></i>
                <h2>Your bag is empty</h2>
                <p>Go choose a feeling to send!</p>
                <a href="index.html" class="btn btn-secondary" style="margin-top: 1rem">Browse Emotions</a>
            </div>
        `;
        actions.style.display = 'none';
        return;
    }

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item fade-in">
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-details">
                <h3>${item.title}</h3>
                <div class="cart-item-meta">
                    To: ${item.details.receiverName} <br>
                    Note: "${truncate(item.details.message, 30)}"
                </div>
            </div>
            <div class="cart-item-price">₹${item.price}</div>
            <button onclick="removeItem(${index})" class="remove-btn" title="Remove">
                <i class="ph ph-trash"></i>
            </button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const total = subtotal; // No extra delivery fee

    // Update Layout for Breakdown - REMOVED DELIVERY FEE
    if (document.getElementById('cart-breakdown')) {
        document.getElementById('cart-breakdown').remove();
    }

    // Re-rendering everything without breakdown to keep it simple and clean
    actions.innerHTML = `
        <div class="summary-row">
            <span>Total Pay:</span>
            <span id="cart-total" class="total-price">₹${total}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary">
            Proceed to Checkout <i class="ph ph-heart"></i>
        </a>
    `;

    actions.style.display = 'block';
}

function removeItem(index) {
    const cart = JSON.parse(localStorage.getItem('feelbetter_cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('feelbetter_cart', JSON.stringify(cart));
    renderCart();
    App.updateCartCount(); // Update header badge
}

function truncate(str, n) {
    return (str.length > n) ? str.substr(0, n - 1) + '&hellip;' : str;
}
