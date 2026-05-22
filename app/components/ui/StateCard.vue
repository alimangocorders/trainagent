<template>
  <NuxtLink 
    :to="`${course.link}`" 
    class="state-card p-4 h-100 position-relative d-flex flex-column justify-content-end text-decoration-none"
    :style="{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.85)), url(${course.bgImage})` }"
    :aria-label="`View ${course.name} real estate courses`"
  >
    <div class="card-content-bottom">
      <h3 class="text-start card-heading fw-bold mb-2">{{ course.name }}</h3>
      <p class="text-start mb-4 card-desc">{{ course.description }}</p>

      <div class="card-footer-metrics pt-3">
        <div class="row g-0">
          <div class="col-6 text-start">
            <div class="text-hours fw-bold fs-5 mb-1">{{ course.hours }} hrs</div>
            <div class="label-text">Required</div>
          </div>
          <div class="col-6 text-start">
            <div class="text-salary fw-bold fs-5 mb-1">{{ course.salary }}</div>
            <div class="label-text">Avg Salary</div>
          </div>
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
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  transition: transform var(--transition-base), border-color var(--transition-fast);
  /* Generous minimum height to create that empty top space look */
  min-height: 300px; 
  will-change: transform;
}

.state-card:hover {
  border-color: var(--border-secondary);
  transform: translateY(-5px);
}

.card-content-bottom {
  width: 100%;
}

.card-heading {
  color: #ffffff !important;
  font-size: 1.35rem;
  letter-spacing: -0.01em;
}

.card-desc {
  color: #94a3b8;
  line-height: 1.5;
  font-size: var(--new-font-size-base);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Divider line properties precisely matched to image style */
.card-footer-metrics {
  border-top: 1px solid rgba(255, 255, 255, 0.12) !important;
}

/* Exact text colors sampled from your specific image */
.text-hours { 
  color: #3b82f6 !important; 
  line-height: 1.2;
}

.text-salary { 
  color: #10b981 !important; 
  line-height: 1.2;
}

.label-text {
  font-size: var(--font-size-sm);
  color: #94a3b8; 
  font-weight: 500;
}

.state-card:focus-visible {
  outline: 2px solid var(--new-color-primary);
  outline-offset: 4px;
}
</style>