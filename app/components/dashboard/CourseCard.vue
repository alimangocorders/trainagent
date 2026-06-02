<template>
  <div class="course-card" :class="{ 'card-expired': status === 'expired' }">
    
    <div class="card-image-wrapper">
      <img :src="image" :alt="title" class="course-thumb" />
      
      <span v-if="status === 'completed'" class="completed-badge">
        Completed
      </span>
    </div>

    <div class="card-body-content">
      <h3 class="course-title">{{ title }}</h3>

      <div class="course-meta-grid">
        <div class="meta-item text-secondary">
          <i class="bi bi-clock-fill text-success-icon"></i>
          <span>Course Hours: <strong class="text-white">{{ hours }} hours</strong></span>
        </div>
        
        <div class="meta-item">
          <i class="bi bi-calendar-event-fill" :class="status === 'expired' ? 'text-danger-icon' : 'text-success-icon'"></i>
          <span>
            <span :class="{ 'text-expired-label': status === 'expired' }">Expires:</span>
            <strong :class="status === 'expired' ? 'text-danger-highlight' : 'text-white'">{{ expiryDate }}</strong>
          </span>
        </div>
      </div>

      <div class="progress-container-block">
        <div class="progress-text-row">
          <span class="progress-percentage" :class="{ 'text-blue-complete': status === 'completed' || status === 'in-progress' }">
            {{ progress }}% COMPLETE
          </span>
        </div>
        <div class="progress-bar-track">
          <div 
            class="progress-bar-fill" 
            :style="{ width: progress + '%' }"
            :class="{ 'completed-fill': status === 'completed', 'in-progress-fill': status === 'in-progress', 'expired-fill': status === 'expired' }"
          ></div>
        </div>
      </div>

      <div class="card-actions-wrapper">
        <button v-if="status === 'not-started'" class="btn-action btn-lock-start">
          <img src="/images/Lock.svg" alt="lock" class="btn-icon">
          <span>START COURSE</span>
        </button>

        <button v-else-if="status === 'in-progress'" class="btn-action btn-continue">
          <img src="/images/Play.svg" alt="play" class="btn-icon">
          <span>CONTINUE COURSE</span>
        </button>

        <button v-else-if="status === 'expired'" class="btn-action btn-renew">
          <img src="/images/Restart.svg" alt="restart" class="btn-icon">
          <span>RENEW COURSE</span>
        </button>

        <div v-else-if="status === 'completed'" class="completed-action-group">
          <button class="btn-action btn-outline-certificate">
            <!-- Dynamic color mask box changing implicitly alongside theme updates -->
            <span class="btn-icon eye-mask-icon"></span>
            <span>VIEW CERTIFICATE</span>
          </button>
          <button class="btn-action btn-review-material">
            <img src="/images/Notebook.svg" alt="notebook" class="btn-icon">
            <span>REVIEW MATERIAL</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  image: { type: String, default: '/current-course.jpg' },
  hours: { type: [String, Number], default: 30 },
  expiryDate: { type: String, required: true },
  progress: { type: Number, default: 0 },
  status: { 
    type: String, 
    default: 'not-started',
    validator: (value) => ['not-started', 'in-progress', 'completed', 'expired'].includes(value)
  }
})
</script>

<style scoped>
.course-card {
  background-color: var(--bg-nav);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  font-family: var(--font-family);
  transition: border-color var(--transition-base), transform var(--transition-base);
}

.course-card:hover {
  border-color: var(--border-secondary);
}

.card-expired {
  border-color: var(--color-danger);
}

/* Header Image Settings Area */
.card-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--bg-muted);
}

.course-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Floating Status overlay markup rules */
.completed-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: var(--color-success-light);
  color: var(--color-success);
  font-size: var(--font-size-xs);
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 12px;
  text-transform: capitalize;
}

/* Body Information Fields Block Layout */
.card-body-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.course-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
  font-weight: 600;
  line-height: 1.4;
  margin: 0 0 16px 0;
  min-height: 44px;
}

.course-meta-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--font-size-sm);
  color: var(--new-text-secondary);
}

.text-white { 
  color: var(--new-text-primary) !important; 
}
.text-expired-label { 
  color: var(--color-danger) !important; 
}
.text-danger-highlight { 
  color: var(--color-danger) !important; 
  font-weight: 700;
}

.text-success-icon { 
  color: var(--color-success); 
}
.text-danger-icon { 
  color: var(--color-danger); 
}

/* Progress Fill Tracks System lines alignment */
.progress-container-block {
  margin-top: auto;
  margin-bottom: 20px;
}

.progress-text-row {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 6px;
}

.progress-percentage {
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 0.5px;
}

.text-blue-complete {
  color: var(--new-color-primary);
}

.progress-bar-track {
  height: 6px;
  background-color: var(--bg-secondary);
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 3px;
  width: 0;
  transition: width var(--transition-slow);
}

.in-progress-fill, 
.completed-fill {
  background: var(--primary-gradient);
}

.expired-fill {
  background-color: var(--new-text-muted);
}

/* Dynamic Action Button Sizing Engine UI Layouts */
.card-actions-wrapper {
  width: 100%;
}

.btn-action {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 24px;
  font-size: var(--font-size-sm);
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  border: none;
  transition: opacity var(--transition-fast), background-color var(--transition-fast);
}

/* Universal Button Icon Layout Handling Rules */
.btn-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}

/* Contextual Vector Color Mask Switcher (Responsive Eye Theme) */
.eye-mask-icon {
  display: inline-block;
  background-color: var(--new-text-primary);
  -webkit-mask: url('/images/Eye-scan.svg') no-repeat center;
  mask: url('/images/Eye-scan.svg') no-repeat center;
  -webkit-mask-size: contain;
  mask-size: contain;
}

/* Variation Styles setup */
.btn-lock-start {
  background: linear-gradient(to right, #111111, #777777);
  color: white;
  border: 1px solid var(--border-primary);
}

.btn-continue {
  background: var(--primary-gradient);
  color: white;
}

.btn-renew {
  background: linear-gradient(to right, #880000, #220000);
  color: white;
  border: 1px solid #880000;
}

.btn-renew:hover {
  background: linear-gradient(to right, #660101, #310000) !important;
}

/* Completed Stack Variant styling block layouts */
.completed-action-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.btn-outline-certificate {
  background: transparent;
  border: 1px solid var(--border-secondary);
  color: var(--new-text-primary);
  border-radius: 20px;
}

.btn-outline-certificate:hover {
  background-color: var(--bg-secondary);
}

/* Extra hover adjustment for the dynamic eye icon inside outline button */
.btn-outline-certificate:hover .eye-mask-icon {
  background-color: var(--new-text-primary);
}

.btn-review-material {
  background: var(--primary-gradient);
  color: white;
  border-radius: 20px;
}

.btn-action:hover {
  opacity: 0.92;
}
</style>