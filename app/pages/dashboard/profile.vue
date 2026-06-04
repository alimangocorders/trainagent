<!-- pages/dashboard/profile.vue -->
<template>
  <div class="profile-viewport-wrapper custom-scrollbar">
    
    <!-- User Branding Banner Hero Module -->
    <header class="profile-identity-hero position-relative overflow-hidden flex-shrink-0">
      <div class="identity-gradient-backdrop"></div>
      
      <div class="identity-content-row d-flex gap-3 align-items-end justify-content-between flex-wrap">
        <div class="user-meta-core d-flex align-items-center justify-content-between gap-4">
          <div class="avatar-fallback-circle d-flex align-items-center justify-content-center flex-shrink-0">
            <span class="initials-text">TT</span>
          </div>
          <div class="name-column">
            <h2 class="user-fullname m-0">Test Teast</h2>
            <span class="user-handle-text">@livetest</span>
          </div>
        </div>
        
        <div class="date-birth-badge d-flex align-items-center gap-2">
          <i class="bi bi-calendar-event badge-icon"></i>
          <div class="d-flex flex-column">
            <span class="badge-label-caption">DATE OF BIRTH</span>
            <span class="badge-value-text">Jan 20, 2020</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Clean Layout Split Sections -->
    <main class="sections-stack-container">
      
      <!-- Contact Details Segment -->
      <section class="profile-layout-segment">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <i class="bi bi-person panel-header-icon"></i>
          <h3 class="panel-section-title m-0">Contact Information</h3>
        </div>
        
        <div class="contact-grid-matrix">
          <div class="grid-meta-cell">
            <span class="cell-label">EMAIL ADDRESS</span>
            <p class="cell-content">emarty29@gmail.com</p>
          </div>
          <div class="grid-meta-cell">
            <span class="cell-label">PHONE NUMBER</span>
            <p class="cell-content">111-111-1111</p>
          </div>
          <div class="grid-meta-cell">
            <span class="cell-label">DRIVER'S LICENSE</span>
            <p class="cell-content">111</p>
          </div>
          
          <!-- Row Break Element Boundary -->
          <div class="grid-meta-cell row-break-cell">
            <span class="cell-label">STREET ADDRESS</span>
            <p class="cell-content">4116 103rd Ave SE #B</p>
          </div>
          <div class="grid-meta-cell">
            <span class="cell-label">CITY</span>
            <p class="cell-content">Lake Stevens</p>
          </div>
          <div class="grid-meta-cell">
            <span class="cell-label">STATE</span>
            <p class="cell-content">Washington</p>
          </div>
          <div class="grid-meta-cell">
            <span class="cell-label">ZIP</span>
            <p class="cell-content">98258</p>
          </div>
        </div>
      </section>

      <!-- Course Transcript Segment -->
      <section class="profile-layout-segment">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <i class="bi bi-journal-text panel-header-icon"></i>
          <h3 class="panel-section-title m-0">Transcript</h3>
        </div>

        <ProfileTable :headers="transcriptHeaders" :items="transcripts">
          <!-- Custom Progress Rails Layout Override -->
          <template #progress="{ value }">
            <div class="table-progress-wrapper d-flex align-items-center gap-2">
              <div class="progress-bar-rail flex-grow-1 position-relative">
                <div class="progress-bar-fill" :style="{ width: value + '%' }" :class="{ 'fill-completed': value === 100 }"></div>
              </div>
              <span class="progress-metric-label flex-shrink-0 text-end">{{ value }}%</span>
            </div>
          </template>

          <!-- Action pill configurations with custom pure CSS Tooltips -->
          <template #actions>
            <div class="table-actions-group d-flex align-items-center justify-content-end gap-2">
              <button class="action-btn-pill">
                Track exams
              </button>
              <button class="action-btn-icon d-flex align-items-center justify-content-center" data-tooltip="Change Period">
                <i class="bi bi-calendar3"></i>
              </button>
            </div>
          </template>
        </ProfileTable>
      </section>

      <!-- Financial Log Segment -->
      <section class="profile-layout-segment">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <i class="bi bi-credit-card panel-header-icon"></i>
          <h3 class="panel-section-title m-0">Transactions</h3>
        </div>

        <ProfileTable :headers="transactionHeaders" :items="transactions">
          <!-- Custom green inspect eye button mapping override with Tooltip -->
          <template #actions>
            <div class="d-flex justify-content-end align-items-center pe-2">
              <button class="invoice-inspect-icon-btn d-flex align-items-center justify-content-center" data-tooltip="View Invoice">
                <i class="bi bi-eye"></i>
              </button>
            </div>
          </template>
        </ProfileTable>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProfileTable from '~/components/dashboard/ProfileTable.vue'

definePageMeta({
  layout: 'dashboard'
})

const transcriptHeaders = ref([
  { label: 'Course Name', key: 'courseName' },
  { label: 'Status', key: 'status' },
  { label: 'Start Date', key: 'startDate' },
  { label: 'Completion', key: 'completion' },
  { label: 'Time To Complete', key: 'timeToComplete', align: 'center' },
  { label: 'Expiration Date', key: 'expirationDate' },
  { label: 'Progress', key: 'progress' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transcripts = ref([
  { courseName: 'Legal Update II (2026-2027) Course #42040 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 31, 2027', progress: 0 },
  { courseName: 'Legal Update I (2026-2027) Course #42039 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 21, 2027', progress: 0 },
  { courseName: 'Principles of Real Estate II 122', status: 'InProgress', startDate: 'Aug 05, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Sep 1, 2026', progress: 67 },
  { courseName: 'Real Estate Practices', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jul 22, 2026', progress: 2 },
  { courseName: 'APRIL PL TEST COURSE', status: 'InProgress', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jun 2, 2026', progress: 44 },
  { courseName: 'Texas Real Estate Brokerage 751', status: 'Completed', startDate: 'Jan 05, 2026', completion: 'Apr 30, 2027', timeToComplete: '0.00', expirationDate: 'Apr 15, 2026', progress: 100 }
])

const transactionHeaders = ref([
  { label: 'Invoice #', key: 'invoice' },
  { label: 'Products', key: 'products' },
  { label: 'Transaction Amount', key: 'amount' },
  { label: 'Transaction Date', key: 'date' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transactions = ref([
  { invoice: 'INV-7687', products: 'August 2018 Test - Texas Real Estate Brokerage 751', amount: '$2.00', date: 'Apr 28, 2026' },
  { invoice: '3205', products: 'Legal Update II (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 31, 2026' },
  { invoice: '3204', products: 'Legal Update I (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 21, 2026' },
  { invoice: '2995', products: 'Proctoring for course Texas Law of Contracts 1251', amount: '$15.00', date: 'Nov 17, 2025' },
  { invoice: '1944', products: 'Texas Law of Contracts 1251', amount: '$15.00', date: 'Aug 20, 2025' }
])
</script>

<style scoped>
.profile-viewport-wrapper {
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  background-color: var(--bg-page, #0a0a0a);
}



.sections-stack-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

/* ==========================================================================
   USER IDENTITY HERO STYLING
   ========================================================================== */
.profile-identity-hero {
  background-color: var(--glass-bg, #0d0d0e);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-lg, 12px);
  min-height: 220px;
  padding: 24px;
  display: flex;
  align-items: flex-end;
}

.identity-gradient-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 62%;
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9 0%, #2ecc71 100%));
}

.identity-content-row {
  width: 100%;
  position: relative;
  z-index: 2;
}

.avatar-fallback-circle {
  width: 86px;
  height: 86px;
  background-color: var(--bg-page, #0a0a0a);
  border: 4px solid var(--bg-page, #0a0a0a);
  border-radius: 50%;
  box-shadow: var(--shadow-md);
}

@media (min-width: 576px) {
  .avatar-fallback-circle {
    width: 96px;
    height: 96px;
  }
}

.initials-text {
  color: var(--new-text-primary, #f1f5f9);
  font-size: 24px;
  font-weight: 700;
}

.user-fullname {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-xl, 20px);
  font-weight: 600;
  letter-spacing: -0.3px;
}

.user-handle-text {
  color: var(--new-text-muted, #64748b);
  font-size: var(--font-size-xs, 11px);
  display: block;
  margin-top: 2px;
}

.date-birth-badge {
  background-color: var(--bg-page, #0a0a0a);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-sm, 6px);
  padding: 8px 16px;
}

.badge-icon {
  color: var(--new-color-primary, #4a90d9);
  font-size: 14px;
}

.badge-label-caption {
  font-size: 8px;
  font-weight: 700;
  color: var(--new-text-muted, #64748b);
  letter-spacing: 0.5px;
}

.badge-value-text {
  font-size: var(--font-size-xs, 11px);
  font-weight: 600;
  color: var(--new-text-primary, #f1f5f9);
}

/* ==========================================================================
   SEGMENT HEADERS
   ========================================================================== */
.profile-layout-segment {
  width: 100%;
}

.panel-header-row {
  margin-bottom: 18px;
  padding-bottom: 8px;
}

.panel-header-icon {
  font-size: var(--font-size-xl, 20px);
  color: var(--new-color-primary, #4a90d9);
}

.panel-section-title {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-md, 16px);
  font-weight: 600;
}

/* ==========================================================================
   RESPONSIVE CONTACT INFO MATRIX LAYOUT
   ========================================================================== */
.contact-grid-matrix {
  display: grid;
  grid-template-columns: 1fr; /* Default mobile layer cascade layout */
  gap: 20px;
  background-color: var(--glass-bg, #0d0d0e);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-lg, 12px);
  padding: 20px;
}

@media (min-width: 480px) {
  .contact-grid-matrix {
    grid-template-columns: repeat(2, 1fr);
  }
  .row-break-cell {
    grid-column: 1 / span 2;
  }
}

@media (min-width: 992px) {
  .contact-grid-matrix {
    grid-template-columns: repeat(3, 1fr);
    padding: 28px;
    gap: 24px;
  }
  .row-break-cell {
    grid-column: 1 / span 2;
  }
}

.grid-meta-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cell-label {
  font-size: 9px;
  font-weight: 700;
  color: var(--new-text-muted, #64748b);
  letter-spacing: 0.5px;
}

.cell-content {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
  margin: 0;
  word-break: break-all;
}

/* ==========================================================================
   PROGRESS BAR CONTROLS
   ========================================================================== */
.table-progress-wrapper {
  width: 100px;
}

.progress-bar-rail {
  height: 4px;
  background-color: var(--bg-secondary, #111111);
  border-radius: 2px;
}

.progress-bar-fill {
  height: 100%;
  background-color: var(--new-text-muted, #64748b);
  border-radius: 2px;
}

.progress-bar-fill.fill-completed {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
}

.progress-metric-label {
  font-size: var(--font-size-xs, 11px);
  font-weight: 600;
  color: var(--new-text-muted, #64748b);
  width: 28px;
}

/* Button & Action Pill Component Layout Styles */
.action-btn-pill {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
  border: none;
  color: white;
  font-size: 9px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
}

.action-btn-pill:hover {
  opacity: 0.9;
}

.action-btn-icon {
  background-color: transparent;
  border: 1px solid var(--border-primary, #343434);
  color: var(--new-color-success, #2ecc71);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: var(--font-size-xs, 11px);
  cursor: pointer;
}

.action-btn-icon:hover {
  background-color: rgba(46, 204, 113, 0.1);
}

.invoice-inspect-icon-btn {
  background-color: transparent;
  border: none;
  color: var(--new-color-primary, #4a90d9);
  font-size: var(--font-size-sm, 13px);
  cursor: pointer;
  transition: transform var(--transition-fast, 0.15s ease);
}

.invoice-inspect-icon-btn:hover {
  transform: scale(1.1);
}

/* ==========================================================================
   CSS-DRIVEN MICRO-TOOLTIP POINTER
   ========================================================================== */
[data-tooltip] {
  position: relative;
}

[data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 135%;
  right: 0;
  white-space: nowrap;
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-primary, #f1f5f9);
  font-size: 10px;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: var(--border-radius-sm, 6px);
  border: 1px solid var(--border-primary, #343434);
  box-shadow: var(--shadow-md);
  opacity: 0;
  pointer-events: none;
  transform: translateY(4px);
  transition: opacity var(--transition-fast, 0.15s ease), transform var(--transition-fast, 0.15s ease);
  z-index: var(--z-dropdown, 1100);
}

[data-tooltip]:hover::after {
  opacity: 1;
  transform: translateY(0);
}

/* Layout Core Adjustments */
.name-column {
  margin-top: 60px;
}

@media (max-width: 447px) {
  .name-column {
    margin-top: 0px;
  }

  .user-fullname {
  color: white;
  font-size: var(--font-size-xl, 20px);
  font-weight: 600;
  letter-spacing: -0.3px;
}

.user-handle-text {
  color: white;
  font-size: var(--font-size-xs, 11px);
  display: block;
  margin-top: 2px;
}
}



/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-primary, #343434); border-radius: 6px; }
</style>