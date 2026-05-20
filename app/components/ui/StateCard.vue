<template>

  <NuxtLink 
    :to="`${course.link}`" 
    class="state-card p-4 h-100 position-relative d-flex flex-column text-decoration-none"
    :aria-label="`View ${course.name} real estate courses`"
  >
    <div class="d-flex justify-content-between align-items-start mb-4">

      <div class="state-badge d-flex align-items-center justify-content-center fw-bold">
        {{ course.code }}
      </div>
      <i class="bi bi-chevron-right small-text" aria-hidden="true"></i>
    </div>

    <h3 class="text-start card-heading fw-bold mb-3 h5">{{ course.name }}</h3>
    <p class="text-start small mb-4 card-desc">{{ course.description }}</p>

    <div class="border-top border-secondary-custom pt-3 mt-auto">
      <div class="row align-items-center">
        <div class="col-6">
          <div class="text-start text-primary-custom fw-bold fs-5">{{ course.hours }} hrs</div>
          <div class="text-start small-text">Required</div>
        </div>
        <div class="col-6 text-end">
          <div class="text-success-custom fw-bold fs-5">{{ course.salary }}</div>
          <div class="small-text">Avg Salary</div>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  course: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.state-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), 
              background-color 0.3s ease, 
              border-color 0.3s ease;
  will-change: transform;
}

.state-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--new-color-primary);
  transform: translateY(-5px);
}

.state-badge {
  width: 48px;
  height: 48px;
  background: var(--primary-gradient);
  border-radius: var(--border-radius-md);
  color: white;
  font-size: 1.1rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.card-desc {
  color: var(--new-text-secondary);
  line-height: 1.6;
  font-size: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-heading{
  color: var(--new-text-primary);
}

.border-secondary-custom {
  border-color: var(--border-primary) !important;
}

.text-primary-custom { color: var(--new-color-primary); }
.text-success-custom { color: var(--new-color-primary); }

.smallest-text {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  font-weight: 600;
}

/* Ensure the whole card is clickable but accessible */
.state-card:focus-visible {
  outline: 2px solid var(--new-color-primary);
  outline-offset: 4px;
}
</style>