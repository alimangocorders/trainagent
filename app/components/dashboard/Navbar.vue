<!-- components/DashboardNavbar.vue -->
<template>
  <header class="dashboard-navbar sticky-top d-flex align-items-center justify-content-between">
    <div class="navbar-left">
      <button class="menu-toggle-btn d-flex align-items-center" @click="$emit('toggle-sidebar')" aria-label="Toggle Sidebar Menu">
        <i class="bi bi-list"></i>
      </button>
    </div>

    <div class="navbar-right d-flex align-items-center">
      
      <button class="message-nav-btn p-0 border-0 bg-transparent" @click="handleMessageClick" aria-label="Open Messages Modal">
        <div class="message-icon-circle d-flex align-items-center justify-content-center position-relative">
          <i class="bi bi-chat-dots"></i>
        </div>
      </button>

      <div class="cart-trigger-anchor position-relative d-inline-block">
        <div class="cart-pill-module d-flex align-items-center" @click.stop="toggleCartDropdown">
          <div class="white-cart-circle d-flex align-items-center justify-content-center">
            <i class="bi bi-cart3"></i>
          </div>
          <span class="currency-label">{{ formattedTotal }}</span>
        </div>
        
        <CartDropdown 
          v-if="isCartOpen" 
          :items="cartItems"
          @close="isCartOpen = false"
          @remove-item="handleRemoveItem"
          @checkout="handleCheckout"
        />
      </div>

      <div class="profile-trigger-anchor position-relative d-inline-block">
        <div class="student-profile-panel d-flex align-items-center" @click.stop="toggleProfileDropdown">
          <div class="profile-meta-text d-flex flex-column text-end">
            <span class="full-name">Test Teast</span>
            <span class="id-number mt-1">Student ID: #8291</span>
          </div>
          <div class="avatar-ring d-flex align-items-center justify-content-center" :class="{ 'is-active': isProfileOpen }">
            <i class="bi bi-person"></i>
          </div>
          <i class="bi bi-chevron-down dropdown-caret-icon" :class="{ 'rotate-caret': isProfileOpen }"></i>
        </div>

        <transition name="dropdown-fade">
          <div v-if="isProfileOpen" class="profile-custom-dropdown-menu position-absolute overflow-hidden">
            <ul class="dropdown-links-list list-unstyled m-0">
              <li>
                <NuxtLink to="/dashboard/profile" class="d-flex align-items-center text-decoration-none">
                  <i class="bi bi-person link-icon"></i>
                  <span>Profile</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/dashboard/profile#edit-profile" class="d-flex align-items-center text-decoration-none">
                  <i class="bi bi-gear link-icon"></i>
                  <span>Edit profile</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/dashboard/profile#transactions" class="d-flex align-items-center text-decoration-none">
                  <i class="bi bi-credit-card link-icon"></i>
                  <span>View all transactions</span>
                </NuxtLink>
              </li>
              <li>
                <a href="#" class="d-flex align-items-center text-decoration-none" @click.prevent="handleProfileNavigation('/dashboard/profile#change-password')">
                  <i class="bi bi-shield-lock link-icon"></i>
                  <span>Change password</span>
                </a>
              </li>
              <li class="divider-line"></li>
              <li>
                <a href="#" class="logout-link d-flex align-items-center text-decoration-none" @click.prevent="handleProfileNavigation('/logout')">
                  <i class="bi bi-power link-icon"></i>
                  <span>Logout</span>
                </a>
              </li>
            </ul>
          </div>
        </transition>
      </div>

    </div>

    <MessageAdminModal 
      :is-open="isMessageModalOpen"
      @close="isMessageModalOpen = false"
      @submit="onMessageSubmitted"
    />
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import CartDropdown from './CartDropdown.vue'
import MessageAdminModal from './MessageAdminModal.vue'

const emit = defineEmits(['toggle-sidebar'])
const router = useRouter()

const isCartOpen = ref(false)
const isProfileOpen = ref(false)
const isMessageModalOpen = ref(false)

const cartItems = ref([
  {
    id: 1,
    title: 'August 2018 Test -',
    price: '$1.00',
    numericPrice: 1.00,
    image: '/images/user1.png'
  }
])

const formattedTotal = computed(() => {
  const total = cartItems.value.reduce((acc, item) => acc + item.numericPrice, 0)
  return `$${total.toFixed(2)}`
})

const toggleCartDropdown = () => {
  isCartOpen.value = !isCartOpen.value
  if (isCartOpen.value) isProfileOpen.value = false
}

const toggleProfileDropdown = () => {
  isProfileOpen.value = !isProfileOpen.value
  if (isProfileOpen.value) isCartOpen.value = false
}

const handleRemoveItem = (id) => {
  cartItems.value = cartItems.value.filter(item => item.id !== id)
}

const handleCheckout = () => {
  isCartOpen.value = false
}

const handleMessageClick = () => {
  isMessageModalOpen.value = true
  isCartOpen.value = false
  isProfileOpen.value = false
}

const onMessageSubmitted = (payload) => {
  console.log('Message content sent upstream successfully:', payload)
}

const handleProfileNavigation = (targetPath) => {
  isProfileOpen.value = false
  router.push(targetPath)
}

const closeDropdownsOutside = (event) => {
  if (isCartOpen.value && !event.target.closest('.cart-trigger-anchor')) {
    isCartOpen.value = false
  }
  if (isProfileOpen.value && !event.target.closest('.profile-trigger-anchor')) {
    isProfileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('click', closeDropdownsOutside)
})

onUnmounted(() => {
  window.removeEventListener('click', closeDropdownsOutside)
})
</script>

<style scoped>
@import 'bootstrap-icons/font/bootstrap-icons.css';

.dashboard-navbar {
  height: 85px;
  background-color: var(--bg-nav, #000000);
  padding: 0 36px;
  border-bottom: 1px solid var(--border-primary, #343434);
  z-index: var(--z-navbar, 1000);
}

.menu-toggle-btn {
  background: none;
  border: none;
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-2xl, 24px);
  cursor: pointer;
  padding: 4px;
}

.navbar-right {
  gap: 24px;
}

/* ==========================================================================
   MESSAGE NAV BUTTON STYLING
   ========================================================================== */
.message-icon-circle {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  color: var(--new-text-secondary, #94A3B8);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: var(--font-size-md, 16px);
  transition: all var(--transition-fast, 0.15s ease);
}

.message-nav-btn:hover .message-icon-circle {
  border-color: var(--border-secondary, #3F3E3E);
  color: var(--new-text-primary, #F1F5F9);
  background-color: var(--border-primary, #343434);
}

/* ==========================================================================
   CART AND PILL MODULES
   ========================================================================== */
.cart-pill-module {
  gap: 12px;
  cursor: pointer;
  user-select: none;
}

.white-cart-circle {
  background-color: var(--new-text-primary, #F1F5F9);
  color: var(--text-inverse, #000000);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: var(--font-size-md, 16px);
  box-shadow: var(--shadow-sm, 0 2px 6px rgba(0, 0, 0, 0.06));
}

.currency-label {
  background-color: var(--border-secondary, #3F3E3E);
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
  padding: 6px 14px;
  border-radius: var(--border-radius-sm, 6px);
  letter-spacing: 0.2px;
}

/* ==========================================================================
   PROFILE SUMMARY CARD
   ========================================================================== */
.student-profile-panel {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-md, 10px);
  padding: 10px 16px 10px 20px;
  gap: 12px;
  cursor: pointer;
  user-select: none;
  transition: border-color var(--transition-fast, 0.15s ease);
}

.student-profile-panel:hover {
  border-color: var(--border-secondary, #3F3E3E);
}

.full-name {
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
}

.id-number {
  color: var(--new-text-muted, #64748B);
  font-size: var(--font-size-xs, 11px);
}

.avatar-ring {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-primary, #343434);
  color: var(--new-text-primary, #F1F5F9);
  font-size: var(--font-size-lg, 18px);
  background-color: var(--bg-primary, #0A0A0A);
  transition: border-color var(--transition-fast, 0.15s ease);
}

.avatar-ring.is-active {
  border-color: var(--new-text-primary, #F1F5F9);
}

.dropdown-caret-icon {
  color: var(--new-text-muted, #64748B);
  font-size: var(--font-size-xs, 12px);
  transition: transform var(--transition-fast, 0.15s ease);
}

.dropdown-caret-icon.rotate-caret {
  transform: rotate(180deg);
  color: var(--new-text-primary, #F1F5F9);
}

/* ==========================================================================
   PROFILE DROPDOWN WINDOWS
   ========================================================================== */
.profile-custom-dropdown-menu {
  top: calc(100% + 8px);
  right: 0;
  width: 240px;
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-md, 10px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5);
  z-index: var(--z-dropdown, 1100);
}

.dropdown-links-list {
  padding: 6px 0;
}

.dropdown-links-list li a {
  gap: 12px;
  padding: 10px 18px;
  color: var(--new-text-secondary, #94A3B8);
  font-size: var(--font-size-sm, 13px);
  font-weight: 400;
  transition: all var(--transition-fast, 0.15s ease);
}

.dropdown-links-list li a:hover {
  background-color: var(--border-primary, #343434);
  color: var(--new-text-primary, #F1F5F9);
}

.dropdown-links-list li a .link-icon {
  font-size: var(--font-size-md, 16px);
  color: var(--new-text-muted, #64748B);
  transition: color var(--transition-fast, 0.15s ease);
}

.dropdown-links-list li a:hover .link-icon {
  color: var(--new-text-primary, #F1F5F9);
}

.dropdown-links-list .divider-line {
  height: 1px;
  background-color: var(--border-primary, #343434);
  margin: 6px 0;
}

.dropdown-links-list li a.logout-link:hover {
  background-color: rgba(239, 68, 68, 0.08);
  color: #EF4444;
}

.dropdown-links-list li a.logout-link:hover .link-icon {
  color: #EF4444;
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 576px) {
  .dashboard-navbar {
    padding: 0 16px;
  }
  
  .profile-meta-text,
  .dropdown-caret-icon {
    display: none !important;
  }

  .student-profile-panel {
    background-color: transparent;
    border: none;
    padding: 0;
    gap: 0;
  }
  
  .navbar-right {
    gap: 16px;
  }

  .profile-custom-dropdown-menu {
    width: 210px;
  }
}
</style>