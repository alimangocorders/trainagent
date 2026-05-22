<template>
  <section id="state-courses">
    <div class="container text-center pt-2 pt-lg-4 px-2 px-sm-3">
      
      <div class="row g-3 g-sm-4 justify-content-center">
        <div 
          v-for="course in stateCourses" 
          :key="course.id" 
          class="col-12 col-sm-6 col-lg-4 d-flex align-items-stretch"
        >
          <HomeStateCard 
            :course="course" 
            :loading="course.id > 3 ? 'lazy' : 'eager'"
            class="w-100"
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

/* Row rendering performance isolation layers */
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