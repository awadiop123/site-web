/***********************
 *      VARIABLES
 ***********************/
let cart = [];
const cartBox = document.getElementById("cartBox");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

/***********************
 *   OUVRIR / FERMER PANIER
 ***********************/
function toggleCart() {
    cartBox.classList.toggle("open");
}

/***********************
 *   AJOUTER AU PANIER
 ***********************/
document.querySelectorAll(".addCart").forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".product-card");

        const name = card.querySelector("h5").innerText;
        const priceText = card.querySelector(".fw-bold").innerText;

        // Nettoyage du prix
        const price = parseInt(priceText.replace(/FCFA/g, "").replace(/\./g, "").trim());

        cart.push({ name, price });

        updateCart();
    });
});

/***********************
 *   METTRE À JOUR PANIER
 ***********************/
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, i) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <strong>${item.name}</strong><br>
                ${item.price.toLocaleString()} FCFA
                <br>
                <button class="btn btn-danger btn-sm mt-2" onclick="removeItem(${i})">Supprimer</button>
            </div>
        `;
    });

    // 🟢 TOTAL AFFICHÉ DANS LE PANIER
    totalPrice.innerText = total.toLocaleString();

    // Nombre d’articles dans navbar
    cartCount.innerText = cart.length;
}

/***********************
 *   SUPPRIMER UN PRODUIT
 ***********************/
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

/***********************
 *   VIDER LE PANIER
 ***********************/
function clearCart() {
    cart = [];
    updateCart();
}

/***********************
 *   COMMANDER SUR WHATSAPP
 ***********************/
function commanderWhatsapp() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    const numero = "221771258744";  // <----- Mets ton numéro ici !

    let message = "Bonjour, je souhaite commander :\n\n";

    cart.forEach(item => {
        message += `• ${item.name} - ${item.price.toLocaleString()} FCFA\n`;
    });

    message += `\nTOTAL : ${totalPrice.innerText} FCFA\n\nMerci !`;

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}




