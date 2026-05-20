<template>
  <section id="faq" class="py-5 faq-section">
    <div class="container py-lg-5">
      
      <!-- Top Badge -->
      <div class="d-flex justify-content-center">
        <TopBadge text="Faq" icon="bi-question-circle" />
      </div>

      <!-- Heading -->
      <h2 class="heading-lg fw-bold text-center mb-5">
        Real Estate License Frequently <br class="d-none d-md-block" /> Asked Questions
      </h2>

      <!-- FAQ Accordion List -->
      <div class="faq-container mx-auto">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index" 
          class="faq-item mb-3"
        >
          <details class="faq-details">
            <summary class="faq-summary d-flex align-items-center justify-content-between p-4">
              <span class=" fw-medium">{{ faq.question }}</span>
              <i class="bi bi-chevron-down chevron-icon"></i>
            </summary>
            <div class="faq-content p-4">
              <p class="mb-0 small-text">
                {{ faq.answer }}
              </p>
            </div>
          </details>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>

import TopBadge from '~/components/ui/TopBadge.vue';
import { websiteData } from '~/data/states';
const { faqs } = websiteData;


</script>

<style scoped>

.faq-section{
  background: var(--bg-secondary);
}

.faq-container {
  max-width: 800px;
}

.faq-item {
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  background: transparent;
  transition: border-color var(--transition-base);
}

.faq-item:hover {
  border-color: var(--border-secondary);
}

.faq-details[open] {
  border-color: var(--new-color-primary);
}

.faq-summary {
  list-style: none;
  cursor: pointer;
  outline: none;
}

/* Remove default marker in Chrome/Safari */
.faq-summary::-webkit-details-marker {
  display: none;
}

.chevron-icon {
  color: var(--new-text-muted);
  transition: transform var(--transition-base);
  font-size: 1.1rem;
}

.faq-details[open] .chevron-icon {
  transform: rotate(180deg);
  color: var(--new-color-primary);
}

.faq-content {
  border-top: 1px solid var(--border-primary);
}

/* Smooth content transition simulation */
.faq-content p {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>