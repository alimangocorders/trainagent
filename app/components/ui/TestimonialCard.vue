<!-- components/TestimonialCard.vue -->

<template>
  <div class="testimonial-card">

    <!-- Top -->
    <div class="card-top">

      <!-- Stars -->
      <div class="stars-wrapper">
        <i
          v-for="i in 5"
          :key="i"
          class="bi bi-star-fill"
        ></i>
      </div>

      <!-- Text -->
      <blockquote class="testimonial-text">
        "{{ testimonial.text }}"
      </blockquote>
    </div>

    <!-- Bottom -->
    <div class="card-bottom">

      <!-- Avatar -->
      <div class="avatar-wrapper">
        <img
          :src="testimonial.avatar"
          :alt="testimonial.name"
          loading="lazy"
          width="60"
          height="60"
        />
      </div>

      <!-- User -->
      <div class="user-content">
        <h3 class="user-name">
          {{ testimonial.name }}
        </h3>

        <p class="user-role">
          {{ testimonial.role }}
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
defineProps({
  testimonial: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.testimonial-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 30px;
  height: 100%;
  height: 280px;
  padding: 42px;
  border-radius: 16px;
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  backdrop-filter: blur(10px);
  transition: all 0.4s ease;
}

.testimonial-card:hover {
  transform: translateY(-6px);
  border-color: var(--border-secondary);
}


.stars-wrapper {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 36px;
}

.stars-wrapper i {
  color: #ffc107;
  font-size: 20px;
}

.testimonial-text {
  margin: 0;
  color: var(--new-text-secondary);
    font-size: var(--font-size-md) !important;
  font-style: italic;
  line-height: 1.8;
  font-weight: 400;
}



.card-bottom {
  display: flex;
  align-items: center;
}

.avatar-wrapper {
  flex-shrink: 0;
  margin-right: 18px;
}

.avatar-wrapper img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.08);
}

.user-content {
  flex: 1;
}

.user-name {
  margin: 0 0 6px;
  color: var(--new-text-primary);
  font-size: 16px;
  font-weight: 700;
}

.user-role {
  margin: 0;
  color: var(--new-text-secondary);
  font-size: 14px;
}





@media (max-width: 991px) {
  .testimonial-card {
    min-height: 360px;
    padding: 34px;
  }

  .testimonial-text {
    font-size: 20px;
  }
}

@media (max-width: 767px) {
  .testimonial-card {
    min-height: auto;
    padding: 28px;
    border-radius: 24px;
  }

  .stars-wrapper {
    margin-bottom: 26px;
  }

  .testimonial-text {
    font-size: 18px;
    line-height: 1.7;
  }

  .card-bottom {
    margin-top: 36px;
  }

  .avatar-wrapper img {
    width: 54px;
    height: 54px;
  }

  .user-name {
    font-size: 18px;
  }
}
</style>