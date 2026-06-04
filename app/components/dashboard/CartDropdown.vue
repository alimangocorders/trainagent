<template>
  <div class="cart-dropdown-card">
    <header class="cart-dropdown-header">
      <h3 class="cart-count-text">You have {{ items.length }} items</h3>
      <button class="close-dropdown-btn" @click="$emit('close')" aria-label="Close Cart">
        <i class="bi bi-x-lg"></i>
      </button>
    </header>

    <div class="cart-items-wrapper custom-dropdown-scrollbar">
      <div v-if="items.length === 0" class="empty-cart-state">
        Your cart is empty
      </div>
      
      <div v-else v-for="item in items" :key="item.id" class="cart-item-row">
        <div class="cart-item-thumb">
          <img :src="item.image" :alt="item.title" />
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">{{ item.title }}</h4>
          <span class="cart-item-price">{{ item.price }}</span>
        </div>
        <button class="remove-item-btn" @click="$emit('remove-item', item.id)" aria-label="Remove Item">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    </div>

    <footer class="cart-dropdown-footer">
      <button class="checkout-action-btn" @click="$emit('checkout')">
        Check out
      </button>
    </footer>
  </div>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

defineEmits(['close', 'remove-item', 'checkout'])
</script>

<style scoped>
/* ==========================================================================
   DROPDOWN WINDOW CONTAINER (High Fidelity Context Alignment)
   ========================================================================== */
.cart-dropdown-card {
  position: absolute;
  top: 52px;              /* Perfectly spaces below the pill badge button frame line */
  right: 0;               /* Aligns directly against the right edge of its trigger anchor wrapper */
  width: 320px;
  background-color: var(--bg-secondary, #0D0D0E);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-md, 10px);
  box-shadow: var(--shadow-lg, 0 8px 24px rgba(0, 0, 0, 0.5));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: var(--z-dropdown, 1100);
}

/* ==========================================================================
   HEADER SECTION
   ========================================================================== */
.cart-dropdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px var(--spacing-md, 16px);
  background-color: var(--bg-nav, #000000);
  border-bottom: 1px solid var(--border-primary, #343434);
}

.cart-count-text {
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 600;
  margin: 0;
}

.close-dropdown-btn {
  background: none;
  border: none;
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-sm, 13px);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  transition: opacity var(--transition-fast, 0.15s ease);
}

.close-dropdown-btn:hover {
  opacity: 0.7;
}

/* ==========================================================================
   CART ITEMS LIST CONTAINER & SCROLLBAR
   ========================================================================== */
.cart-items-wrapper {
  max-height: 240px;
  overflow-y: auto;
  padding: var(--spacing-md, 16px);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md, 16px);
}

/* Custom internal scrollbar layer configuration */
.custom-dropdown-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.custom-dropdown-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-dropdown-scrollbar::-webkit-scrollbar-thumb {
  background: var(--border-primary, #343434);
  border-radius: var(--border-radius-sm, 6px);
}

.empty-cart-state {
  color: var(--new-text-muted, #64748B);
  font-size: var(--font-size-sm, 13px);
  text-align: center;
  padding: 20px 0;
}

.cart-item-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cart-item-thumb {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--border-secondary, #3F3E3E);
  flex-shrink: 0;
}

.cart-item-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-details {
  flex: 1;
  min-width: 0;
}

.cart-item-title {
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 600;
  margin: 0 0 4px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cart-item-price {
  color: var(--new-text-muted, #64748B);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
}

.remove-item-btn {
  background: none;
  border: none;
  color: var(--new-text-muted, #64748B);
  font-size: var(--font-size-md, 16px);
  cursor: pointer;
  padding: 4px;
  transition: color var(--transition-fast, 0.15s ease);
}

.remove-item-btn:hover {
  color: var(--color-danger, #8a1c2d);
}

/* ==========================================================================
   FOOTER ACTIONS
   ========================================================================== */
.cart-dropdown-footer {
  padding: 4px var(--spacing-md, 16px) var(--spacing-md, 16px) var(--spacing-md, 16px);
}

.checkout-action-btn {
  width: 100%;
  background: var(--primary-gradient, linear-gradient(90deg, #4A90D9, #2ECC71));
  color: var(--text-inverse, #ffffff);
  border: none;
  padding: 12px;
  border-radius: 20px;
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
  cursor: pointer;
  transition: transform var(--transition-fast, 0.15s ease), opacity var(--transition-fast, 0.15s ease);
}

.checkout-action-btn:hover {
  opacity: 0.95;
  transform: scale(1.01);
}

@media (max-width: 576px) {
  .cart-dropdown-card {
    position: fixed;
    top: 85px;
    right: 16px;
    left: 16px;
    width: auto;
  }
}
</style>