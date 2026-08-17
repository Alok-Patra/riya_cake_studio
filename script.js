/* ==================================================
   RIYA CAKE STUDIO
   MAIN JAVASCRIPT
================================================== */


/* ==================================================
   VARIABLES
================================================== */

const categoryCards = document.querySelectorAll(".category-card");
const cakeCards = document.querySelectorAll(".cake-card");

const cakeHeading = document.querySelector("#cake-heading");
const cakeDescription = document.querySelector("#cake-description");

const cart = document.querySelector(".cart");
const cartOverlay = document.querySelector(".cart-overlay");
const closeCart = document.querySelector(".close-cart");

const cartItemsContainer = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");

const checkoutButton = document.querySelector(".checkout-btn");

const orderForm = document.querySelector(".order-section form");


/* ==================================================
   CART DATA
================================================== */

let cartItems = [];


/* ==================================================
   CATEGORY INFORMATION
================================================== */

const categoryInfo = {

    all: {
        title: "Popular Cakes",
        description:
            "Our most loved cakes, freshly baked for every celebration."
    },

    birthday: {
        title: "Birthday Cakes",
        description:
            "Make birthdays extra special with our delicious celebration cakes."
    },

    wedding: {
        title: "Wedding Cakes",
        description:
            "Elegant and beautiful cakes made for your special day."
    },
    anniversary: {
        title: "Anniversary Cakes",
        description:
            "Celebrate your special milestones with our beautiful anniversary cakes."
    },

    chocolate: {
        title: "Chocolate Cakes",
        description:
            "Rich, creamy and delicious chocolate cakes for every chocolate lover."
    },

    bento: {
        title: "Bento Cakes",
        description:
            "Cute and delicious mini cakes perfect for small celebrations."
    },
    children: {
        title: "Children's Cakes",
        description:
            "Delicious cakes designed specifically for our little ones."
    },

    cupcake: {
        title: "Cupcakes",
        description:
            "Small, delicious treats perfect for parties and special moments."
    }

};


/* ==================================================
   CATEGORY FILTER
================================================== */

categoryCards.forEach(category => {

    category.addEventListener("click", function () {

        const selectedCategory =
            this.dataset.category;


        /* ACTIVE CATEGORY */

        categoryCards.forEach(card => {
            card.classList.remove("active");
        });

        this.classList.add("active");


        /* UPDATE HEADING */

        cakeHeading.textContent =
            categoryInfo[selectedCategory].title;

        cakeDescription.textContent =
            categoryInfo[selectedCategory].description;


        /* FILTER CAKES */

        cakeCards.forEach(cake => {

            const cakeCategories =
                cake.dataset.category.split(" ");


            if (
                selectedCategory === "all" ||
                cakeCategories.includes(selectedCategory)
            ) {

                cake.style.display = "";

            } else {

                cake.style.display = "none";

            }

        });


        /* SCROLL TO CAKES */

        document.querySelector("#cakes")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    });

});


/* ==================================================
   DEFAULT CATEGORY
================================================== */

if (categoryCards.length > 0) {
    categoryCards[0].classList.add("active");
}


/* ==================================================
   ADD TO CART
================================================== */

cakeCards.forEach(cake => {

    const button =
        cake.querySelector("button");


    button.addEventListener("click", function () {

        const name =
            cake.querySelector("h3").textContent.trim();

        const description =
            cake.querySelector("p").textContent.trim();

        const priceText =
            cake.querySelector("p:nth-of-type(2)").textContent.trim();

        const price =
            parseInt(priceText.replace(/[^\d]/g, ""));

        const image =
            cake.querySelector("img").src;


        /* CHECK IF ALREADY EXISTS */

        const existingItem =
            cartItems.find(item => item.name === name);


        if (existingItem) {

            existingItem.quantity++;

        } else {

            cartItems.push({
                name: name,
                description: description,
                price: price,
                image: image,
                quantity: 1
            });

        }


        updateCart();


        /* OPEN CART */

        cartOverlay.classList.add("active");


    });

});


/* ==================================================
   UPDATE CART
================================================== */

function updateCart() {

    cartItemsContainer.innerHTML = "";


    /* EMPTY CART */

    if (cartItems.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
            </p>
        `;

        cartCount.textContent = "0";
        cartTotal.textContent = "0";

        return;
    }


    let total = 0;
    let itemCount = 0;


    /* CREATE CART ITEMS */

    cartItems.forEach((item, index) => {

        total += item.price * item.quantity;

        itemCount += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.classList.add("cart-item");


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    ₹${item.price} × ${item.quantity}
                </p>

            </div>

            <button
                class="remove-item"
                data-index="${index}"
                title="Remove"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        cartItemsContainer.appendChild(cartItem);

    });


    /* UPDATE TOTAL */

    cartCount.textContent = itemCount;

    cartTotal.textContent = total;


    /* REMOVE BUTTONS */

    document.querySelectorAll(".remove-item")
        .forEach(button => {

            button.addEventListener("click", function () {

                const index =
                    parseInt(this.dataset.index);

                cartItems.splice(index, 1);

                updateCart();

            });

        });

}


/* ==================================================
   OPEN CART
================================================== */

cart.addEventListener("click", function () {

    cartOverlay.classList.add("active");

});


/* ==================================================
   CLOSE CART
================================================== */

closeCart.addEventListener("click", function () {

    cartOverlay.classList.remove("active");

});


/* ==================================================
   CLOSE CART BY CLICKING OUTSIDE
================================================== */

cartOverlay.addEventListener("click", function (event) {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("active");

    }

});


/* ==================================================
   ESCAPE KEY CLOSE CART
================================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        cartOverlay.classList.remove("active");

    }

});

/* ==================================================
   CHECKOUT BUTTON
================================================== */

checkoutButton.addEventListener("click", function () {

    if (cartItems.length === 0) {
        alert("Your cart is empty. Please add a cake first.");
        return;
    }

    /* CLOSE CART */
    cartOverlay.classList.remove("active");

    /* GET FORM ELEMENTS */
    const select = orderForm.querySelector("select");
    const quantityInput =
        orderForm.querySelector('input[type="number"]');

    /* CLEAR EXISTING OPTIONS */
    select.innerHTML = "";

    /* ADD CART ITEMS TO SELECT */
    cartItems.forEach((item, index) => {

        const option = document.createElement("option");

        option.value = item.name;
        option.textContent = item.name;

        /* Select first cake automatically */
        if (index === 0) {
            option.selected = true;
        }

        select.appendChild(option);
    });

    /* SET QUANTITY FROM CART */
    quantityInput.value = cartItems[0].quantity;

    /* SCROLL TO ORDER FORM */
    document.querySelector(".order-section")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* ==================================================
   ORDER FORM
================================================== */

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();


    /* GET FORM VALUES */

    const name =
        orderForm.querySelector('input[type="text"]').value.trim();

    const phone =
        orderForm.querySelector('input[type="tel"]').value.trim();

    const email =
        orderForm.querySelector('input[type="email"]').value.trim();

    const cake =
        orderForm.querySelector("select").value;

    const quantity =
        orderForm.querySelector('input[type="number"]').value;

    const deliveryDate =
        orderForm.querySelector('input[type="date"]').value;

    const instructions =
        orderForm.querySelector("textarea").value.trim();


    /* VALIDATION */

    if (!name || !phone || !cake || !quantity) {

        alert("Please fill in all required details.");

        return;

    }


    /* PHONE VALIDATION */

    const phonePattern =
        /^[6-9]\d{9}$/;


    if (!phonePattern.test(phone)) {

        alert("Please enter a valid 10-digit Indian mobile number.");

        return;

    }


    /* ==================================================
       WHATSAPP MESSAGE
    ================================================== */

    const message =

`🍰 *RIYA CAKE STUDIO - NEW ORDER*

👤 *Customer Details*

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

🎂 *Order Details*

Cake: ${cake}
Quantity: ${quantity}

📅 Delivery Date:
${deliveryDate || "Not specified"}

📝 Special Instructions:
${instructions || "None"}

Thank you! ❤️`;


    /* ==================================================
       WHATSAPP NUMBER
       
       CHANGE THIS NUMBER
       TO RIYA CAKE STUDIO'S
       WHATSAPP NUMBER.

       FORMAT:
       91 + 10 digit number
       
       Example:
       919876543210
    ================================================== */

    const whatsappNumber =
        "917903372485";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    /* OPEN WHATSAPP */

    window.open(
        whatsappURL,
        "_blank"
    );


});


/* ==================================================
   SET MINIMUM DELIVERY DATE
================================================== */

const deliveryInput =
    orderForm.querySelector('input[type="date"]');


if (deliveryInput) {

    const today =
        new Date().toISOString().split("T")[0];

    deliveryInput.min = today;

}


/* ==================================================
   INITIAL CART
================================================== */

updateCart();
/* =====================================================
        CUSTOM CAKE REQUEST
===================================================== */

const customCakeBtn = document.getElementById("custom-cake-btn");
const customModal = document.getElementById("custom-modal");
const closeCustom = document.querySelector(".close-custom");
const customForm = document.getElementById("custom-form");

// Open modal
if (customCakeBtn) {
    customCakeBtn.addEventListener("click", function () {
        customModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

// Close modal
if (closeCustom) {
    closeCustom.addEventListener("click", function () {
        customModal.classList.remove("active");
        document.body.style.overflow = "";
    });
}

// Close when clicking outside modal
if (customModal) {
    customModal.addEventListener("click", function (e) {

        if (e.target === customModal) {
            customModal.classList.remove("active");
            document.body.style.overflow = "";
        }

    });
}

// Close with Escape key
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        customModal.classList.remove("active");
        document.body.style.overflow = "";

    }

});


/* =====================================================
        CUSTOM CAKE FORM → WHATSAPP
===================================================== */

if (customForm) {

    customForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("custom-name").value.trim();
        const phone = document.getElementById("custom-phone").value.trim();
        const flavour = document.getElementById("custom-flavour").value;
        const theme = document.getElementById("custom-theme").value.trim();
        const message = document.getElementById("custom-message").value.trim();


        // Phone validation
        if (!/^[6-9]\d{9}$/.test(phone)) {

            alert("Please enter a valid 10-digit Indian mobile number.");

            return;
        }


        // Your WhatsApp number
        const whatsappNumber = "919006801267";


        // WhatsApp message
        const whatsappMessage =
`🎂 *CUSTOM CAKE REQUEST*

👤 *Name:* ${name}

📱 *Phone:* ${phone}

🍰 *Flavour:* ${flavour}

🎨 *Theme / Design:* ${theme || "Not specified"}

📝 *Special Requirements:*
${message || "None"}

Please contact me regarding my custom cake request.`;

        
        // Open WhatsApp
        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");


        // Close modal
        customModal.classList.remove("active");
        document.body.style.overflow = "";

        // Reset form
        customForm.reset();

    });

}