<template>
  <div class="checkout-page">
    <div class="container checkout-container">
      <h1 class="page-title">Shopping Cart</h1>
      
      <div class="checkout-layout">
        <div class="checkout-main">
          <div class="cart-item-card">
            <div class="item-info">
              <div class="item-thumb">
                <img :src="cartItem.image" :alt="cartItem.title" />
              </div>
              <div class="item-text">
                <h4 class="item-title">{{ cartItem.title }}</h4>
                <p class="item-meta">{{ cartItem.type }} • {{ cartItem.count }}</p>
              </div>
            </div>
            <div class="item-price-col">
              <span class="price-text">${{ cartItem.price }}</span>
              <button class="remove-btn">
                <i class="bi bi-trash3"></i> Remove
              </button>
            </div>
          </div>

          <div class="discount-card">
            <label class="discount-label">DISCOUNT CODE</label>
            <div class="discount-input-row">
              <input type="text" placeholder="Enter code" class="discount-input" />
              <button class="apply-btn">APPLY</button>
            </div>
          </div>
        </div>

        <div class="order-summary-card">
          <h3 class="summary-title">ORDER SUMMARY</h3>
          <div class="summary-row">
            <span class="summary-label">Subtotal</span>
            <span class="summary-value">${{ subtotal }}</span>
          </div>
          <hr class="summary-divider" />
          <div class="summary-total">
            <span class="total-label">Total</span>
            <span class="total-value">${{ total }}</span>
          </div>
          <button class="pay-btn">
            <i class="bi bi-credit-card-2-front me-2"></i> PAY NOW WITH CARD
          </button>
          <p class="ssl-note"><i class="bi bi-lock-fill"></i> Secure 256-bit SSL encryption</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

definePageMeta({
  layout: 'dashboard'
})



const cartItem = {
  title: "August 2018 Test — Texas",
  type: "Practice Exam",
  count: "1 item",
  price: "1.00",
  image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=100"
};
const subtotal = "1.00";
const total = "1.00";
</script>

<style scoped>
.checkout-page { 
  background-color: var(--bg-page); 
  min-height: 100vh; 
  color: var(--new-text-primary); 
  padding: 40px 20px; 
  font-family: var(--font-family);
}
.checkout-container { max-width: 1000px; }
.page-title { font-size: var(--font-size-3xl); margin-bottom: 30px; font-weight: 700; }

.checkout-layout { display: grid; grid-template-columns: 1fr 340px; gap: 30px; align-items: start; }

/* Item Card */
.cart-item-card { 
  background: var(--card-bg); 
  border: 1px solid var(--border-primary); 
  border-radius: var(--border-radius-lg); 
  padding: 20px; 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
}
.item-info { display: flex; gap: 15px; align-items: center; }
.item-thumb { width: 60px; height: 60px; border-radius: var(--border-radius-sm); overflow: hidden; }
.item-thumb img { width: 100%; height: 100%; object-fit: cover; }
.item-title { font-size: var(--font-size-md); margin: 0; font-weight: 600; }
.item-meta { color: var(--new-text-muted); font-size: var(--font-size-sm); margin: 0; }
.item-price-col { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
.price-text { font-size: var(--font-size-lg); font-weight: 700; }
.remove-btn { 
  background: none; 
  border: none; 
  color: var(--color-danger); 
  font-size: var(--font-size-xs); 
  cursor: pointer; 
  transition: var(--transition-base);
}
.remove-btn:hover { opacity: 0.8; }

/* Discount Card */
.discount-card { 
  background: var(--card-bg); 
  border: 1px solid var(--border-primary); 
  border-radius: var(--border-radius-lg); 
  padding: 20px; 
  margin-top: 20px; 
}
.discount-label { font-size: var(--font-size-xs); color: var(--new-text-muted); display: block; margin-bottom: 10px; font-weight: 700; }
.discount-input-row { display: flex; gap: 10px; }
.discount-input { 
  background: var(--bg-secondary); 
  border: 1px solid var(--border-primary); 
  border-radius: 999px; 
  padding: 10px 18px; 
  color: var(--new-text-primary); 
  flex-grow: 1; 
}
.apply-btn { 
  background: var(--primary-gradient); 
  border: none; 
  border-radius: 999px; 
  padding: 0 25px; 
  color: white; 
  font-weight: 700; 
  cursor: pointer; 
}

/* Summary Sidebar */
.order-summary-card { 
  background: var(--card-bg); 
  border: 1px solid var(--border-primary); 
  border-radius: var(--border-radius-lg); 
  padding: 24px; 
}
.summary-title { font-size: var(--font-size-sm); margin-bottom: 20px; font-weight: 700; letter-spacing: 0.5px; }
.summary-row, .summary-total { display: flex; justify-content: space-between; margin-bottom: 15px; }
.summary-total { font-size: var(--font-size-xl); font-weight: 700; }
.summary-divider { border: 0; border-top: 1px solid var(--border-primary); margin: 20px 0; }
.pay-btn { 
  width: 100%; 
  background: var(--primary-gradient); 
  border: none; 
  padding: 14px; 
  border-radius: 999px; 
  color: white; 
  font-weight: 700; 
  cursor: pointer; 
  transition: var(--transition-base);
}
.pay-btn:hover { opacity: 0.9; }
.ssl-note { text-align: center; font-size: var(--font-size-xs); color: var(--new-text-muted); margin: 15px 0 0 0; }
</style>