const cart = JSON.parse(localStorage.getItem("cart") || "[]");

let total = 0;

cart.forEach(i => {
  total += i.price;
  document.getElementById("list").innerHTML +=
    `<div>${i.name} - ₹${i.price}</div>`;
});

document.getElementById("total").innerText =
  "Total: ₹" + total.toFixed(2);