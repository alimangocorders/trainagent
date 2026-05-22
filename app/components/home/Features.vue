<template>
  <section class="features-section py-5">
    <div class="container">
      <div class="row g-3 g-md-4 justify-content-center">
        
        <div class="col-12 col-md-6 col-lg-4">
          <div class="feature-card text-center p-4 h-100 d-flex flex-column align-items-center justify-content-center">
            <div class="icon-wrapper mb-3">
              <i class="bi bi-mortarboard feature-icon"></i>
            </div>
            <h3 class="feature-title fw-bold mb-2">Expert Instructors</h3>
            <p class="feature-desc m-0">Learn from licensed professionals.</p>
          </div>
        </div>

        <div class="col-12 col-md-6 col-lg-4">
          <div class="feature-card text-center p-4 h-100 d-flex flex-column align-items-center justify-content-center">
            <div class="icon-wrapper mb-3">
              <i class="bi bi-clock feature-icon"></i>
            </div>
            <h3 class="feature-title fw-bold mb-2">Flexible Learning</h3>
            <p class="feature-desc m-0">Study at your own pace, on any device.</p>
          </div>
        </div>

        <div class="col-12 col-md-6 col-lg-4">
          <div class="feature-card text-center p-4 h-100 d-flex flex-column align-items-center justify-content-center">
            <div class="icon-wrapper mb-3">
              <i class="bi bi-shield-check feature-icon"></i>
            </div>
            <h3 class="feature-title fw-bold mb-2">State Approved</h3>
            <p class="feature-desc m-0">All courses approved by state commissions.</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
// Presentation component using global style configurations
</script>

<style scoped>
.features-section {
  background-color: var(--bg-secondary);
  contain: content;
}

/* Feature card base track setup matching reference screenshot exactly */
.feature-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  min-height: 200px;
  transition: border-color var(--transition-fast), transform var(--transition-base), box-shadow var(--transition-base);
  will-change: transform;
}

.feature-card:hover {
  border-color: var(--border-secondary);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

/* Icon placement space configuration */
.icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
}

/* Styled Bootstrap Icon token colors directly tracking reference design colors */
.feature-icon {
  font-size: 2rem; /* Matches the 32px height aspect ratio scale exactly */
  color: #3b82f6; /* Custom digital blue color break from snapshot image features */
  transition: transform var(--transition-fast) ease;
  line-height: 1;
}

.feature-card:hover .feature-icon {
  transform: scale(1.05);
}

/* Typography configuration referencing architectural system inputs */
.feature-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  letter-spacing: -0.01em;
}

.feature-desc {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
  line-height: 1.5;
  max-width: 280px;
}

/* Mobile fluid breakpoint layout constraints */
@media (max-width: 576px) {
  .feature-card {
    padding: 1.5rem !important;
    min-height: auto;
  }
  
  .feature-title {
    font-size: var(--font-size-lg);
  }
}
</style>