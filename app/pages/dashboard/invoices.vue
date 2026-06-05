<template>
  <div class="invoices-page-viewport custom-scrollbar">
    
    <header class="page-title-block">
      <h1 class="page-main-heading m-0">Invoices</h1>
      <p class="page-sub-heading m-0">View your purchase history and receipts</p>
    </header>

    <main class="invoices-stack-container">
      <div 
        v-for="invoice in invoices" 
        :key="invoice.id" 
        class="invoice-collapse-wrapper"
        :class="{ 'is-expanded': activeInvoiceId === invoice.id }"
      >
        <div 
          @click="toggleInvoice(invoice.id)" 
          class="invoice-row-header d-flex align-items-center justify-content-between"
        >
          <div class="d-flex align-items-center gap-2">
            <span class="invoice-title-meta">Invoice #{{ invoice.invoiceNumber }}</span>
            <span class="meta-dot">•</span>
            <span class="invoice-date-meta">{{ invoice.invoiceDate }}</span>
          </div>
          
          <div class="d-flex align-items-center gap-3">
            <span class="status-pill-paid">
              <span class="status-dot"></span>
              {{ invoice.status }}
            </span>
            <span class="invoice-total-preview">${{ invoice.total.toFixed(2) }}</span>
            <i class="bi bi-chevron-down accordion-arrow-icon"></i>
          </div>
        </div>

        <div class="invoice-expansion-panel">
          <div class="invoice-inner-receipt-card">
            
            <div class="receipt-branding-row d-flex justify-content-between align-items-start">
              <div class="d-flex align-items-center gap-3">
                <div class="brand-avatar-circle d-flex align-items-center justify-content-center">
                  <i class="bi bi-mortarboard-fill"></i>
                </div>
                <div>
                  <h3 class="company-name-label m-0">Train Agents</h3>
                  <p class="company-sub-label m-0">Professional Licensing Services</p>
                </div>
              </div>
              <div class="text-end">
                <span class="invoice-large-tag">INVOICE</span>
                <h2 class="invoice-id-heading m-0">#{{ invoice.invoiceNumber }}</h2>
                <span class="invoice-issue-date">Date: {{ invoice.invoiceDate }}</span>
              </div>
            </div>

            <div class="receipt-addresses-grid">
              <div>
                <span class="grid-section-caption">TRAIN AGENTS INFO</span>
                <h4 class="address-entity-name m-0">Train Agents LLC</h4>
                <p class="address-details-body m-0">
                  123 Education Plaza, Suite 400<br />
                  Austin, TX 78701
                </p>
                <span class="address-email-link">{{ invoice.companyEmail }}</span>
              </div>
              <div>
                <span class="grid-section-caption">PURCHASED BY</span>
                <h4 class="address-entity-name m-0">{{ invoice.customerName }}</h4>
                <p class="address-details-body m-0">
                  456 Learner Lane<br />
                  Houston, TX 77002
                </p>
                <span class="address-email-link">{{ invoice.customerEmail }}</span>
              </div>
            </div>

            <div class="receipt-ledger-table">
              <div class="ledger-header-row d-flex justify-content-between">
                <span>DESCRIPTION</span>
                <span>PRICE</span>
              </div>
              <div 
                v-for="(item, idx) in invoice.lineItems" 
                :key="idx" 
                class="ledger-body-row d-flex justify-content-between align-items-center"
              >
                <span class="ledger-item-title">{{ item.description }}</span>
                <span class="ledger-item-cost">${{ item.price.toFixed(2) }}</span>
              </div>
            </div>

            <div class="receipt-summary-block d-flex flex-column align-items-end">
              <div class="summary-line-row d-flex justify-content-between">
                <span class="summary-line-label">Subtotal</span>
                <span class="summary-line-value">${{ invoice.subtotal.toFixed(2) }}</span>
              </div>
              <div class="summary-line-row d-flex justify-content-between border-item-proctor">
                <span class="summary-line-label">Proctoring Fee</span>
                <span class="summary-line-value">${{ invoice.proctoringFee.toFixed(2) }}</span>
              </div>
              <div class="summary-line-row total-row d-flex justify-content-between">
                <span class="total-label">Total</span>
                <span class="total-value">${{ invoice.total.toFixed(2) }}</span>
              </div>
            </div>

            <div class="receipt-footer-action-bar d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div class="payment-success-msg d-flex align-items-center gap-2">
                <i class="bi bi-check-circle-fill"></i>
                <span>Payment completed successfully</span>
              </div>
              <div class="d-flex align-items-center gap-3 operations-buttons-group">
                <button @click="downloadPdf(invoice)" class="btn-receipt-download d-flex align-items-center gap-2">
                  <i class="bi bi-download"></i>
                  Download PDF
                </button>
                <button @click="printReceipt" class="btn-receipt-print d-flex align-items-center gap-2">
                  <i class="bi bi-printer"></i>
                  Print Receipt
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

definePageMeta({
  layout: 'dashboard'
})

const route = useRoute()
const activeInvoiceId = ref(1)

const invoices = ref([
  {
    id: 1,
    invoiceNumber: '2995',
    invoiceDate: 'November 17, 2020',
    status: 'Paid',
    subtotal: 0.00,
    proctoringFee: 15.00,
    total: 15.00,
    companyEmail: 'support@trainagents.com',
    customerName: 'Test Teast',
    customerEmail: 'test.teast@example.com',
    lineItems: [
      { description: 'Proctoring for course: Texas Law of Contracts 1251', price: 0.00 }
    ]
  }
])

onMounted(() => {
  if (route.query.id) {
    const queryAmount = parseFloat(route.query.amount?.replace(/[^0-9.-]+/g, '')) || 0.00
    
    invoices.value = [
      {
        id: 1,
        invoiceNumber: route.query.id,
        invoiceDate: route.query.date || 'November 17, 2020',
        status: 'Paid',
        subtotal: 0.00,
        proctoringFee: queryAmount,
        total: queryAmount,
        companyEmail: 'support@trainagents.com',
        customerName: 'Test Teast',
        customerEmail: 'test.teast@example.com',
        lineItems: [
          { description: route.query.products || 'Proctoring for course: Texas Law of Contracts 1251', price: 0.00 }
        ]
      }
    ]
    activeInvoiceId.value = 1
  }
})

const toggleInvoice = (id) => {
  activeInvoiceId.value = activeInvoiceId.value === id ? null : id
}

const downloadPdf = (invoice) => {
  console.log(`Downloading PDF stream map for Invoice Profile token wrapper reference: ${invoice.invoiceNumber}`)
}

const printReceipt = () => {
  window.print()
}
</script>

<style scoped>
/* Page Layout Wrapper */
.invoices-page-viewport {
  font-family: var(--font-family);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 100%;
  max-width: 1140px;
  margin: 0 auto;
  background-color: transparent;
}

/* ==========================================================================
   HEADER BLOCK
   ========================================================================== */
.page-title-block {
  margin-bottom: 4px;
}

.page-main-heading {
  color: var(--new-text-primary);
  font-size: var(--font-size-2xl);
  font-weight: 700;
  letter-spacing: -0.4px;
}

.page-sub-heading {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
  margin-top: 8px !important;
}

.invoices-stack-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

/* ==========================================================================
   COLLAPSIBLE ACCORDION CONTAINER STYLING
   ========================================================================== */
.invoice-collapse-wrapper {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-sm);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.invoice-row-header {
  padding: 20px 24px;
  cursor: pointer;
  user-select: none;
  background-color: var(--bg-secondary);
  transition: background-color var(--transition-fast);
}

.invoice-row-header:hover {
  background-color: var(--bg-muted);
}

.invoice-title-meta {
  color: var(--new-text-primary);
  font-weight: 600;
  font-size: var(--new-font-size-base);
}

.meta-dot {
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
}

.invoice-date-meta {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
}

/* Darker emerald tone system variable override mappings matching configuration rules */
.status-pill-paid {
  background-color: var(--new-color-primary-light);
  color: var(--color-success);
  font-size: var(--font-size-xs);
  font-weight: 700;
  padding: 4px 12px;
  border-radius: var(--border-radius-xl);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 5px;
  height: 5px;
  background-color: var(--color-success);
  border-radius: 50%;
}

.invoice-total-preview {
  color: var(--new-text-primary);
  font-weight: 600;
  font-size: var(--new-font-size-base);
  min-width: 60px;
  text-align: right;
}

.accordion-arrow-icon {
  color: var(--new-text-muted);
  font-size: var(--new-font-size-base);
  transition: transform var(--transition-base) cubic-bezier(0.16, 1, 0.3, 1);
}

.invoice-collapse-wrapper.is-expanded .accordion-arrow-icon {
  transform: rotate(180deg);
}

.invoice-expansion-panel {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--transition-slow) ease-out;
}

.invoice-collapse-wrapper.is-expanded .invoice-expansion-panel {
  max-height: 2000px;
}

/* ==========================================================================
   INTERNAL RECEIPT CARD LAYOUT COMPONENT
   ========================================================================== */
.invoice-inner-receipt-card {
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-primary);
}

.receipt-branding-row {
  padding: 32px 32px 24px 32px;
}

.brand-avatar-circle {
  width: 44px;
  height: 44px;
  background-color: var(--color-primary);
  border-radius: 50%;
  color: white;
  font-size: var(--font-size-lg);
}

.company-name-label {
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
  font-weight: 600;
}

.company-sub-label {
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
}

.invoice-large-tag {
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 1px;
}

.invoice-id-heading {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  margin-top: 2px !important;
}

.invoice-issue-date {
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  display: block;
  margin-top: 4px;
}

.receipt-addresses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 32px;
  padding: 28px 32px;
  border-top: 1px solid var(--border-primary);
  background: var(--bg-nav);
}

.grid-section-caption {
  display: block;
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 14px;
}

.address-entity-name {
  color: var(--new-text-primary);
  font-size: var(--new-font-size-base);
  font-weight: 700;
}

.address-details-body {
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  line-height: 1.6;
  margin-top: 6px !important;
}

.address-email-link {
  display: block;
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  margin-top: 8px;
}

.receipt-ledger-table {
  width: 100%;
}

.ledger-header-row {
  color: var(--new-text-muted);
  font-size: var(--font-size-xs);
  font-weight: 700;
  letter-spacing: 0.5px;
  padding: 14px 32px;
  border-top: 1px solid var(--border-primary);
  border-bottom: 1px solid var(--border-primary);
}

.ledger-body-row {
  padding: 20px 32px;
  border-bottom: 1px solid var(--border-primary);
  font-size: var(--font-size-sm);
}

.ledger-item-title {
  color: var(--new-text-primary);
  font-weight: 400;
}

.ledger-item-cost {
  color: var(--new-text-primary);
}

.receipt-summary-block {
  padding: 28px 32px 36px 32px;
  gap: 16px;
}

.summary-line-row {
  width: 100%;
  max-width: 260px;
  font-size: var(--font-size-sm);
}

.summary-line-label {
  color: var(--new-text-primary);
  font-weight: 400;
}

.summary-line-value {
  color: var(--new-text-primary);
  font-weight: 400;
}

.border-item-proctor {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-primary);
}

.summary-line-row.total-row {
  font-size: var(--new-font-size-base);
  margin-top: 4px;
}

.total-label {
  color: var(--new-text-primary);
  font-weight: 600;
}

.total-value {
  color: var(--color-primary);
  font-weight: 700;
  font-size: var(--font-size-md);
}

/* ==========================================================================
   FOOTER UTILITY OPERATIONS BAR
   ========================================================================== */
.receipt-footer-action-bar {
  padding: 24px 32px;
  border-top: 1px solid var(--border-primary);
  background-color: var(--bg-secondary);
}

.payment-success-msg {
  color: var(--color-success);
  font-size: var(--font-size-sm);
  font-weight: 400;
}

.payment-success-msg i {
  font-size: var(--font-size-md);
}

.btn-receipt-download {
  background-color: transparent;
  border: 1px solid var(--border-primary);
  color: var(--new-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  padding: 10px 24px;
  border-radius:999px;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.btn-receipt-download:hover {
  background-color: var(--bg-muted);
}

.btn-receipt-print {
  background: var(--primary-gradient);
  border: 1px solid var(--primary-gradient);
  color: white;
  font-size: var(--font-size-sm);
  font-weight: 600;
  padding: 10px 24px;
  border-radius:999px;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}

.btn-receipt-print:hover {
  opacity: 0.9;
}

.custom-scrollbar::-webkit-scrollbar { height: 5px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-primary); border-radius: 4px; }

@media(max-width: 767px) {
  .receipt-footer-action-bar {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 20px;
  }
  .operations-buttons-group {
    width: 100%;
  }
  .operations-buttons-group button {
    flex: 1;
    justify-content: center;
  }
  .summary-line-row {
    max-width: 100%;
  }
}
</style>