/* =========================
   ADD PRODUCT TO CART
========================= */

function addToBag(name, price, image){

    // Get existing cart
    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    // Product object
    let product = {
        name: name,
        price: price,
        image: image,
        quantity: 1,
        size: "S"
    };

    // Check existing product
    let existingProduct =
        cart.find(item => item.name === name);

    if(existingProduct){

        existingProduct.quantity += 1;

    } else {

        cart.push(product);
    }

    // Save cart
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Product Added To Cart");

    console.log(cart);
}


// async function addToBag(name, price, image) {

//     let product = {

//         name: name,
//         price: price,
//         image: image,
//         quantity: 1,
//         size: "S"
//     };

//     try {

//         let response = await fetch(
//             "http://localhost:8081/cart",
//             {
//                 method: "POST",

//                 headers: {
//                     "Content-Type": "application/json"
//                 },

//                 body: JSON.stringify(product)
//             }
//         );

//         let data = await response.json();

//         console.log(data);

//         alert("Product Saved To Database");

//     } catch(error) {

//         console.log(error);

//         alert("Backend Error");
//     }
// }







   fetch("http://localhost:8081/cart")

    app.listen(8081, () => {

        console.log("Server Running On Port 8081");
    });




//    function generateBill(){

//        try {

//            let cart =
//               JSON.parse(localStorage.getItem("cart")) || [];

//            if(cart.length === 0){

//                alert("Cart Is Empty");

//                return;
//            }

//            let bill =
//                "========= SHOP BILL =========\n\n";

//            let total = 0;

//            cart.forEach((item) => {
//                bill +=
//                    "Product : " + item.name + "\n" +
//                    "Price   : ₹" + item.price + "\n" +
//                    "Size    : " + item.size + "\n" +
//                    "Qty     : " + item.quantity + "\n\n";

//                total += item.price * item.quantity;
//            });
//            bill +=
//                "=============================\n";

//            bill +=
//                "TOTAL : ₹" + total;

//            alert(bill);

          


//      } catch(error){

//            console.log(error);

//           alert("Error Generating Bill");
//       }
//   }



/* =========================
   CLEAR BILL
========================= */

function clearBill(){

    localStorage.removeItem("cart");

    alert("Cart Cleared");

    location.reload();
}


/* =========================
   SUBSCRIBE EMAIL
========================= */

async function subscribeEmail(){

    let email =
        document.getElementById("email").value;

    if(email === ""){

        alert("Please enter email");

        return;
    }

    try {

        let response = await fetch(
            "http://localhost:8081/api/newsletter",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email
                })
            }
        );

        if(response.ok){

            alert("Email Subscribed Successfully");

            document.getElementById("email").value = "";
        }

    } catch(error){

        console.log(error);

        alert("Backend Not Running");
    }
}



const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   NEWSLETTER API
========================= */

app.post("/api/newsletter", (req, res) => {

    const { email } = req.body;

    console.log("Subscribed Email:", email);

    res.json({
        success: true,
        message: "Email Saved"
    });
});





const emailInput = document.getElementById("email");
const signupBtn = document.getElementById("signupBtn");
const message = document.getElementById("message");

signupBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();

    if (email === "") {
        message.textContent = "Please enter your email address.";
        message.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    message.textContent = "Thank you for subscribing!";
    message.style.color = "green";

    emailInput.value = "";
});




  /* =========================
     MYSQL CONNECTION
  ========================= */

  const db = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "Rakesh@258369",
      database: "ecommerce_cart"
  });


  db.connect((err) => {

      if(err){
          console.log("MySQL Connection Failed");
          console.log(err);
      } else {
          console.log("MySQL Connected");
      }
  });







