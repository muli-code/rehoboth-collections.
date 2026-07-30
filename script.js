// ==========================
// REHOBOTH COLLECTIONS
// SCRIPT
// ==========================

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}



// Add to Cart Button//
// // ===== Add to Cart =====
const cartButtons = document.querySelectorAll(".product-card button");
const cartCount = document.getElementById("cart-count");

// Load cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart badge
function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

updateCartCount();

// Add product
cartButtons.forEach(button => {
    button.addEventListener("click", function () {

        const product = this.closest(".product-card");

        const name = product.querySelector("h3").textContent;
        const price = product.querySelector(".price").textContent;
        const image = product.querySelector("img").src;

        cart.push({
            name: name,
            price: price,
            image: image
        });

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("Product added to cart successfully!");
    });
});


// ===== Product Search =====
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchProducts() {
    const filter = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {
        const name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(filter)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", searchProducts);
}

if (searchInput) {
    searchInput.addEventListener("keyup", function(event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}// ===== Clear Cart =====
const clearCartBtn = document.getElementById("clearCartBtn");
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", function () {

        // Clear all products
        localStorage.removeItem("cart");

        // Reset cart array
        cart = [];

        // Reset badge
        updateCartCount();

        // Empty cart page
        if (cartItems) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        // Reset total
        if (cartTotal) {
            cartTotal.textContent = "Total: KSh 0.00";
        }

        alert("Cart cleared successfully!");
    });
}


// ===== Place Order =====
const checkoutForm = document.querySelector(".checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("🎉 Your order has been placed successfully!");

        // Reset cart count
        localStorage.removeItem("cartCount");

        const cartCount = document.getElementById("cart-count");
        if (cartCount) {
            cartCount.textContent = "0";
        }

        // Clear the form
        checkoutForm.reset();

        // Return to home page
        window.location.href = "index.html";
    });
}// ===== Contact Form =====
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("✅ Your message has been sent successfully!");

        contactForm.reset();
    });
}// ===== Display Cart =====
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

if (cartItems && cartTotal) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {

        let total = 0;
        cartItems.innerHTML = "";

        cart.forEach(item => {

            const price = parseFloat(item.price.replace(/[^\d.]/g, ""));

            total += price;

            cartItems.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" width="80">
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>
                </div>
                <hr>
            `;
        });

        cartTotal.textContent = "Total: KSh " + total.toLocaleString();
    }
}





