<template>
  <div class="badge-custom mb-4">
    <i :class="['bi', icon, 'me-2']"></i>
    <span>{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: 'Default Badge'
  },
  icon: {
    type: String,
    default: 'bi-stars'
  }
})
</script>

<style scoped>
.badge-custom {
  display: inline-flex;
  align-items: center;
  background: rgba(74, 144, 217, 0.1);
  color: var(--new-color-primary);
  padding: 6px 16px;
  border-radius: 50px;
  border: 1px solid rgba(74, 144, 217, 0.2);
  font-size: var(--font-size-sm);
  font-weight: 500;
}
</style>