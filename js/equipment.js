// js/equipment.js

document.addEventListener("DOMContentLoaded", function () {
    const equipmentSearchInput = document.getElementById("equipment-search");
    const equipmentItems = document.querySelectorAll(".equipment-item");

    console.log('Equipment page DOMContentLoaded fired!');
    console.log('Found equipment items (NodeList):', equipmentItems.length);

    // --- Search Functionality ---
    if (equipmentSearchInput) {
        equipmentSearchInput.addEventListener("keyup", function () {
            applyEquipmentSearch(this.value);
        });
    }

    function applyEquipmentSearch(searchTerm) {
        const lowerCaseSearchTerm = searchTerm.toLowerCase().trim();

        equipmentItems.forEach((item) => {
            const itemName = item.querySelector("h3") ? item.querySelector("h3").textContent.toLowerCase() : '';
            const itemDescription = item.querySelector(".equipment-desc") ? item.querySelector(".equipment-desc").textContent.toLowerCase() : '';

            const matchesSearch =
                itemName.includes(lowerCaseSearchTerm) ||
                itemDescription.includes(lowerCaseSearchTerm);

            if (matchesSearch) {
                item.style.display = "block";
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
            } else {
                item.style.opacity = "0";
                item.style.transform = "translateY(20px)";
                setTimeout(() => {
                    item.style.display = "none";
                }, 300);
            }
        });
    }
    
    // --- "Add to Cart" Functionality for Equipment Items ---
    const addToCartButtons = document.querySelectorAll('.equipment-item .add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const equipmentItem = this.closest('.equipment-item');
            if (!equipmentItem) {
                console.error("Parent .equipment-item not found for button:", this);
                if (window.showNotification) {
                    window.showNotification("Error: Could not add item to cart (HTML structure issue).", 'error');
                }
                return;
            }

            const itemName = equipmentItem.dataset.itemName;
            const itemPrice = parseFloat(equipmentItem.dataset.itemPrice);
            const itemImage = equipmentItem.dataset.itemImage;
            const itemDescription = equipmentItem.dataset.itemDesc;

            if (!itemName || isNaN(itemPrice)) {
                console.error("Missing item name or price from data attributes for add to cart.", equipmentItem);
                if (window.showNotification) {
                    window.showNotification("Error: Could not add item to cart (missing item data).", 'error');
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
                console.warn("[equipment.js] window.updateCartCount is not defined. Ensure main.js loads correctly.");
            }
            if (window.showNotification) {
                window.showNotification(`${itemName} added to cart!`);
            } else {
                console.warn("[equipment.js] window.showNotification is not defined. Falling back to console.");
                console.log(`${itemName} added to cart! (Notification function not available)`);
            }
        });
    });

    const wishlistButtons = document.querySelectorAll('.equipment-item .wishlist-btn');

    function loadWishlistState() {
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        wishlistButtons.forEach(button => {
            const equipmentItem = button.closest('.equipment-item');
            if (equipmentItem) {
                const itemName = equipmentItem.dataset.itemName;
                if (itemName && wishlist.some(item => item.name === itemName)) { // Added itemName check
                    button.classList.add('active');
                    button.title = "Remove from wishlist";
                } else {
                    button.classList.remove('active');
                    button.title = "Add to wishlist";
                }
            }
        });
    }

    wishlistButtons.forEach(button => {
        button.addEventListener('click', function() {
            const equipmentItem = this.closest('.equipment-item');
            if (!equipmentItem) {
                console.error("Parent .equipment-item not found for wishlist button:", this);
                if (window.showNotification) {
                    window.showNotification("Error: Could not add item to wishlist (HTML structure issue).", 'error');
                }
                return;
            }

            const itemName = equipmentItem.dataset.itemName;
            const itemPrice = parseFloat(equipmentItem.dataset.itemPrice); 
            const itemImage = equipmentItem.dataset.itemImage;
            const itemDescription = equipmentItem.dataset.itemDesc;

            if (!itemName) { 
                console.error("Missing item name from data attributes for wishlist.", equipmentItem);
                if (window.showNotification) {
                    window.showNotification("Error: Could not add item to wishlist (missing item data).", 'error');
                }
                return;
            }

            let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            const existingItemIndex = wishlist.findIndex(item => item.name === itemName);
            let notificationMessage = '';
            let notificationType = 'success';

            if (existingItemIndex > -1) {
                wishlist.splice(existingItemIndex, 1);
                this.classList.remove('active');
                this.title = "Add to wishlist";
                notificationMessage = `${itemName} removed from wishlist!`;
                notificationType = 'info';
            } else {
                wishlist.push({
                    name: itemName,
                    price: itemPrice, 
                    image: itemImage,
                    description: itemDescription
                });
                this.classList.add('active');
                this.title = "Add to wishlist"; 
                notificationMessage = `${itemName} added to wishlist!`;
            }

            localStorage.setItem('wishlist', JSON.stringify(wishlist));

            if (window.showNotification) {
                window.showNotification(notificationMessage, notificationType);
            } else {
                console.warn("[equipment.js] window.showNotification is not defined. Falling back to console.");
                console.log(notificationMessage);
            }
        });
    });

    loadWishlistState();
});