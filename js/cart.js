// js/cart.js

document.addEventListener('DOMContentLoaded', function() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCartState = document.getElementById('empty-cart');
    const subtotalSpan = document.getElementById('subtotal');
    const shippingSpan = document.getElementById('shipping');
    const taxSpan = document.getElementById('tax');
    const totalSpan = document.getElementById('total');
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
    const recaptchaContainer = document.getElementById('recaptcha-container');

    const FREE_SHIPPING_THRESHOLD = 50;
    const SHIPPING_COST = 5.99;
    const TAX_RATE = 0.08;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
        cartItemsList.innerHTML = '';
        if (cart.length === 0) {
            emptyCartState.style.display = 'block';
            cartItemsList.style.display = 'none';
        } else {
            emptyCartState.style.display = 'none';
            cartItemsList.style.display = 'block';

            cart.forEach((item, index) => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.dataset.index = index;

                cartItemDiv.innerHTML = `
                    <div class="item-image">
                        <img src="${item.image || 'images/default-item.jpg'}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h3 class="item-name">${item.name}</h3>
                        <p class="item-desc">${item.description || ''}</p>
                        <div class="item-meta">
                            <span class="item-price">$${item.price.toFixed(2)}</span>
                            ${item.origin ? `<span>|</span><span>${item.origin}</span>` : ''}
                        </div>
                        <div class="item-actions">
                            <div class="item-quantity">
                                <button class="quantity-btn minus" data-index="${index}">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="100" data-index="${index}">
                                <button class="quantity-btn plus" data-index="${index}">+</button>
                            </div>
                            <button class="remove-item" data-index="${index}">
                                <i class="far fa-trash-alt"></i> Remove
                            </button>
                        </div>
                    </div>
                `;
                cartItemsList.appendChild(cartItemDiv);
            });
        }
        updateCartSummary();
        window.updateCartCount();
    }

    function updateCartSummary() {
        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        let shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
        let tax = subtotal * TAX_RATE;
        let total = subtotal + shipping + tax;

        subtotalSpan.textContent = `$${subtotal.toFixed(2)}`;
        shippingSpan.textContent = `$${shipping.toFixed(2)}`;
        taxSpan.textContent = `$${tax.toFixed(2)}`;
        totalSpan.textContent = `$${total.toFixed(2)}`;

        const shippingInfoMessage = document.querySelector('.shipping-info p');
        const amountAway = FREE_SHIPPING_THRESHOLD - subtotal;
        if (amountAway > 0 && shippingInfoMessage) {
            shippingInfoMessage.innerHTML = `You're $${amountAway.toFixed(2)} away from free shipping!`;
        } else if (shippingInfoMessage) {
            shippingInfoMessage.innerHTML = 'Congratulations! You qualify for **FREE** shipping!';
        }
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    cartItemsList.addEventListener('click', function(event) {
        const target = event.target;
        if (target.classList.contains('quantity-btn')) {
            const index = parseInt(target.dataset.index);
            if (cart[index]) {
                if (target.classList.contains('minus')) {
                    if (cart[index].quantity > 1) {
                        cart[index].quantity--;
                    }
                } else if (target.classList.contains('plus')) {
                    cart[index].quantity++;
                }
                saveCart();
                renderCart();
            }
        } else if (target.classList.contains('remove-item') || target.closest('.remove-item')) {
            const button = target.classList.contains('remove-item') ? target : target.closest('.remove-item');
            const index = parseInt(button.dataset.index);
            if (cart[index]) {
                cart.splice(index, 1);
                saveCart();
                renderCart();
            }
        }
    });

    cartItemsList.addEventListener('change', function(event) {
        const target = event.target;
        if (target.classList.contains('quantity-input')) {
            const index = parseInt(target.dataset.index);
            const newQuantity = parseInt(target.value);
            if (!isNaN(newQuantity) && newQuantity > 0 && cart[index]) {
                cart[index].quantity = newQuantity;
                saveCart();
                renderCart();
            } else {
                target.value = cart[index] ? cart[index].quantity : 1;
            }
        }
    });

    renderCart();

    const couponInput = document.querySelector('.coupon-input');
    const couponBtn = document.querySelector('.coupon-btn');

    if (couponBtn) {
        couponBtn.addEventListener('click', function() {
            const couponCode = couponInput.value.trim();
            if (couponCode) {
                console.log(`Applying coupon: "${couponCode}" (Functionality to be implemented)`);
            } else {
                console.log('Please enter a coupon code.');
            }
        });
    }

    if (proceedCheckoutBtn) {
        proceedCheckoutBtn.addEventListener('click', (event) => {
            event.preventDefault();

            if (typeof grecaptcha === 'undefined' || typeof grecaptcha.render === 'undefined') {
                console.error('reCAPTCHA script not fully loaded. Please try again in a moment.');
                return;
            }

            if (!window.recaptchaWidgetId) {
                recaptchaContainer.style.display = 'block';

                window.recaptchaWidgetId = grecaptcha.render('recaptcha-container', {
                    'sitekey': '6Le4In0rAAAAAPfMjYTae4oUJzVaas17zVB3Mgj0', 
                    'theme': 'light'
                });
                console.log('Please complete the "I\'m not a robot" check to proceed.');
                return;
            }

            const recaptchaResponse = grecaptcha.getResponse(window.recaptchaWidgetId);

            if (recaptchaResponse.length === 0) {
                console.log('Please complete the "I\'m not a robot" check.');
                return;
            } else {
                console.log('reCAPTCHA response:', recaptchaResponse);
                console.log('Verifying reCAPTCHA...');

                fetch('/verify-checkout', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        recaptchaToken: recaptchaResponse,
                        cartData: cart
                    })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        console.log('Checkout successful!');
                        localStorage.removeItem('cart');
                        window.updateCartCount();
                        window.location.href = 'thank-you-page.html';
                    } else {
                        console.log('Verification failed. Please try again. ' + (data.message || ''));
                        grecaptcha.reset(window.recaptchaWidgetId);
                    }
                })
                .catch(error => {
                    console.error('Error during reCAPTCHA verification:', error);
                    console.log('An error occurred. Please try again later.');
                    grecaptcha.reset(window.recaptchaWidgetId);
                });
            }
        });
    }

});