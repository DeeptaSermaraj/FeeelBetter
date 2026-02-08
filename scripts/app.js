/**
 * FeelBetter - Common Logic
 * Handles Header/Footer injection and Cart State
 */

const App = {
    init() {
        this.injectHeader();
        this.injectFooter();
        this.updateCartCount();
    },

    injectHeader() {
        const header = document.createElement('header');
        header.innerHTML = `
            <nav class="navbar">
                <div class="container">
                    <a href="index.html" class="logo">FeeelBetter.in</a>
                    <div class="nav-links">
                        <a href="index.html">Home</a>
                        <a href="how-it-works.html">How it Works</a>
                        <a href="about.html">Our Story</a>
                    </div>
                    <div class="nav-actions">
                        <a href="cart.html" class="cart-icon-wrapper">
                            <i class="ph ph-shopping-bag"></i>
                            <span id="cart-count" class="cart-badge">0</span>
                        </a>
                    </div>
                </div>
            </nav>
        `;
        document.body.prepend(header);
    },

    injectFooter() {
        const footer = document.createElement('footer');
        footer.innerHTML = `
            <div class="container">
                <div class="footer-content">
                    <div class="footer-col">
                        <h3>FeeelBetter.in</h3>
                        <p>Packed with love. Delivered with care.</p>
                        <div style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-text-light);">
                            "Feelings are the only real currency."
                        </div>
                    </div>
                    <div class="footer-col">
                        <h4>Contact Us</h4>
                        <ul class="contact-links">
                            <li><a href="mailto:feeelbetter@gmail.com"><i class="ph ph-envelope"></i> feeelbetter@gmail.com</a></li>
                            <li><a href="tel:+918870245829"><i class="ph ph-phone"></i> +91 88702 45829</a></li>
                            <li><a href="https://instagram.com/feeelbetter.in" target="_blank"><i class="ph ph-instagram-logo"></i> @feeelbetter.in</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Follow Us</h4>
                        <div class="social-links">
                            <a href="https://instagram.com/feeelbetter.in" target="_blank" class="btn btn-outline" style="border-radius: 50%; padding: 0.5rem;"><i class="ph ph-instagram-logo"></i></a>
                        </div>
                    </div>
                </div>
                <div class="text-center" style="margin-top: 2rem; opacity: 0.7;">
                    <p>&copy; ${new Date().getFullYear()} FeeelBetter.in. All rights reserved.</p>
                </div>
            </div>
        `;
        document.body.append(footer);
    },

    updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('feelbetter_cart')) || [];
        const count = cart.length;
        const badge = document.getElementById('cart-count');
        if (badge) {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
