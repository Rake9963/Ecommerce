async function addToBag(name, price, image) {

    // Product object
    let product = {

        name: name,
        price: price,
        image: image,
        quantity: 1,
        size: "S"
    };

    /* =========================
       SAVE IN LOCAL STORAGE
    ========================= */

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct =
        cart.find(item => item.name === name);

    if(existingProduct){

        existingProduct.quantity += 1;

    } else {

        cart.push(product);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    /* =========================
       SAVE IN DATABASE
    ========================= */

    try {

        let response = await fetch(
            "http://localhost:8081/cart",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(product)
            }
        );

        let data = await response.json();

        console.log(data);

        alert("Product Added To Cart");

    } catch(error) {

        console.log(error);

        alert("Backend Error");
    }
}





function displayCart(){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let container =
        document.getElementById("cart-container");

    let totalElement =
        document.getElementById("total");

    container.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        container.innerHTML =
            "<h2>Cart Is Empty</h2>";

        totalElement.innerHTML =
            "Total: ₹0";

        return;
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        container.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="120">

            <h2>${item.name}</h2>

            <p>Price: ₹${item.price}</p>

            <p>Size: ${item.size}</p>

            <p>Quantity: ${item.quantity}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>

        `;
    });

    totalElement.innerHTML =
        "Total: ₹" + total;
}





function removeItem(index){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}





function generateBill(){

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){

        alert("Cart Is Empty");

        return;
    }

    let bill =
        "========= SHOP BILL =========\n\n";

    let total = 0;

    cart.forEach((item) => {

        bill +=
            "Product : " + item.name + "\n" +
            "Price   : ₹" + item.price + "\n" +
            "Size    : " + item.size + "\n" +
            "Qty     : " + item.quantity + "\n\n";

        total += item.price * item.quantity;
    });

    bill +=
        "=============================\n";

    bill +=
        "TOTAL : ₹" + total;

    alert(bill);
}


displayCart();