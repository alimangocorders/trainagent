<!-- app/pages/dashboard/certificates.vue -->
<template>
  <div class="certificates-page">
    <!-- Header Area -->
    <div class="page-header">
      <h1 class="page-title">Certificates</h1>
      <p class="page-subtitle">View and download your earned real estate course certificates.</p>
    </div>

    <!-- Empty State / Placeholder Matching home_2.jpg Aesthetic -->
    <div class="certificates-card">
      <div class="empty-state">
        <div class="icon-wrapper">
          <!-- Award/Certificate Icon placeholder -->
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34"/><path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 2.3-1.5 4.1-3.5 4.4v1.2c0 .5-.4 1-.9 1h-2.2c-.5 0-.9-.4-.9-1v-1.2c-2-.3-3.5-2.1-3.5-4.4A4.5 4.5 0 0 1 12 2z"/></svg>
        </div>
        <h3>No Certificates Available Yet</h3>
        <p>Complete 100% of your course requirements and passing exams to unlock your official state certificates.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// Force Nuxt to keep the dashboard sidebar and top header active on this view
definePageMeta({
  layout: 'dashboard'
})
</script>

<style scoped>
.page-header {
  margin-bottom: 30px;
}

.page-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 5px;
}

.page-subtitle {
  color: #718096;
  font-size: 0.95rem;
}

/* Matching the container panels in home_2.jpg */
.certificates-card {
  background-color: #111418;
  border: 1px solid #1a1f26;
  border-radius: 12px;
  padding: 60px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.empty-state {
  max-width: 400px;
}

.icon-wrapper {
  color: #4a5568;
  margin-bottom: 20px;
  display: inline-flex;
  padding: 20px;
  background: #0c0f12;
  border-radius: 50%;
}

.empty-state h3 {
  font-size: 1.25rem;
  color: #ffffff;
  margin-bottom: 10px;
}

.empty-state p {
  color: #a0aec0;
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>