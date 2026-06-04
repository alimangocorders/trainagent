<template>
  <nav id="navbar" class="navbar navbar-expand-lg py-3 sticky-top" aria-label="Main navigation">
    <div class="container position-relative">
      <NuxtLink class="navbar-brand" to="/" aria-label="Train Agents Home">
        <img src="/logo.png" alt="Train Agents Logo" width="160" height="40" fetchpriority="high"
          class="d-inline-block align-top" />
      </NuxtLink>

      <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse"
        data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          
          <li
            v-for="menu in menus"
            :key="menu.id"
            class="nav-item"
            :class="{ dropdown: menu.submenus && menu.submenus.length }"
          >
            <template v-if="menu.submenus && menu.submenus.length">
              <button
                class="nav-link dropdown-toggle btn btn-link border-0 shadow-none"
                :id="`menu-${menu.id}`"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {{ menu.text }}
              </button>
              <ul class="dropdown-menu border-0 shadow-lg" :aria-labelledby="`menu-${menu.id}`">
                <li v-for="sub in menu.submenus" :key="sub.id">
                  <NuxtLink
                    v-if="isInternalLink(sub)"
                    class="dropdown-item"
                    :to="sub.link"
                  >
                    {{ sub.text }}
                  </NuxtLink>
                  <a
                    v-else
                    class="dropdown-item"
                    :href="sub.link"
                    :target="sub.new_tab ? '_blank' : null"
                    :rel="sub.new_tab ? 'noopener' : null"
                  >
                    {{ sub.text }}
                  </a>
                </li>
              </ul>
            </template>

            <NuxtLink
              v-else-if="isInternalLink(menu)"
              class="nav-link"
              :to="menu.link"
            >
              {{ menu.text }}
            </NuxtLink>
            <a
              v-else
              class="nav-link"
              :href="menu.link"
              :target="menu.new_tab ? '_blank' : null"
              :rel="menu.new_tab ? 'noopener' : null"
            >
              {{ menu.text }}
            </a>
          </li>
          <ClientOnly>
            <!-- 2. LOGGED IN: Custom Premium Dropdown    //  v-if="auth.isAuthenticated"-->
            <li class="nav-item me-lg-3 profile-trigger-anchor position-relative">
              <button class="profile-pill-trigger d-flex align-items-center border-0 bg-transparent p-0" 
                @click.stop="toggleProfileDropdown"
                aria-label="Toggle Profile Options">
                <div class="avatar-ring d-flex align-items-center justify-content-center" :class="{ 'is-active': isProfileOpen }">
                  <i class="bi bi-person"></i>
                </div>
              </button>

              <transition name="dropdown-fade">
                <div v-if="isProfileOpen" class="profile-custom-dropdown-menu position-absolute overflow-hidden">
                  <ul class="dropdown-links-list list-unstyled m-0">
                    <li>
                      <NuxtLink to="/dashboard/profile" class="d-flex align-items-center text-decoration-none" @click="isProfileOpen = false">
                        <i class="bi bi-person link-icon"></i>
                        <span>My Profile</span>
                      </NuxtLink>
                    </li>
                    <li class="divider-line"></li>
                    <li>
                      <button class="logout-link d-flex align-items-center border-0 bg-transparent w-100 text-start text-decoration-none" @click="handleLogout">
                        <i class="bi bi-power link-icon"></i>
                        <span>Logout</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </transition>
            </li>
            
            <!-- 1. NOT LOGGED IN  // v-else-->
            <li class="nav-item me-lg-3">
              <NuxtLink class="nav-link d-flex align-items-center" to="/login">
                Login <i class="bi bi-box-arrow-in-right ms-1 small"></i>
              </NuxtLink>
            </li>
          </ClientOnly>

          <li class="nav-item mt-3 mt-lg-0">
            <a class="nav-link fw-bold p-0 text-primary-custom d-flex align-items-center" href="tel:8669467246">
              <i class="bi bi-telephone-fill me-2"></i>
              <span>866-946-7246</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
// import { usePublicSchoolMenus } from '~/composables/usePublicSchoolMenus'
// import { useAuthStore } from '~/stores/auth/auth'

// const auth = useAuthStore()
const isProfileOpen = ref(false)

const toggleProfileDropdown = () => {
  isProfileOpen.value = !isProfileOpen.value
}

async function handleLogout() {
  isProfileOpen.value = false
  await auth.logoutNative()
  await navigateTo('/login')
}

// Logic routine handling click outside actions to close custom dropdown
const closeDropdownOutside = (event) => {
  if (isProfileOpen.value && !event.target.closest('.profile-trigger-anchor')) {
    isProfileOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('click', closeDropdownOutside)
})

onUnmounted(() => {
  window.removeEventListener('click', closeDropdownOutside)
})

// Nav items dynamic composition core pipeline
// const { id: schoolId } = storeToRefs(useSchoolStore())
// const { data: menusData } = usePublicSchoolMenus(schoolId)
// const menus = computed(() => menusData.value ?? [])

// URL target evaluation routing filter rules 
const isInternalLink = (row) => {
  if (!row || row.new_tab) return false
  const raw = String(row.link ?? '').trim()
  if (!raw) return false
  return !/^(https?:|mailto:|tel:|#)/i.test(raw)
}
</script>

<style scoped>
.navbar {
  border-bottom: 1px solid var(--border-primary);
  background-color: var(--bg-primary) !important;
  z-index: var(--z-navbar, 1000);
}

.navbar-toggler {
  border: 1px solid var(--border-primary) !important;
  padding: 0.25rem 0.5rem;
  background-color: transparent;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='%234A90D9' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e") !important;
}

.nav-link {
  font-family: var(--font-family);
  font-size: var(--font-size-md);
  padding: 0.5rem 1rem !important;
  color: var(--new-text-primary);
  transition: color var(--transition-fast, 0.15s ease);
}

.nav-link:hover,
.nav-link:focus,
.dropdown-toggle:show {
  color: var(--new-color-primary) !important;
  background-color: transparent;
}

.dropdown-menu {
  background-color: var(--card-bg, #171717);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-sm, 6px);
  padding: 4px 0;
}

.dropdown-item {
  color: var(--new-text-secondary, #94A3B8);
  font-size: var(--font-size-sm, 13px);
  padding: 8px 16px;
  transition: all var(--transition-fast, 0.15s ease);
}

.dropdown-item:hover,
.dropdown-item:focus {
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-primary, #F1F5F9);
}

.router-link-active {
  color: var(--new-color-primary) !important;
}

.text-primary-custom {
  color: var(--new-color-primary) !important;
}

/* ==========================================================================
   PROFILE CUSTOM TRIGGER MODULE STYLING
   ========================================================================== */
.profile-pill-trigger {
  padding: 0 12px !important;
  cursor: pointer;
}

.avatar-ring {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border-primary);
  color: var(--new-text-primary);
  font-size: var(--font-size-md, 16px);
  background-color: var(--card-bg, #171717);
  transition: all var(--transition-fast, 0.15s ease);
}

.avatar-ring:hover, 
.avatar-ring.is-active {
  border-color: var(--new-color-primary, #4A90D9);
  color: var(--new-color-primary, #4A90D9);
}

.dropdown-caret-icon {
  color: var(--new-text-secondary, #94A3B8);
  font-size: var(--font-size-xs, 11px);
  transition: transform var(--transition-fast, 0.15s ease);
}

.dropdown-caret-icon.rotate-caret {
  transform: rotate(180deg);
  color: var(--new-color-primary, #4A90D9);
}

.profile-custom-dropdown-menu {
  top: calc(100% + 12px);
  right: 0;
  width: 220px;
  background-color: var(--card-bg, #171717);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-sm, 8px);
  box-shadow: var(--shadow-md);
  z-index: var(--z-dropdown, 1100);
}

.dropdown-header-title {
  font-size: var(--font-size-xs, 11px);
  color: var(--new-text-muted, #64748B);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-links-list li a,
.dropdown-links-list li .logout-link {
  gap: 12px;
  padding: 10px 16px;
  color: var(--new-text-secondary, #94A3B8);
  font-size: var(--font-size-sm, 14px);
  transition: all var(--transition-fast, 0.15s ease);
}

.dropdown-links-list li a:hover {
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-primary, #ffffff);
}

.dropdown-links-list li .link-icon {
  font-size: var(--font-size-md, 16px);
  color: var(--new-text-muted, #64748B);
  transition: color var(--transition-fast, 0.15s ease);
}

.dropdown-links-list li a:hover .link-icon {
  color: var(--new-color-primary, #4A90D9);
}

.dropdown-links-list .divider-line {
  height: 1px;
  background-color: var(--border-primary);
  margin: 4px 0;
}

.dropdown-links-list li .logout-link:hover {
  background-color: rgba(138, 28, 45, 0.1); /* Standard layout warning overlay maps */
  color: #EF4444;
}

.dropdown-links-list li .logout-link:hover .link-icon {
  color: #EF4444;
}

/* Transitions Engines */
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity var(--transition-fast, 0.15s ease), transform var(--transition-fast, 0.15s ease);
}
.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}

/* ==========================================================================
   MOBILE EXPANSION ELEMENT CONTAINER OVERRIDES
   ========================================================================== */
@media (max-width: 991.98px) {
  .navbar-collapse {
    position: absolute;
    top: 65px;
    left: 0;
    right: 0;
    z-index: var(--z-navbar, 1050);
    background-color: var(--bg-secondary, #111111);
    padding: 1.5rem;
    border-radius: 0 0 var(--border-radius-md, 1rem) var(--border-radius-md, 1rem);
    border: 1px solid var(--border-primary);
    border-top: none;
  }

  .nav-item {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--border-color, rgba(255, 255, 255, 0.05));
  }

  .nav-item:last-child {
    border-bottom: none;
  }

  .profile-custom-dropdown-menu {
    position: relative !important;
    top: 8px !important;
    width: 100%;
    box-shadow: none;
    border-color: var(--border-color);
  }
}
</style>