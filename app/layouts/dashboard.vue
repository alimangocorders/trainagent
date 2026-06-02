<template>
  <div class="dashboard-layout-root">
    <!-- Sidebar with responsive drawer & desktop toggle states -->
    <DashboardSidebar 
      :is-sidebar-open="mobileSidebarActive" 
      :is-desktop-collapsed="desktopSidebarCollapsed"
      @close-sidebar="mobileSidebarActive = false" 
    />
    
    <!-- Core dynamic viewport frame -->
    <div class="dashboard-viewport-frame" :class="{ 'desktop-sidebar-collapsed': desktopSidebarCollapsed }">
      <DashboardNavbar @toggle-sidebar="handleSidebarToggle" />
      
      <main class="dashboard-view-core">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const mobileSidebarActive = ref(false)
const desktopSidebarCollapsed = ref(false)

const handleSidebarToggle = () => {
  if (window.innerWidth >= 992) {
    desktopSidebarCollapsed.value = !desktopSidebarCollapsed.value
  } else {
    mobileSidebarActive.value = !mobileSidebarActive.value
  }
}
</script>

<style scoped>
.dashboard-layout-root {
  min-height: 100vh;
  background-color: var(--bg-page);
  font-family: var(--font-family);
}

.dashboard-viewport-frame {
  margin-left: 256px;
  transition: margin-left var(--transition-slow) cubic-bezier(0.4, 0, 0.2, 1);
}

.dashboard-viewport-frame.desktop-sidebar-collapsed {
  margin-left: 0;
}

.dashboard-view-core {
  padding: 32px;
}

@media (max-width: 991.98px) {
  .dashboard-viewport-frame {
    margin-left: 0;
  }
  .dashboard-view-core {
    padding: 24px 16px;
  }
}
</style>