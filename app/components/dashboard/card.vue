<template>
  <div class="ta-course-card d-flex flex-column">
    <!-- Image & Badges Container -->
    <div class="ta-course-img-wrap">
      <span v-if="badge" class="ta-course-tag" :class="`tag-${badge.toLowerCase()}`">
        {{ badge }}
      </span>
      <span v-if="expired" class="ta-course-tag tag-expired">
        Expired — New Version Available
      </span>

      <NuxtImg 
        v-if="image"
        :src="image" 
        :alt="title" 
        class="ta-course-img"
        format="webp" 
        quality="80" 
        width="400" 
        height="225" 
        loading="lazy" 
      />
      <div v-else class="ta-course-img-placeholder"></div>
    </div>

    <!-- Card Body Content Container -->
    <div class="ta-course-body p-3 d-flex flex-column flex-grow-1">
      <h3 class="fw-semibold text-primary-theme small mb-3 ta-course-title">
        {{ title }}
      </h3>
      
      <!-- Meta Information Strip (Hours & Price & Details link) -->
      <div class="ta-meta-row d-flex align-items-center justify-content-between mb-3">
        <div>
          <span class="ta-course-hours">{{ hours }} hrs</span><br>
          <span class="fw-bold text-primary-theme ta-course-price">${{ price }}</span>
        </div>

        <NuxtLink :to="detailsUrl" class="ta-details-link">
          Details
          <i class="bi bi-arrow-up-right"></i>
        </NuxtLink>
      </div>

      <!-- Action Button wrapper pushed directly to absolute bottom alignment -->
      <button
        class="ta-btn-purchase w-100 mt-auto"
        @click="$emit('purchase')"
      >
        Purchase Now
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: { type: [String, Number], required: true },
  image: { type: String, default: "" },
  title: { type: String, required: true },
  hours: { type: [String, Number], default: 0 },
  price: { type: [String, Number], required: true },
  badge: { type: String, default: "" },
  expired: { type: Boolean, default: false },
  detailsUrl: { type: String, default: "#" },
});

defineEmits(['purchase']);
</script>

<style scoped>
/* Main Structural Wrapper */
.ta-course-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  transition: transform var(--transition-base);
  height: 100%; /* Spans full height inside wrapper column grid */
}

.ta-course-card:hover {
  transform: translateY(-4px);
}

/* Image Wrapper Setup */
.ta-course-img-wrap {
  position: relative;
  height: 140px;
  overflow: hidden;
  flex-shrink: 0; /* Prevents image from squishing down if title is exceptionally long */
}

.ta-course-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ta-course-img-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a3a5c 0%, #2ECC71 100%);
  opacity: 0.75;
}

/* Badges Layout */
.ta-course-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 10px;
  border-radius: 50px;
  font-size: 10px;
  font-weight: 700;
  z-index: 2;
}

.tag-even,
.tag-new { 
  background: var(--new-color-primary); 
  color: white; 
}

.tag-platinum {
  background: #6366f1;
  color: white;
}

.tag-gold {
  background: #d97706;
  color: white;
}

.tag-sale {
  background: #dc2626;
  color: white;
}

.tag-expired { 
  background: #f39c12; 
  color: white; 
  font-size: 9px; 
  right: 8px;
  left: auto;
}

/* Flex Body Content Structure */
.ta-course-body {
  display: flex;
  flex-direction: column;
}

.ta-course-title {
  margin: 0;
  line-height: 1.4;
}

/* Meta Data Strip */
.ta-meta-row {
  margin-top: auto; /* Pushes meta indicators and buy button collectively downward */
}

.ta-course-hours {
  font-size: 11px;
  color: var(--text-secondary);
}

.ta-course-price {
  font-size: var(--font-size-md);
}

/* Action Links & Buttons styling */
.ta-details-link {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color 0.2s ease;
}

.ta-details-link:hover { 
  color: #0160b4; 
}

.ta-btn-purchase {
  background: var(--primary-gradient);
  border: none;
  color: white;
  padding: 10px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity var(--transition-base);
  flex-shrink: 0;
}

.ta-btn-purchase:hover { 
  opacity: 0.9; 
}

.text-primary-theme { 
  color: var(--new-text-primary); 
}
</style>