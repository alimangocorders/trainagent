<!-- layouts/default.vue -->
<template>
  <div class="layout-wrapper">
    <!-- Common Header/Navbar -->
    <header>
         <CommonNavbar />
    </header>

    <!-- This slot is where your page content (index.vue, texas.vue) will appear -->
    <main class="page-content">
      <slot />
    </main>

  
   
    <!-- Common Footer -->
    <CommonFooter/>
  </div>
</template>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* Keeps footer at bottom on short pages */
}

.page-content {
  flex: 1;
}
</style>