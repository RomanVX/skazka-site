// Корзина в localStorage + подтверждение 18+. Без внешних библиотек.
const PRODUCT = { id: "NST-11", name: "Набор «Ночная сказка»: шопер + Amaretto Lube 100 мл + Hybrid Lube 100 мл", price: {{PRICE}} };
const DELIVERY_PRICE = {{DELIVERY_PRICE}};
const PAYMENT_ENABLED = {{PAYMENT_ENABLED}};
const rub = n => n.toLocaleString("ru-RU") + " ₽";
const getQty = () => Math.max(0, parseInt(localStorage.getItem("qty") || "0", 10));
const setQty = q => { localStorage.setItem("qty", Math.max(0, Math.min(10, q))); render(); };

function render() {
  const q = getQty();
  const c = document.getElementById("cart-count"); if (c) c.textContent = q ? "(" + q + ")" : "";
  const box = document.getElementById("cart"); if (!box) return;
  const empty = document.getElementById("cart-empty"), form = document.getElementById("checkout");
  empty.hidden = q > 0; box.hidden = form.hidden = q === 0;
  document.getElementById("c-name").textContent = PRODUCT.name;
  document.getElementById("c-price").textContent = rub(PRODUCT.price);
  document.getElementById("c-qty").value = q;
  document.getElementById("c-sum").textContent = rub(PRODUCT.price * q);
  document.getElementById("c-del").textContent = DELIVERY_PRICE ? rub(DELIVERY_PRICE) : "бесплатно";
  document.getElementById("c-total").textContent = rub(PRODUCT.price * q + DELIVERY_PRICE);
}

document.addEventListener("DOMContentLoaded", () => {
  const age = document.getElementById("age");
  if (localStorage.getItem("age18") !== "1") age.hidden = false;
  document.getElementById("age-yes").onclick = () => { localStorage.setItem("age18", "1"); age.hidden = true; };

  const add = document.getElementById("add");
  if (add) add.onclick = () => { setQty(getQty() + 1); add.textContent = "Добавлено — перейти в корзину"; add.onclick = () => location.href = "/cart.html"; };

  const qty = document.getElementById("c-qty");
  if (qty) qty.onchange = () => setQty(parseInt(qty.value || "0", 10));
  const del = document.getElementById("c-remove");
  if (del) del.onclick = () => setQty(0);

  const form = document.getElementById("checkout");
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const msg = document.getElementById("pay-msg");
    msg.hidden = false;
    if (!PAYMENT_ENABLED) {
      msg.innerHTML = "Онлайн-оплата картой сейчас подключается. Пока набор можно купить на <a href='{{WB_URL}}' target='_blank' rel='noopener'>Wildberries</a>.";
      return;
    }
    // TODO: после подключения эквайринга — создать заказ и перейти на платёжную страницу Альфа-Банка
  };
  render();
});
