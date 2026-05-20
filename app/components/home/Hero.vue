<template>
  <section id="hero" class="hero-section d-flex align-items-center">
    <!-- Video Background -->
    <video 
      autoplay 
      muted 
      loop 
      playsinline 
      class="hero-video"
    >
      <source src="/images/hero-bg.mp4" type="video/mp4" />
      <!-- Fallback for browsers that don't support video -->
      Your browser does not support the video tag.
    </video>

    <!-- Overlay to ensure text readability -->
    <div class="hero-overlay"></div>
    
    <div class="container position-relative z-content">
      <div class="row">
        <div class="col-lg-7">
          <!-- Badge -->
          <!-- <div class="badge-custom mb-4">
            <i class="bi bi-stars me-2"></i>
            State-Approved Online Courses
          </div> -->

          <TopBadge text="State-Approved Online Courses" icon="bi-stars" />


          <!-- Heading -->
          <h1 class="display-3 fw-bold mb-3">
            Online <span class="text-gradient">Real Estate</span> <br />
            License Courses
          </h1>

          <!-- Subtext -->
          <p class="lead mb-5 text-secondary-custom">
            Get your real estate license with state-approved online courses. Join over 
            <span class="fw-semibold">100,000 students</span> who launched their careers with Train Agents.
          </p>

          <!-- CTA Buttons -->
          <div class="d-flex flex-wrap gap-3 mb-5">
            <button class="primary-btns btn btn-gradient px-4 py-2 rounded-pill fw-bold">
              Start Your Journey <i class="bi bi-arrow-right ms-2"></i>
            </button>
            <button class="primary-btns call-btn btn  rounded-pill">
              <i class="bi bi-telephone me-2"></i> Call 866-946-7246
            </button>
          </div>

          <!-- Stats Grid -->
          <div class="row g-3">
            <div v-for="stat in Stats" :key="stat.label" class="col-6 col-md-3">
              <div class="stat-card p-3 text-center rounded-3">
                <h3 class="fw-bold mb-1 text-gradient">{{ stat.value }}</h3>
                <p class="small  mb-0">{{ stat.label }}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import TopBadge from '~/components/ui/TopBadge.vue';
import { websiteData } from '~/data/states';
const { Stats } = websiteData;


</script>

<style scoped>
.hero-section {
  min-height: 85vh;
  position: relative;
  overflow: hidden; 
  background-color: var(--bg-primary) !important;
  padding: var(--spacing-xl) 0;
}

.hero-video {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  transform: translate(-50%, -50%);
  object-fit: cover; 
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--bg-primary) 40%, rgba(0, 0, 0, 0.5) 100%);
  z-index: 1;
}

.z-content {
  z-index: 2; 
}

.text-gradient {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-secondary-custom {
  color: var(--new-text-primary);
  max-width: 500px;
}

.btn-gradient {
  background: var(--primary-gradient);
  border: none;
  color: white;
  transition: transform var(--transition-fast);
}

.btn-gradient:hover {
  transform: translateY(-2px);
  color: white;
}

.stat-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(var(--glass-blur));
}

.primary-btns{
  padding: 12px 32px !important;
}
.call-btn{
  color: var(--new-text-primary);
  border: 1px solid var(--border-primary);
  background: transparent;
}

.call-btn:hover{
  color: var(--text-inverse);
  border: 1px solid var(--border-primary);
  background-color: var(--new-text-primary) !important;
}
</style>