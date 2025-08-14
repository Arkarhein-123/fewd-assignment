
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.offer-card .add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const offerCard = this.closest('.offer-card');
            if (!offerCard) return; 

            const itemName = offerCard.dataset.itemName;
            const itemPrice = parseFloat(offerCard.dataset.itemPrice);
            const itemImage = offerCard.dataset.itemImage;
            const itemDescription = offerCard.dataset.itemDesc;

            if (!itemName || isNaN(itemPrice)) {
                console.error("Missing item name or price for add to cart.", offerCard);
                if (window.showNotification) {
                    window.showNotification("Error: Could not add item to cart.", 'error');
                }
                return;
            }

            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const existingItemIndex = cart.findIndex((item) => item.name === itemName);

            if (existingItemIndex > -1) {
                cart[existingItemIndex].quantity++;
            } else {
                cart.push({
                    name: itemName,
                    price: itemPrice,
                    quantity: 1,
                    image: itemImage,
                    description: itemDescription,
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            if (window.updateCartCount) {
                window.updateCartCount();
            } else {
                console.warn("[offers.js] window.updateCartCount is not defined. Ensure main.js loads correctly.");
            }

            if (window.showNotification) {
                window.showNotification(`${itemName} added to cart!`);
            } else {
                console.warn("[offers.js] window.showNotification is not defined. Ensure main.js loads correctly.");
            }
        });
    });
    
    const subscriptionForm = document.querySelector('.subscription-form');
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && email.includes('@') && email.includes('.')) {
                if (window.showNotification) {
                    window.showNotification(`Thank you for subscribing, ${email}! Check your email for a 15% off coupon.`);
                } else {
                    console.warn("[offers.js] window.showNotification is not defined. Falling back to alert.");
                    alert(`Thank you for subscribing with ${email}! Check your email for a 15% off coupon.`);
                }
                this.reset();
            } else {
                 if (window.showNotification) {
                    window.showNotification("Please enter a valid email address.", 'error');
                } else {
                     alert("Please enter a valid email address.");
                }
            }
        });
    }
});