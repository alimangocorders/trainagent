<!-- <template>
  <div>
    <CommonNavbar />
    <NuxtPage />
    <CommonFooter/>

  </div>
</template> -->

<!-- app.vue -->
<script setup>
import { onBeforeMount } from 'vue'
import { useThemeStore } from '~/stores/theme'

const themeStore = useThemeStore()

onBeforeMount(() => {
  themeStore.initTheme()
})
</script>

<template>
  <NuxtLayout :name="$route.meta.layout || 'default'">
    <NuxtPage />
  </NuxtLayout>
</template>


