<template>
  <section id="hero" class="hero-section d-flex align-items-center justify-content-center">
    <video 
      autoplay 
      muted 
      loop 
      playsinline 
      class="hero-video"
    >
      <source src="/images/hero-bg.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>

    <div class="hero-overlay"></div>
    
    <div class="container position-relative z-content">
      <div class="row">
        <div class="col-12  col-xxl-10 mx-auto text-center">

          <div class="d-flex justify-content-center mb-3 mb-md-4">
            <TopBadge text="State-Approved Online Courses" icon="bi-stars" />
          </div>

          <h1 class="hero-title fw-bold mb-3">
            Online <span class="text-gradient">Real Estate</span> License <br class="d-none d-md-block" /> Courses
          </h1>

          <p class="hero-subtitle text-secondary-custom mx-auto mb-4 mb-md-5">
            Get your real estate license with state-approved online courses. Join over 
            <span class="fw-semibold text-white-contrast">100,000 students</span> who launched their careers with Train Agents.
          </p>
          
          <div class="training-grid-wrapper">
            <HomeStateTraining />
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
  /* Fluid scaling minimum height for cleaner viewport fitting across devices */
  min-height: 90vh;
  position: relative;
  overflow: hidden; 
  background-color: var(--bg-primary) !important;
  padding: clamp(40px, 6vw, 90px) 0;
  display: flex;
  align-items: center;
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
  /* Blends linear & radial values cleanly into dark mode canvas spaces */
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0) 30%, var(--bg-primary) 95%),
              linear-gradient(90deg, var(--bg-primary) 40%, rgba(0, 0, 0, 0.5) 100%);
  z-index: 1;
}

.z-content {
  z-index: 2; 
}

/* Fluid responsive type constraints prevent header text blowout on small devices */
.hero-title {
  font-size: clamp(2rem, 5vw, 3.75rem);
  line-height: 1.15;
  color: var(--new-text-primary);
  letter-spacing: -0.02em;
}

.text-gradient {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.text-secondary-custom {
  color: var(--new-text-secondary);
  max-width: 620px;
  width: 100%;
  font-size: clamp(0.95rem, 1.5vw, 1.15rem);
  line-height: 1.6;
}

html.dark .text-white-contrast {
  color: #ffffff !important;
}

.training-grid-wrapper {
  width: 100%;
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

/* Fallback preservation of remaining styles requested by implementation */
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
.primary-btns {
  padding: 12px 32px !important;
}
.call-btn {
  color: var(--new-text-primary);
  border: 1px solid var(--border-primary);
  background: transparent;
}
.call-btn:hover {
  color: var(--text-inverse);
  border: 1px solid var(--border-primary);
  background-color: var(--new-text-primary) !important;
}
</style>