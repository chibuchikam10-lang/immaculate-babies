/* ==========================================================================
   IMMACULATE BABIES - CHECKOUT VALIDATION & ORDER SIMULATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const summaryBox = document.getElementById("checkoutSummaryItems");
  const form = document.getElementById("checkoutForm");
  if (!summaryBox || !form) return;

  const cart = StoreState.getCart();
  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  const { subtotal, deliveryFee, total } = StoreState.getCartTotals(0);

  summaryBox.innerHTML = cart.map(item => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.65rem 0; border-bottom:1px solid var(--border-color); font-size:0.92rem;">
      <div>
        <strong>${item.name}</strong>
        <div style="color:var(--text-secondary); font-size:0.82rem;">Qty: ${item.qty} • ${item.size} • ${item.color}</div>
      </div>
      <strong>${formatNaira(item.price * item.qty)}</strong>
    </div>
  `).join("");

  document.getElementById("checkoutSubtotal").textContent = formatNaira(subtotal);
  document.getElementById("checkoutDelivery").textContent = deliveryFee === 0 ? "FREE" : formatNaira(deliveryFee);
  document.getElementById("checkoutTotal").textContent = formatNaira(total);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    const fullName = document.getElementById("custName");
    const email = document.getElementById("custEmail");
    const phone = document.getElementById("custPhone");
    const address = document.getElementById("custAddress");
    const city = document.getElementById("custCity");
    const state = document.getElementById("custState");

    const validateField = (input, condition) => {
      const err = input.parentElement.querySelector(".error-msg");
      if (!condition) {
        input.style.borderColor = "var(--accent-danger)";
        if (err) err.style.display = "block";
        isValid = false;
      } else {
        input.style.borderColor = "var(--border-color)";
        if (err) err.style.display = "none";
      }
    };

    validateField(fullName, fullName.value.trim().length >= 3);
    validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    validateField(phone, phone.value.trim().length >= 8);
    validateField(address, address.value.trim().length >= 5);
    validateField(city, city.value.trim().length >= 2);
    validateField(state, state.value.trim() !== "");

    if (!isValid) {
      showToast("Please complete all required fields properly.");
      return;
    }

    // Generate Simulated Order Reference
    const orderRef = "IB-" + Math.floor(100000 + Math.random() * 900000);
    StoreState.clearCart();

    document.getElementById("checkoutPageWrapper").innerHTML = `
      <div class="empty-state" style="max-width:640px; margin:2rem auto;">
        <div style="width:64px; height:64px; border-radius:50%; background:var(--accent-success); color:#FFF; display:grid; place-items:center; font-size:1.75rem; margin:0 auto 1.25rem;">✓</div>
        <h3>Order Confirmed! (${orderRef})</h3>
        <p style="color:var(--text-secondary); margin:0.75rem 0 1.25rem;">
          Thank you, <strong>${fullName.value.trim()}</strong>! Your simulated order has been recorded for delivery to <strong>${address.value.trim()}, ${city.value.trim()}, ${state.value}</strong>.
        </p>
        <p style="font-size:0.85rem; color:var(--text-muted); background:var(--bg-tertiary); padding:0.75rem; border-radius:var(--radius-sm); margin-bottom:1.5rem;">
          Note: This is a frontend demonstration store. No real payment charge was processed. A confirmation summary has been generated for <strong>${email.value.trim()}</strong>.
        </p>
        <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
  });
});