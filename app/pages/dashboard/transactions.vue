<template>
  <div class="transactions-page-viewport custom-scrollbar">
    
    <header class="section-title-wrapper d-flex align-items-center gap-2">
      <div class="section-icon-container d-flex align-items-center justify-content-center">
        <i class="bi bi-credit-card"></i>
      </div>
      <h1 class="page-main-heading m-0">Transactions</h1>
    </header>

    <main class="transactions-table-card animate-fade-in">
      <ProfileTable :headers="transactionHeaders" :items="transactions">
        <template #status="{ value }">
          <span class="badge-completed status-pill-badge">
            {{ value }}
          </span>
        </template>

        <template #actions="{ item }">
          <div class="d-flex justify-content-end align-items-center pe-2">
            <button 
              @click="viewInvoiceDetails(item)"
              class="invoice-inspect-btn d-flex align-items-center justify-content-center" 
              data-tooltip="View Invoice"
            >
              <i class="bi bi-eye"></i>
            </button>
          </div>
        </template>
      </ProfileTable>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProfileTable from '~/components/dashboard/ProfileTable.vue'

definePageMeta({
  layout: 'dashboard'
})

const transactionHeaders = ref([
  { label: 'Status', key: 'status' },
  { label: 'Products', key: 'products' },
  { label: 'Transaction Amount', key: 'amount' },
  { label: 'Transaction Date', key: 'date' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transactions = ref([
  { id: '7687', status: 'Successed', products: 'August 2018 Test - Texas Real Estate Brokerage 751', amount: '$2.00', date: 'Apr 28, 2026' },
  { id: '3205', status: 'Successed', products: 'Legal Update II (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 31, 2026' },
  { id: '3204', status: 'Successed', products: 'Legal Update I (2026-2027) 4 Hours CE Credit', amount: '$15.00', date: 'Jan 21, 2026' }
])

const viewInvoiceDetails = (item) => {
  navigateTo({
    path: '/dashboard/invoices',
    query: {
      id: item.id,
      products: item.products,
      amount: item.amount,
      date: item.date
    }
  })
}
</script>

<style scoped>
.transactions-page-viewport {
  font-family: var(--font-family);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  background-color: transparent;
}

.section-icon-container {
  width: 24px;
  height: 24px;
  color: var(--new-color-primary);
  font-size: var(--font-size-lg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-main-heading {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  letter-spacing: -0.2px;
}

.transactions-table-card {
  width: 100%;
  border-radius: var(--border-radius-sm);
  overflow: hidden;
}

/* Tooltip System (Matched to profile.vue) */
[data-tooltip] {
  position: relative;
}

[data-tooltip]::before {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0; /* Aligned right to match table action buttons */
  transform: scale(0.92);
  background-color: #1e293b;
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transform-origin: bottom right;
  transition: opacity 0.15s cubic-bezier(0.16, 1, 0.3, 1), transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
}

[data-tooltip]::after {
  content: "";
  position: absolute;
  bottom: calc(100% + 3px);
  right: 10px;
  transform: translateY(2px);
  border-width: 5px 5px 0;
  border-style: solid;
  border-color: #1e293b transparent transparent;
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transition: opacity 0.12s cubic-bezier(0.16, 1, 0.3, 1);
}

[data-tooltip]:hover::before {
  opacity: 1;
  transform: scale(1);
}

[data-tooltip]:hover::after {
  opacity: 1;
  transform: translateY(0);
}


.invoice-inspect-btn {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  border: 1px solid var(--border-primary);
  font-size: var(--new-font-size-base);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-base);
}

.invoice-inspect-btn:hover {
  background: var(--primary-gradient);
  border: 1px solid var(--primary-gradient);
  -webkit-text-fill-color: #ffffff; 
}

.animate-fade-in {
  animation: fadeIn var(--transition-base) cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}


.status-pill-badge {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 12px;
  font-size: 9px;
  font-weight: 600;
  text-align: center;
  min-width: 74px;
}

.badge-completed {
    background-color: var(--new-color-primary-light, rgba(46, 204, 113, 0.12));
    color: var(--status-text-1);
    border: 1px solid rgba(46, 204, 113, 0.25);
}
</style>