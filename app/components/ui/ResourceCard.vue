<template>
  <div class="resource-card h-100 d-flex flex-column">
    <!-- Image with fixed aspect ratio to prevent CLS -->
    <div class="card-image-wrapper">
      <img 
        :src="resource.image" 
        :alt="resource.title"
        width="400"
        height="225"
        loading="lazy"
        class="img-fluid"
      />
    </div>

    <div class="card-content p-4 d-flex flex-column flex-grow-1">
      <!-- Meta info: Category and Read Time -->
      <div class="d-flex align-items-center gap-3 mb-3">
        <span class="category-badge">{{ resource.category }}</span>
        <span class="read-time">{{ resource.readTime }} read</span>
      </div>

      <h3 class="resource-title fw-bold mb-3">
        {{ resource.title }}
      </h3>

      <p class="resource-excerpt small mb-0">
        {{ resource.excerpt }}
      </p>
      
      <!-- Hidden link for SEO crawlability -->
      <NuxtLink :to="resource.link" class="stretched-link" :aria-label="'Read more about ' + resource.title" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  resource: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.resource-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  overflow: hidden;
  transition: transform var(--transition-base), border-color var(--transition-base);
  position: relative;
}

.resource-card:hover {
  transform: translateY(-5px);
  border-color: var(--new-color-primary);
}

.card-image-wrapper {
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.card-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.resource-card:hover .card-image-wrapper img {
  transform: scale(1.05);
}

.category-badge {
  background: rgba(74, 144, 217, 0.1);
  color: var(--new-color-primary);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: var(--font-size-xs);
  font-weight: 700;
  text-transform: uppercase;
}

.read-time {
  font-size: var(--font-size-xs);
  color: var(--new-text-muted);
}

.resource-title {
  font-size: var(--font-size-lg);
  line-height: 1.4;
  color: var(--new-text-primary);
}

.resource-excerpt {
  color: var(--new-text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>