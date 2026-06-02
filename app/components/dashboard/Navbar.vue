<template>
  <header class="dashboard-navbar">
    <!-- Left Section: Hamburger Toggle -->
    <div class="navbar-left">
      <button class="menu-toggle-btn" @click="$emit('toggle-sidebar')" aria-label="Toggle Sidebar Menu">
        <i class="bi bi-list"></i>
      </button>
    </div>

    <!-- Right Section: Cart & Profile (Matched to navbar.png) -->
    <div class="navbar-right">
      <!-- High-fidelity Shopping Cart Badge Module -->
      <div class="cart-pill-module">
        <div class="white-cart-circle">
          <i class="bi bi-cart3"></i>
        </div>
        <span class="currency-label">$0.00</span>
      </div>

      <!-- High-fidelity Student Info Profile Panel -->
      <div class="student-profile-panel">
        <div class="profile-meta-text">
          <span class="full-name">Test Teast</span>
          <span class="id-number">Student ID: #8291</span>
        </div>
        <div class="avatar-ring">
          <i class="bi bi-person"></i>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
defineEmits(['toggle-sidebar'])
</script>

<style scoped>
@import 'bootstrap-icons/font/bootstrap-icons.css';

.dashboard-navbar {
  height: 85px;
  background-color: var(--bg-nav);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36px;
  border-bottom: 1px solid var(--border-primary);
  position: sticky;
  top: 0;
  z-index: var(--z-navbar);
}

.menu-toggle-btn {
  background: none;
  border: none;
  color: var(--new-text-primary);
  font-size: var(--font-size-2xl);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

/* Cart pill structural rules */
.cart-pill-module {
  display: flex;
  align-items: center;
  gap: 12px;
}

.white-cart-circle {
  background-color: var(--new-text-primary);
  color: var(--text-inverse);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-md);
  box-shadow: var(--shadow-sm);
}

.currency-label {
  background-color: var(--border-secondary);
  color: var(--new-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  padding: 6px 14px;
  border-radius: var(--border-radius-sm);
  letter-spacing: 0.2px;
}

/* Student Profile layout block */
.student-profile-panel {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-md);
  display: flex;
  align-items: center;
  padding: 10px 20px;
  gap: 16px;
}

.profile-meta-text {
  display: flex;
  flex-direction: column;
  text-align: right;
}

.full-name {
  color: var(--new-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.id-number {
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
  margin-top: 2px;
}

.avatar-ring {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--new-text-primary);
  font-size: var(--font-size-lg);
  background-color: var(--bg-primary);
}

@media (max-width: 576px) {
  .dashboard-navbar {
    padding: 0 16px;
  }
  .profile-meta-text {
    display: none;
  }
}
</style>