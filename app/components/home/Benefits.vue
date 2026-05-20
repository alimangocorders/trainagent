<template>
  <section id="about" class="py-5 bg-dark-custom overflow-hidden">
    <div class="container py-lg-5">
      <div class="row g-5 align-items-center">
        
        <!-- Left Content -->
        <div class="col-lg-6">
          <TopBadge text="Why Train Agents" icon="bi-award" />
          
          <h2 class="heading-lg fw-bold mb-4">
            Benefits of Our Real Estate <br class="d-none d-md-block" /> Training Program
          </h2>
          
          <p class="mb-5 paragraph-text opacity-75">
            Our online learning platform offers expertly developed courses that provide a comprehensive education in real estate.
          </p>

          <div class="benefits-list">
            <div v-for="benefit in benefits" :key="benefit.id" class="benefit-item d-flex mb-4">
              <div class="icon-box me-3" aria-hidden="true">
                <i :class="['bi', benefit.icon]"></i>
              </div>
              <div>
                <h3 class="h5 primary-text fw-bold mb-1">{{ benefit.title }}</h3>
                <p class="mb-0 small opacity-75">{{ benefit.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Image Column -->
        <div class="col-lg-6 position-relative">
          <div class="image-wrapper rounded-4 overflow-hidden shadow-lg">
            <!-- 
              PERFORMANCE UPDATES:
              1. Added width/height attributes (Fixes CLS).
              2. Used loading="lazy" (Fixes Enormous Network Payloads).
              3. Added decodings="async" (Fixes Main-thread work).
            -->
            <img 
              src="/images/real-estate-prep.jpeg" 
              alt="Real Estate student studying curriculum" 
              width="600"
              height="450"
              loading="lazy"
              decoding="async"
              class="img-fluid w-100 h-auto"
            />
          </div>
          
          <!-- Floating State Approved Card -->
          <div class="floating-card p-3 rounded-3 d-flex align-items-center">
            <div class="check-circle me-3" aria-hidden="true">
              <i class="bi bi-check-lg"></i>
            </div>
            <div>
              <div class="fw-bold small">State Approved</div>
              <div class="smallest-text">Certified Curriculum</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { websiteData } from '~/data/states';
const { benefits } = websiteData;
import TopBadge from '~/components/ui/TopBadge.vue';

</script>

<style scoped>
.bg-dark-custom {
  background-color: var(--bg-primary);
}

.icon-box {
  color: var(--new-color-primary);
  font-size: 1.5rem;
  min-width: 40px;
}

.image-wrapper {
  border: 1px solid var(--border-primary);
  background-color: #111; /* Fallback color to prevent flash */
}

.image-wrapper img {
  object-fit: cover;
  aspect-ratio: 4 / 3;
}

.floating-card {
  position: absolute;
  bottom: 30px;
  left: -20px;
  background: var(--card-bg);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-primary);
  min-width: 200px;
  /* GPU Acceleration to reduce main-thread work */
  will-change: transform;
}

.check-circle {
  width: 32px;
  height: 32px;
  background: rgba(46, 204, 113, 0.15);
  color: var(--new-color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(46, 204, 113, 0.3);
}

.smallest-text {
  font-size: 10px;
}

@media (max-width: 991px) {
  .floating-card {
    left: 20px;
    bottom: 20px;
  }
}
</style>