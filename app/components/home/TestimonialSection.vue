<!-- components/TestimonialsSection.vue -->

<template>
  <section id="testimonaial-section" class="testimonial-section ">
    <div class="testimonial-section-inner container">

      <!-- Section Header -->
      <div class="section-header text-center">
              <TopBadge text="Student Reviews" icon="bi-star" />


        <h2 class="section-title">
          What Our Students Say
        </h2>

        <p class="section-description">
          Join thousands of successful real estate professionals who started their careers with Train Agents.
        </p>
      </div>

      <!-- Swiper -->
      <ClientOnly>
        <Swiper
          :modules="[Navigation]"
          :slides-per-view="1"
          :space-between="24"
          :loop="true"
          :speed="900"
          :navigation="{
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev'
          }"
          :breakpoints="{
            768: {
              slidesPerView: 1
            },

            992: {
              slidesPerView: 2
            }
          }"
          class="testimonial-swiper"
        >
          <SwiperSlide
            v-for="(testimonial, index) in testimonials"
            :key="index"
          >
            <TestimonialCard
              :testimonial="testimonial"
            />
          </SwiperSlide>
        </Swiper>

        <!-- Navigation -->
        <div class="testimonial-navigation">
          <button
            class="testimonial-prev nav-button"
            aria-label="Previous testimonial"
          >
            <i class="bi bi-arrow-left"></i>
          </button>

          <button
            class="testimonial-next nav-button"
            aria-label="Next testimonial"
          >
            <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </ClientOnly>

    </div>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'
import TopBadge from '~/components/ui/TopBadge.vue';


import TestimonialCard from '~/components/ui/TestimonialCard.vue'
import { websiteData } from '~/data/states';
const { testimonials } = websiteData;


</script>

<style scoped>

.testimonial-section {
  overflow: hidden;
  background: var(--bg-primary);
}
.testimonial-section-inner  {
  position: relative;
  overflow: hidden;
  padding: 120px 0;
  background: var(--bg-primary);
}

.section-header {
  max-width: 800px;
  margin: 0 auto 70px;
}


.section-title {
  margin-bottom: 24px;
  color: var(--new-text-primary);
  font-size: 36px;
  font-weight: 700;
  line-height: 1.1;
}

.section-description {
  margin: 0;
  color: var(--new-text-secondary);
  font-size: 16px;
  line-height: 1.8;
}

.testimonial-swiper {
  overflow: visible;
}

.testimonial-navigation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 50px;
}

.nav-button {
  width: 62px;
  height: 62px;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  font-size: 22px;
  transition: all 0.35s ease;
}

.nav-button:hover {
  transform: translateY(-3px);
}

.nav-button:active {
  transform: scale(0.96);
}

@media (max-width: 991px) {
  .testimonial-section {
    padding: 90px 0;
  }

  .section-header {
    margin-bottom: 50px;
  }
}

@media (max-width: 767px) {
  .testimonial-section {
    padding: 70px 0;
  }

  .section-title {
    font-size: 38px;
  }

  .section-description {
    font-size: 16px;
  }

  .nav-button {
    width: 54px;
    height: 54px;
    font-size: 18px;
  }
}
</style>