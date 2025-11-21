const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const likeButtons = document.querySelectorAll(".fa-heart");
const totalPrice = document.querySelector(".total");

function updateTotal() {
  const products = document.querySelectorAll(".card");
  let total = 0;

  products.forEach(product => {
    if (product.parentElement.style.display !== "none") {
      const quantity = parseInt(product.querySelector(".quantity").textContent);
      const unitPriceText = product.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(unitPriceText.replace(" $", ""));
      total += quantity * unitPrice;
    }
  });

  totalPrice.textContent = total + " $";
}

plusButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

minusButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.parentElement.querySelector(".quantity");
    const currentQty = parseInt(quantitySpan.textContent);
    if (currentQty > 0) {
      quantitySpan.textContent = currentQty - 1;
      updateTotal();
    }
  });
});

deleteButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    const cardContainer = btn.closest(".card").parentElement;
    const quantitySpan = cardContainer.querySelector(".quantity");
    quantitySpan.textContent = 0;
    cardContainer.style.display = "none";
    updateTotal();
  });
});

likeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
})