const API_URL = "https://6b2511a1b0d81f3ce2a0bc19.mockapi.io/products";

const form = document.getElementById("product-form");
const priceInput = document.getElementById("price");
const nameInput = document.getElementById("name");
const productList = document.getElementById("product-list");
const totalValueEl = document.getElementById("total-value");

let totalValue = 0;

window.addEventListener("DOMContentLoaded", () => {
  axios
    .get(API_URL)
    .then((res) => {
      res.data.forEach((product) => {
        showProductOnScreen(product);
      });
    })
    .catch((err) => console.error("Error loading products:", err));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const productDetails = {
    price: Number(priceInput.value),
    name: nameInput.value.trim(),
  };

  axios
    .post(API_URL, productDetails)
    .then((res) => {
      showProductOnScreen(res.data);
      form.reset();
    })
    .catch((err) => console.error("Error adding product:", err));
});

function showProductOnScreen(product) {
  const li = document.createElement("li");
  li.textContent = `${product.price} - ${product.name} `;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete Product";

  deleteBtn.addEventListener("click", () => {
    axios
      .delete(`${API_URL}/${product.id}`)
      .then(() => {
        productList.removeChild(li);
        updateTotal(-Number(product.price));
      })
      .catch((err) => console.error("Error deleting product:", err));
  });

  li.appendChild(deleteBtn);
  productList.appendChild(li);

  updateTotal(Number(product.price));
}

function updateTotal(amount) {
  totalValue += amount;
  totalValueEl.textContent = totalValue;
}