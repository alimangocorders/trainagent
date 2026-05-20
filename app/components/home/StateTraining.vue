<template>
  <!-- Added an ID for better SEO and deep-linking -->
  <section id="state-courses" class="py-4 py-lg-5 bg-dark-custom">
    <div class="container text-center py-3 py-lg-5">
      
      <!-- Top Badge Component -->
      <TopBadge text="Choose Your State" icon="bi-geo-alt" />

      <h2 class="section-title heading-lg fw-bold mb-3">
        State-Approved Pre-License Training
      </h2>
      
      <p class="section-desc mx-auto mb-4 mb-lg-5">
        We offer state-approved courses for Texas, Washington, and Oregon. Choose your state to see requirements and start your journey.
      </p>

      <div class="row g-3 g-lg-4 justify-content-center">
        <div 
          v-for="course in stateCourses" 
          :key="course.id" 
          class="col-12 col-md-6 col-lg-4"
        >
          <!-- 
            Pass a loading attribute to the card if it contains images.
            Only the first 3 cards should be 'eager', the rest 'lazy'.
          -->
          <HomeStateCard 
            :course="course" 
            :loading="course.id > 3 ? 'lazy' : 'eager'"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>


import { websiteData } from '~/data/states';
import HomeStateCard from '~/components/ui/StateCard.vue';
import TopBadge from '~/components/ui/TopBadge.vue';

const { stateCourses } = websiteData;
</script>

<style scoped>
.bg-dark-custom {
  background-color: var(--bg-secondary);
}



.section-desc {
  max-width: 600px;
  font-size: var(--new-font-size-base);
  line-height: 1.6;
  color: var(--new-text-primary);
  contain: content;
}

/* Optimize grid performance */
.row {
  contain: layout style;
}

@media (max-width: 576px) {
  .section-desc {
    font-size: var(--font-size-sm);
    padding: 0 10px;
  }
}
</style>