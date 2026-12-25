

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });

});

// Automatically select product from URL
document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const selectedProduct = params.get("product");

    const productSelect = document.getElementById("product-select");

    if (selectedProduct && productSelect) {
        productSelect.value = selectedProduct;
    }

});
// iAL Product Assistant - Open and Close

const assistantToggle = document.getElementById("assistant-toggle");
const assistantChat = document.getElementById("assistant-chat");
const assistantClose = document.getElementById("assistant-close");
// iAL Product Assistant - Product Categories

const assistantOptions = document.getElementById("assistant-options");

const productCategories = [
    "Drives",
    "SMPS",
    "Door Locks",
    "Door Lock Contacts",
    "COP & LOP Accessories",
    "Door Accessories"
];

productCategories.forEach(function (category) {
    const option = document.createElement("button");

    option.className = "assistant-option";
    option.textContent = "📦 " + category;

    option.addEventListener("click", function () {
        alert("You selected: " + category);
    });

    assistantOptions.appendChild(option);
});

assistantToggle.addEventListener("click", function () {
    assistantChat.style.display = "flex";
    assistantToggle.style.display = "none";
});

assistantClose.addEventListener("click", function () {
    assistantChat.style.display = "none";
    assistantToggle.style.display = "flex";
});
