document.getElementById("productForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const newProduct = {
        id: Date.now(),  
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        desc: document.getElementById("desc").value
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    window.location.href = "index.html";
});

