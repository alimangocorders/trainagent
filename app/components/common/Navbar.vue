<template>
  <nav id="navbar" class="navbar navbar-expand-lg navbar-dark bg-black py-3 sticky-top" aria-label="Main navigation">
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
          <li class="nav-item dropdown">
            <button class="nav-link dropdown-toggle btn btn-link border-0 shadow-none" id="licensedDropdown"
              data-bs-toggle="dropdown" aria-expanded="false">
              Get Licensed
            </button>
            <ul class="dropdown-menu dropdown-menu-dark border-0 shadow-lg" aria-labelledby="licensedDropdown">
              <li>
                <NuxtLink class="dropdown-item" to="/states/texas">Texas</NuxtLink>
              </li>
              <li>
                <NuxtLink class="dropdown-item" to="/states/washington">Washington</NuxtLink>
              </li>
              <li>
                <NuxtLink class="dropdown-item" to="/states/oregon">Oregon</NuxtLink>
              </li>
            </ul>
          </li>

          <li v-for="link in navigationLinks" :key="link.path" class="nav-item">
            <a :href="link.path" class="nav-link">
              {{ link.name }}
            </a>
          </li>

          <li class="nav-item me-lg-3">
            <a class="nav-link d-flex align-items-center" href="https://portal.trainagents.com" target="_blank"
              rel="noopener">
              Login <i class="bi bi-box-arrow-up-right ms-1 small"></i>
            </a>
          </li>

          <li class="nav-item mt-3 mt-lg-0">
            <a class="nav-link fw-bold p-0 text-primary-custom d-flex align-items-center" href="tel:8669467246">
              <i class="bi bi-telephone me-2"></i>
              <span>866-946-7246</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Paths transformed to hash links on the homepage domain root
const navigationLinks = [
  { name: 'Resources', path: '/#resources' },
  { name: 'About',     path: '/#about' },
  { name: 'FAQ',       path: '/#faq' },
  { name: 'Contact',   path: '/#contact' }
]
</script>

<style scoped>
.navbar {
  border-bottom: 1px solid var(--border-primary);
}

.bg-black {
  background-color: var(--bg-primary) !important;
}

.navbar-toggler {
  border: 1px solid var(--border-primary) !important;
  padding: 0.25rem 0.5rem;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='%234A90D9' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e") !important;
}

.nav-link {
  font-size: var(--font-size-md);
  padding: 0.5rem 1rem !important;
  color: var(--new-text-primary)
}

.nav-link:hover {
  color: var(--new-color-primary) !important;
}

.dropdown-menu-dark {
  background: #171717;
  border: 1px solid var(--border-primary);
}

.router-link-active {
  color: var(--new-color-primary) !important;
}

.text-primary-custom {
  color: var(--new-color-primary) !important;
}

/* Mobile Absolute Menu Styling */
@media (max-width: 991.98px) {
  .navbar-collapse {
    position: absolute;
    top: 65px;
    left: 0;
    right: 0;
    z-index: 1050;
    background-color: var(--bg-secondary);
    padding: 1.5rem;
    border-radius: 0 0 1rem 1rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-top: none;
  }

  .nav-item {
    padding: 0.5rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .nav-item:last-child {
    border-bottom: none;
  }
}
</style>