// 1. VARIABLES

let cartItems = [];
let wishlistItems = [];
let currentSlide = 0;
let selectedProduct = null;


// 2. IMAGE SLIDESHOW

let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");


function showSlide(number) {

    for (let i = 0; i < slides.length; i++) {

        slides[i].classList.remove("active");
        dots[i].classList.remove("active");

    }

    slides[number].classList.add("active");
    dots[number].classList.add("active");

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

}


document.getElementById("nextButton").addEventListener("click", nextSlide);

document.getElementById("previousButton").addEventListener("click", previousSlide);


for (let i = 0; i < dots.length; i++) {

    dots[i].addEventListener("click", function() {

        currentSlide = i;
        showSlide(currentSlide);

    });

}


if (slides.length > 0) {

    showSlide(currentSlide);

    setInterval(nextSlide, 4000);

}

// 3. NAVIGATION DRAWER

let menuButton = document.getElementById("menuButton");
let closeDrawer = document.getElementById("closeDrawer");
let navigationDrawer = document.getElementById("navigationDrawer");


menuButton.addEventListener("click", function() {

    navigationDrawer.classList.add("active");

});


closeDrawer.addEventListener("click", function() {

    navigationDrawer.classList.remove("active");

});


let drawerLinks = navigationDrawer.querySelectorAll("a");


for (let i = 0; i < drawerLinks.length; i++) {

    drawerLinks[i].addEventListener("click", function() {

        navigationDrawer.classList.remove("active");

    });

}


document.getElementById("logoutButton").addEventListener("click", function() {

    alert("You have been logged out.");

    navigationDrawer.classList.remove("active");

});


// 4. PRODUCT SEARCH AND FILTERING


let searchInput = document.getElementById("searchInput");

let searchButton = document.getElementById("searchButton");

let categoryFilter = document.getElementById("categoryFilter");

let priceFilter = document.getElementById("priceFilter");

let brandFilter = document.getElementById("brandFilter");

let ratingFilter = document.getElementById("ratingFilter");

let filterButton = document.getElementById("filterButton");


function filterProducts() {

    let searchValue = searchInput.value.toLowerCase();

    let category = categoryFilter.value;

    let maximumPrice = priceFilter.value;

    let brand = brandFilter.value;

    let rating = ratingFilter.value;

    let products = document.querySelectorAll(".product-card");


    for (let i = 0; i < products.length; i++) {

        let productName = products[i].getAttribute("data-name").toLowerCase();

        let productCategory = products[i].getAttribute("data-category");

        let productPrice = parseInt(products[i].getAttribute("data-price"));

        let productBrand = products[i].getAttribute("data-brand");

        let productRating = parseInt(products[i].getAttribute("data-rating"));

        let showProduct = true;


        // Search condition

        if (productName.includes(searchValue) == false) {

            showProduct = false;

        }


        // Category condition

        if (category != "all" && productCategory != category) {

            showProduct = false;

        }


        // Price condition

        if (maximumPrice != "" && productPrice > parseInt(maximumPrice)) {

            showProduct = false;

        }


        // Brand condition

        if (brand != "all" && productBrand != brand) {

            showProduct = false;

        }


        // Rating condition

        if (rating != "all" && productRating < parseInt(rating)) {

            showProduct = false;

        }


        // Display product

        if (showProduct == true) {

            products[i].style.display = "block";

        } else {

            products[i].style.display = "none";

        }

    }

}


// Search button

searchButton.addEventListener("click", filterProducts);


// Search while typing

searchInput.addEventListener("keyup", filterProducts);


// Apply filters

filterButton.addEventListener("click", filterProducts);


// Clear all filters

document.getElementById("clearFilterButton").addEventListener("click", function() {

    categoryFilter.value = "all";

    priceFilter.value = "";

    brandFilter.value = "all";

    ratingFilter.value = "all";

    searchInput.value = "";

    filterProducts();

});


// ==========================================
// 5. ADD TO CART
// ==========================================


function addProductToCart(product, quantity) {

    let found = false;


    // Check if product is already existingg

    for (let i = 0; i < cartItems.length; i++) {

        if (cartItems[i].name == product.name) {

            cartItems[i].quantity += quantity;

            found = true;

            break;

        }

    }

    // product not found so  new product using object

    if (found == false) {

        let newProduct = {

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: quantity

        };

        cartItems.push(newProduct);

    }

    displayCart();

    alert("Product added to cart!");

}


// Add to cart buttons

let addButtons = document.querySelectorAll(".addToCartButton");


for (let i = 0; i < addButtons.length; i++) {

    addButtons[i].addEventListener("click", function() {

        let card = this.parentElement;              

        let product = {

            name: card.getAttribute("data-name"),

            price: parseInt(card.getAttribute("data-price")),

            image: card.querySelector("img").src

        };

        addProductToCart(product, 1);

    });

}


// 6. DISPLAY SHOPPING CART

function displayCart() {

    let cartContainer = document.getElementById("cartItems");

    let cartCount = document.getElementById("cartCount");

    let totalBill = document.getElementById("totalBill");

    let total = 0;

    let count = 0;


    cartContainer.innerHTML = "";  


    if (cartItems.length == 0) {

        cartContainer.innerHTML = "<p>Your cart is currently empty.</p>";

    }


    for (let i = 0; i < cartItems.length; i++) {

        let item = cartItems[i];

        let subtotal = item.price * item.quantity;

        total = total + subtotal;

        count = count + item.quantity;


        cartContainer.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div>

                    <h3>${item.name}</h3>

                    <p>Price: Rs. ${item.price}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <p>Subtotal: Rs. ${subtotal}</p>

                </div>

                <div>

                    <button class="increaseButton" data-index="${i}">+</button>

                    <button class="decreaseButton" data-index="${i}">-</button>

                    <button class="removeButton" data-index="${i}">Remove</button>

                </div>

            </div>

        `;

    }

    totalBill.innerHTML = total;

    // Increase quantity

    let increaseButtons = document.querySelectorAll(".increaseButton");


    for (let i = 0; i < increaseButtons.length; i++) {

        increaseButtons[i].addEventListener("click", function() {

            let index = parseInt(this.getAttribute("data-index"));

            cartItems[index].quantity++;

            displayCart();

        });

    }


    // Decrease quantity

    let decreaseButtons = document.querySelectorAll(".decreaseButton");


    for (let i = 0; i < decreaseButtons.length; i++) {

        decreaseButtons[i].addEventListener("click", function() {

            let index = parseInt(this.getAttribute("data-index"));

            if (cartItems[index].quantity > 1) {

                cartItems[index].quantity--;

            }

            displayCart();

        });

    }


    // Remove product

    let removeButtons = document.querySelectorAll(".removeButton");


    for (let i = 0; i < removeButtons.length; i++) {

        removeButtons[i].addEventListener("click", function() {

            let index = parseInt(this.getAttribute("data-index"));

            cartItems.splice(index, 1);

            displayCart();

        });

    }

}


// Clear cart

document.getElementById("clearCartButton").addEventListener("click", function() {

    cartItems = [];

    displayCart();

});


// ==========================================
// 7. PRODUCT DETAILS
// ==========================================


let detailButtons = document.querySelectorAll(".detailsButton");

let detailSection = document.getElementById("productDetails");


for (let i = 0; i < detailButtons.length; i++) {

    detailButtons[i].addEventListener("click", function() {

        let card = this.parentElement;


        selectedProduct = {

            name: card.getAttribute("data-name"),

            price: parseInt(card.getAttribute("data-price")),

            image: card.querySelector("img").src

        };


        document.getElementById("detailImage").src = selectedProduct.image;

        document.getElementById("detailName").innerHTML = selectedProduct.name;

        document.getElementById("detailDescription").innerHTML =
            "Explore this quality product from ShopEase. Enjoy shopping with us!";

        document.getElementById("detailPrice").innerHTML =
            "Price: Rs. " + selectedProduct.price;


        document.getElementById("detailQuantity").value = 1;

        detailSection.classList.add("active");

    });

}


// Add product from details

document.getElementById("detailAddToCart").addEventListener("click", function() {

    if (selectedProduct != null) {

        let quantity = parseInt(document.getElementById("detailQuantity").value);

        if (Number.isInteger(quantity) && quantity > 0) {

            addProductToCart(selectedProduct, quantity);

            detailSection.classList.remove("active");

        } else {

            alert("Please enter a valid quantity.");

        }

    }

});


// Close details

document.getElementById("closeDetails").addEventListener("click", function() {

    detailSection.classList.remove("active");

});

// 8. WISHLIST


let wishlistButtons = document.querySelectorAll(".wishlistButton");


function updateWishlistButtons() {

    for (let i = 0; i < wishlistButtons.length; i++) {

        let card = wishlistButtons[i].parentElement;

        let productName = card.getAttribute("data-name");

        let found = false;


        for (let j = 0; j < wishlistItems.length; j++) {

            if (wishlistItems[j].name == productName) {

                found = true;

            }

        }


        if (found == true) {

            wishlistButtons[i].innerHTML = "Remove from Wishlist";

        } else {

            wishlistButtons[i].innerHTML = "Add to Wishlist";

        }

    }

}


// Add or remove wishlist products

for (let i = 0; i < wishlistButtons.length; i++) {

    wishlistButtons[i].addEventListener("click", function() {

        let card = this.parentElement;

        let productName = card.getAttribute("data-name");

        let foundIndex = -1;


        for (let j = 0; j < wishlistItems.length; j++) {

            if (wishlistItems[j].name == productName) {

                foundIndex = j;

                break;

            }

        }


        if (foundIndex == -1) {

            let product = {

                name: productName,

                price: parseInt(card.getAttribute("data-price")),

                image: card.querySelector("img").src

            };

            wishlistItems.push(product);

        } else {

            wishlistItems.splice(foundIndex, 1);

        }


        displayWishlist();

    });

}


// Display wishlist

function displayWishlist() {

    let wishlistContainer = document.getElementById("wishlistItems");

    wishlistContainer.innerHTML = "";


    if (wishlistItems.length == 0) {

        wishlistContainer.innerHTML = "<p>Your wishlist is currently empty.</p>";

    }


    for (let i = 0; i < wishlistItems.length; i++) {

        let item = wishlistItems[i];


        wishlistContainer.innerHTML += `

            <div class="wishlist-item">

                <img src="${item.image}" alt="${item.name}">

                <h3>${item.name}</h3>

                <p>Price: Rs. ${item.price}</p>

                <button class="removeWishlistButton" data-index="${i}">
                    Remove
                </button>

            </div>

        `;

    }


    let removeButtons = document.querySelectorAll(".removeWishlistButton");


    for (let i = 0; i < removeButtons.length; i++) {

        removeButtons[i].addEventListener("click", function() {

            let index = parseInt(this.getAttribute("data-index"));

            wishlistItems.splice(index, 1);

            displayWishlist();

        });

    }


    updateWishlistButtons();

}


// ==========================================
// 9. LOGIN FORM VALIDATION
// ==========================================


let loginForm = document.getElementById("loginForm");


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();


    let email = document.getElementById("loginEmail").value;

    let password = document.getElementById("loginPassword").value;


    if (email == "" || password == "") {

        alert("Please fill all login fields.");

    } else if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

    } else {

        document.getElementById("formMessage").innerHTML =
            "Login form submitted successfully!";

        loginForm.reset();

    }

});


// ==========================================
// 10. SIGNUP FORM VALIDATION
// ==========================================


let signupForm = document.getElementById("signupForm");


signupForm.addEventListener("submit", function(event) {

    event.preventDefault();


    let name = document.getElementById("signupName").value;

    let email = document.getElementById("signupEmail").value;

    let password = document.getElementById("signupPassword").value;


    if (name == "" || email == "" || password == "") {

        alert("Please fill all signup fields.");

    } else if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

    } else {

        document.getElementById("formMessage").innerHTML =
            "Account created successfully!";

        signupForm.reset();

    }

});


// ==========================================
// 11. CATEGORY SELECTION
// ==========================================


let categoryCards = document.querySelectorAll(".category-card");


for (let i = 0; i < categoryCards.length; i++) {

    categoryCards[i].addEventListener("click", function() {

        let categoryName = this.querySelector("h3").innerHTML;

        let categoryValue = "";


        if (categoryName == "Electronics") {

            categoryValue = "electronics";

        } else if (categoryName == "Clothing") {

            categoryValue = "clothing";

        } else if (categoryName == "Shoes") {

            categoryValue = "shoes";

        } else if (categoryName == "Accessories") {

            categoryValue = "accessories";

        } else if (categoryName == "Home Appliances") {

            categoryValue = "home";

        }


        categoryFilter.value = categoryValue;

        filterProducts();

        document.getElementById("products").scrollIntoView();

    });

}


// ==========================================
// 12. INITIAL DISPLAY
// ==========================================


displayCart();

displayWishlist();
