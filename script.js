// Search Product
function searchProduct() {

    let text = document.getElementById("search").value.toLowerCase();

    if(text=="")
    {
        alert("Please enter a product name.");
    }
    else
    {
        alert("Searching for : " + text);
    }

}


// Add To Cart

function addToCart(name,price,image)
{

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({

        name:name,
        price:price,
        image:image

    });

    localStorage.setItem("cart",JSON.stringify(cart));

    alert(name + " Added To Cart Successfully.");

}


// Buy Now

function buyNow(name,price,image)
{

    let cart = [];

    cart.push({

        name:name,
        price:price,
        image:image

    });

    localStorage.setItem("cart",JSON.stringify(cart));

    window.location.href="checkout.html";

}



// Display Cart

function displayCart()
{

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let table = document.getElementById("cartTable");

    if(table==null)
    return;

    table.innerHTML="";

    table.innerHTML +=

    "<tr><th>Image</th><th>Product</th><th>Price</th><th>Remove</th></tr>";

    let total=0;

    for(let i=0;i<cart.length;i++)
    {

        total += cart[i].price;

        table.innerHTML +=

        "<tr>" +

        "<td><img src='"+cart[i].image+"' width='70'></td>" +

        "<td>"+cart[i].name+"</td>" +

        "<td>₹"+cart[i].price+"</td>" +

        "<td><button onclick='removeItem("+i+")'>Remove</button></td>" +

        "</tr>";

    }

    table.innerHTML +=

    "<tr>" +

    "<td colspan='2'><b>Total</b></td>" +

    "<td colspan='2'><b>₹"+total+"</b></td>" +

    "</tr>";

}



// Remove Item

function removeItem(index)
{

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}



// Place Order

function placeOrder()
{

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    window.location.href="track.html";

}



// Login

function login()
{

    alert("Login Successful!");

    window.location.href="index.html";

}



// Register

function register()
{

    let p=document.getElementById("password").value;

    let cp=document.getElementById("confirmPassword").value;

    if(p!=cp)
    {
        alert("Password Does Not Match");
        return;
    }

    alert("Registration Successful!");

    window.location.href="login.html";

}



// Contact

function sendMessage()
{

    alert("Message Sent Successfully!");

}



// Track Order

function showOrder()
{

    document.getElementById("orderStatus").style.display="block";

}