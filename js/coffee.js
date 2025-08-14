// js/coffee.js

document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const coffeeItems = document.querySelectorAll(".coffee-item");
  const coffeeSearchInput = document.getElementById("coffee-search");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");
      applyFiltersAndSearch(filterValue, coffeeSearchInput.value);
    });
  });

  coffeeSearchInput.addEventListener("keyup", function () {
    const activeFilterButton = document.querySelector(".filter-btn.active");
    const filterValue = activeFilterButton
      ? activeFilterButton.getAttribute("data-filter")
      : "all";
    applyFiltersAndSearch(filterValue, this.value);
  });

  function applyFiltersAndSearch(filterCategory, searchTerm) {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    coffeeItems.forEach((item) => {
      const itemName = item.querySelector("h3").textContent.toLowerCase();
      const itemDescription = item
        .querySelector(".coffee-desc")
        .textContent.toLowerCase();
      const itemOrigin = item
        .querySelector(".coffee-origin")
        .textContent.toLowerCase();
      const itemCategory = item.getAttribute("data-category"); // e.g., 'light', 'medium', 'dark'

      const matchesCategory =
        filterCategory === "all" || itemCategory === filterCategory;
      const matchesSearch =
        itemName.includes(lowerCaseSearchTerm) ||
        itemDescription.includes(lowerCaseSearchTerm) ||
        itemOrigin.includes(lowerCaseSearchTerm);

      if (matchesCategory && matchesSearch) {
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


  window.addToCart = function (itemName, itemPrice) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItemIndex = cart.findIndex((item) => item.name === itemName);

    const itemElement = Array.from(coffeeItems).find(
      (item) => item.querySelector("h3").textContent === itemName
    );
    let itemImageSrc = "";
    let itemDescription = "";
    let itemOrigin = "";

    if (itemElement) {
      itemImageSrc = itemElement
        .querySelector(".coffee-img img")
        .getAttribute("src");
      itemDescription = itemElement.querySelector(".coffee-desc").textContent;
      itemOrigin = itemElement.querySelector(".coffee-origin").textContent;
    }

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity++;
    } else {
      cart.push({
        name: itemName,
        price: itemPrice,
        quantity: 1,
        image: itemImageSrc,
        description: itemDescription,
        origin: itemOrigin,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    if (window.updateCartCount) {
            window.updateCartCount();
        }
    if (window.showNotification) {
            window.showNotification(`${itemName} added to cart!`);
        } else {
            console.log(`${itemName} added to cart! (Notification function not available)`);
        }
  };
});
