const urlParams = new URLSearchParams(window.location.search);
const productId = Number(urlParams.get("id"));

let products = JSON.parse(localStorage.getItem("products")) || [];

let product = products.find(p => p.id === productId);

if (!product) {
    alert("Product not found!");
    window.location.href = "index.html";
}
document.getElementById("name").value = product.name;
document.getElementById("category").value = product.category;
document.getElementById("price").value = product.price;
document.getElementById("desc").value = product.desc;

document.getElementById("updateForm").addEventListener("submit", function(e) {
    e.preventDefault();

    product.name = document.getElementById("name").value;
    product.category = document.getElementById("category").value;
    product.price = Number(document.getElementById("price").value);
    product.desc = document.getElementById("desc").value;

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product updated!");
    window.location.href = "index.html";
});

