<template>
  <section id="resources" class="py-5 resource-section">
    <div class="container py-lg-5 text-center">
      
      <div>
        <TopBadge text="Resources" icon="bi-book" />
      </div>

      <h2 class="heading-lg fw-bold mb-3">
        Real Estate License Guides & Career Resources
      </h2>
      
      <p class="section-subtitle mx-auto mb-5">
        Expert guides, exam tips, and career strategies to help you succeed in your real estate journey.
      </p>

      <!-- Grid Layout -->
      <div class="row g-4 mb-5 text-start">
        <div 
          v-for="resource in resources" 
          :key="resource.id" 
          class="col-12 col-md-6 col-lg-4"
        >
          <ResourceCard :resource="resource" />
        </div>
      </div>

      <!-- Load More Button -->
      <button class="btn btn-load-more rounded-pill px-5 py-2 fw-bold">
        Load more
      </button>

    </div>
  </section>
</template>

<script setup>
import TopBadge from '~/components/ui/TopBadge.vue';
import ResourceCard from '~/components/ui/ResourceCard.vue';

// Mock data based on the provided image
import { websiteData } from '~/data/states';
const { resources } = websiteData;

</script>

<style scoped>
.resource-section{
  background: var(--bg-secondary);
}
.section-subtitle {
  max-width: 600px;
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
}

.btn-load-more {
  background: var(--primary-gradient);
  color: white;
  border: none;
  transition: opacity var(--transition-base);
}

.btn-load-more:hover {
  opacity: 0.9;
  color: white;
}
</style>