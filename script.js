let cart = [];


// ==============================
// TAMBAH PRODUK KE KERANJANG
// ==============================

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    openCart();
}


// ==============================
// UPDATE KERANJANG
// ==============================

function updateCart() {

    const cartCount = document.getElementById("cart-count");

    const cartItems = document.getElementById("cart-items");

    const cartTotal = document.getElementById("cart-total");


    cartCount.textContent = cart.length;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p>Keranjang masih kosong.</p>
        `;

        cartTotal.textContent = "Rp0";

        return;
    }


    let total = 0;


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        total += item.price;


        const product = document.createElement("div");

        product.style.marginBottom = "20px";

        product.innerHTML = `
            <div style="
                display:flex;
                justify-content:space-between;
                gap:10px;
            ">

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <p style="
                        color:#aaa;
                        margin-top:5px;
                    ">
                        ${formatRupiah(item.price)}
                    </p>

                </div>

                <button
                    onclick="removeItem(${index})"
                    style="
                        background:none;
                        border:none;
                        color:#ff5555;
                        cursor:pointer;
                    "
                >
                    Hapus
                </button>

            </div>
        `;

        cartItems.appendChild(product);

    });


    cartTotal.textContent = formatRupiah(total);
}


// ==============================
// HAPUS PRODUK
// ==============================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}


// ==============================
// FORMAT RUPIAH
// ==============================

function formatRupiah(number) {

    return new Intl.NumberFormat(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }
    ).format(number);
}


// ==============================
// BUKA KERANJANG
// ==============================

function openCart() {

    document
        .getElementById("cart")
        .classList.add("open");
}


// ==============================
// TUTUP KERANJANG
// ==============================

function closeCart() {

    document
        .getElementById("cart")
        .classList.remove("open");
}


// ==============================
// CHECKOUT
// ==============================

function checkout() {

    if (cart.length === 0) {

        alert("Keranjang masih kosong!");

        return;
    }


    alert(
        "Terima kasih! Pesanan kamu sedang diproses."
    );

}


// ==============================
// SEARCH
// ==============================

function searchProduct() {

    const keyword = prompt(
        "Cari produk:"
    );

    if (keyword) {

        alert(
            "Kamu mencari: " + keyword
        );

    }

}


// ==============================
// CONTACT
// ==============================

function contactUs() {

    window.open(
        "https://wa.me/6282399127204?text=Halo%20saya%20ingin%20pesan%20....",
        "_blank"
    );

}