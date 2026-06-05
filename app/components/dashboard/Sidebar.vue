<template>
  <div>
    <!-- Backdrop overlay click closure system -->
    <div
      v-if="isSidebarOpen"
      class="sidebar-backdrop"
      @click="$emit('close-sidebar')"
    ></div>

    <!-- Panel responsive visibility selectors -->
    <aside
      class="sidebar-panel"
      :class="{
        'is-open': isSidebarOpen,
        'desktop-collapsed': isDesktopCollapsed,
      }"
    >
      <!-- Brand Logo Section + Mobile Close Cross Link Button -->
      <div class="logo-section">
        <img src="/logo.png" alt="Train Agents" class="brand-logo" />

        <!-- Mobile-Only Close Icon Button (Vertically Centered) -->
        <button
          class="mobile-close-btn"
          @click="$emit('close-sidebar')"
          aria-label="Close Sidebar"
        >
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- Scrollable Navigation Area Wrapper Panel -->
      <div class="sidebar-scrollable-content">
        <!-- Upper Menu Navigation links system -->
        <nav class="main-nav">
          <NuxtLink
            to="/dashboard"
            class="menu-link"
            @click="$emit('close-sidebar')"
          >
            <span class="active-indicator-bar"></span>
            <i class="bi bi-book"></i>
            <span class="link-text">My Courses</span>
          </NuxtLink>

          <NuxtLink
            to="/dashboard/certificates"
            class="menu-link"
            @click="$emit('close-sidebar')"
          >
            <span class="active-indicator-bar"></span>
            <i class="bi bi-card-heading"></i>
            <span class="link-text">Certificates</span>
          </NuxtLink>

          <NuxtLink
            to="/dashboard/messages"
            class="menu-link"
            @click="$emit('close-sidebar')"
          >
            <span class="active-indicator-bar"></span>
            <i class="bi bi-envelope"></i>
            <span class="link-text">Messages</span>
          </NuxtLink>
        </nav>
      </div>

      <!-- Bottom Layout Group (Documents Box & Home Button) -->
      <div class="bottom-group">
        <div class="documents-container-box">
          <div class="documents-header">
            <div class="icon-circle">
              <i class="bi bi-folder2-open"></i>
            </div>
            <span class="header-title">IMPORTANT DOCUMENTS</span>
          </div>

          <nav class="documents-sub-links">
            <NuxtLink
              to="/docs/licensing"
              class="sub-link"
              @click="$emit('close-sidebar')"
            >
              <i class="bi bi-file-earmark-text"></i>
              <span>TX Licensing Steps</span>
            </NuxtLink>
            <NuxtLink
              to="/docs/sales"
              class="sub-link"
              @click="$emit('close-sidebar')"
            >
              <i class="bi bi-file-earmark-text"></i>
              <span>Sales & Enrollment</span>
            </NuxtLink>
            <NuxtLink
              to="/docs/post-course"
              class="sub-link"
              @click="$emit('close-sidebar')"
            >
              <i class="bi bi-file-earmark-text"></i>
              <span>Post-Course Guide</span>
            </NuxtLink>
          </nav>
        </div>

        <NuxtLink
          to="/"
          class="back-home-button"
          @click="$emit('close-sidebar')"
        >
          <i class="bi bi-arrow-left"></i>
          <span>Back to home page</span>
        </NuxtLink>
      </div>
    </aside>
  </div>
</template>

<script setup>
defineProps({
  isSidebarOpen: { type: Boolean, default: false },
  isDesktopCollapsed: { type: Boolean, default: false },
});
defineEmits(["close-sidebar"]);
</script>

<style scoped>
@import "bootstrap-icons/font/bootstrap-icons.css";

.sidebar-panel {
  width: 256px;
  background-color: #000000;
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1040;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-right: 1px solid #111418;
}

/* Large screen collapse styling rule */
@media (min-width: 992px) {
  .sidebar-panel.desktop-collapsed {
    transform: translateX(-100%);
  }
}

.logo-section {
  padding: 32px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid #111418;
  position: relative;
  flex-shrink: 0; /* Prevents header compression when list expands */
}

.brand-logo {
  max-height: 48px;
  object-fit: contain;
}

/* Mobile Cross Button UI configuration updated to perfectly center horizontally */
.mobile-close-btn {
  display: none;
  position: absolute;
  right: 10px;
  top: 20%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a0aec0;
  font-size: 1.4rem;
  cursor: pointer;
  padding: 4px;
  line-height: 1;
}

.mobile-close-btn:hover {
  color: #ffffff;
}

/* Added dedicated independent viewport area container with local custom scroller rules */
.sidebar-scrollable-content {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin; /* Firefox fallbacks */
  scrollbar-color: #1a1e24 #000000;
}

/* Customized scrollbar design configuration for Webkit browsers (Chrome, Safari, Edge) */
.sidebar-scrollable-content::-webkit-scrollbar {
  width: 5px;
}

.sidebar-scrollable-content::-webkit-scrollbar-track {
  background: #000000;
}

.sidebar-scrollable-content::-webkit-scrollbar-thumb {
  background: #1a1e24;
  border-radius: 10px;
}

.sidebar-scrollable-content::-webkit-scrollbar-thumb:hover {
  background: #2d3748;
}

.main-nav {
  display: flex;
  flex-direction: column;
}

.menu-link {
  display: flex;
  align-items: center;
  padding: 16px 24px;
  color: #a0aec0;
  text-decoration: none;
  font-size: 0.95rem;
  position: relative;
  border-bottom: 1px solid #111418;
  gap: 14px;
}

.menu-link.router-link-active {
  background: linear-gradient(
    90deg,
    rgba(74, 144, 217, 0.12),
    rgba(46, 204, 113, 0.12)
  );
  color: #ffffff;
}

.active-indicator-bar {
  display: none;
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--primary-gradient);
}

.menu-link.router-link-active .active-indicator-bar {
  display: block;
}

.bottom-group {
  margin-top: auto;
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-shrink: 0; /* Ensures action buttons stay pinned firmly on screens with limited vertical space */
  border-top: 1px solid #111418;
  background-color: #000000;
}

.documents-container-box {
  background-color: #0b0c0e;
  border: 1px solid #1d2127;
  border-radius: 10px;
  overflow: hidden;
}
.documents-header {
  background-color: var(--color-primary);
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.icon-circle {
  background-color: #ffffff;
  color: #4a7cf5;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}
.header-title {
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.documents-sub-links {
  display: flex;
  flex-direction: column;
}
.sub-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.82rem;
  border-bottom: 1px solid #1a1e24;
}
.sub-link:last-child {
  border-bottom: none;
}
.back-home-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px;
  background: var(--primary-gradient);
  border-radius: 30px;
  color: #ffffff;
  font-weight: 600;
  text-decoration: none;
}

.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 1030;
}

@media (max-width: 991.98px) {
  .sidebar-panel {
    transform: translateX(-100%);
  }
  .sidebar-panel.is-open {
    transform: translateX(0);
  }
  .mobile-close-btn {
    display: block;
  }
}
</style>
