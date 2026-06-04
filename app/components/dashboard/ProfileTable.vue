<!-- components/dashboard/ProfileTable.vue -->
<template>
  <div class="custom-table-container custom-scrollbar">
    <table class="dashboard-core-table w-100">
      <thead>
        <tr>
          <th 
            v-for="(header, index) in headers" 
            :key="index"
            :class="{ 
              'text-end': header.align === 'right', 
              'text-center': header.align === 'center',
              'actions-header-width': header.key === 'actions',
              'course-title-header': header.key === 'courseName' || header.key === 'products'
            }"
          >
            {{ header.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in items" :key="rowIndex">
          <td 
            v-for="(header, hIndex) in headers" 
            :key="hIndex"
            :class="{ 
              'text-end': header.align === 'right', 
              'text-center': header.align === 'center',
              'course-title-cell': header.key === 'courseName',
              'products-title-cell': header.key === 'products'
            }"
          >
            <!-- Slot Overrides -->
            <slot :name="header.key" :item="row" :value="row[header.key]">
              
              <!-- Core Status Badge Framework -->
              <span v-if="header.key === 'status'" class="status-pill-badge" :class="getStatusClass(row[header.key])">
                {{ row[header.key] }}
              </span>

              <!-- Numeric Time Selector Component Input Mapping -->
              <div v-else-if="header.key === 'timeToComplete'" class="time-input-spinner-wrapper d-inline-flex align-items-center">
                <input type="text" :value="row[header.key]" class="time-spinner-input" readonly />
                <div class="spinner-arrow-controls d-flex flex-column justify-content-center">
                  <i class="bi bi-chevron-up arrow-up"></i>
                  <i class="bi bi-chevron-down arrow-down"></i>
                </div>
              </div>

              <!-- Default Content Mapping -->
              <span v-else :class="{ 'fw-bold': header.key === 'amount' || header.key === 'invoice' }">
                {{ row[header.key] || '-' }}
              </span>
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  headers: {
    type: Array,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})

const getStatusClass = (status) => {
  if (!status) return ''
  const s = status.toLowerCase()
  if (s === 'completed') return 'badge-completed'
  if (s === 'inprogress') return 'badge-inprogress'
  if (s === 'unenrolled') return 'badge-unenrolled'
  return ''
}
</script>

<style scoped>
/* ==========================================================================
   RESPONSIVE SCROLL CONTAINER ENGINE
   ========================================================================== */
.custom-table-container {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch; /* Smooth inertial scrolling on mobile devices */
  background-color: var(--glass-bg, #0d0d0f);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-sm, 6px);
}

.dashboard-core-table {
  border-collapse: collapse;
  font-size: var(--font-size-xs, 11px);
  text-align: left;
  color: var(--new-text-secondary, #94a3b8);
  width: 100%;
}

/* Ensure secondary operational columns don't compress on tiny layouts */
.dashboard-core-table th,
.dashboard-core-table td:not(.course-title-cell):not(.products-title-cell) {
  white-space: nowrap;
}

.dashboard-core-table th {
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-muted, #64748b);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-primary, #343434);
}

.dashboard-core-table td {
  padding: 16px;
  border-bottom: 1px solid var(--border-color, #2d2d2d);
  vertical-align: middle;
  color: var(--new-text-primary, #f1f5f9);
}

.dashboard-core-table tr:last-child td {
  border-bottom: none;
}

/* ==========================================================================
   ANTI-COMPRESSION CELL WIDTH LOCKS
   ========================================================================== */
.course-title-header,
.course-title-cell, 
.products-title-cell {
  /* Using exact responsive min/max widths prevents title squishing down to 350px scaling */
  min-width: 260px; 
  max-width: 380px;
  color: var(--new-text-primary, #f1f5f9) !important;
  font-weight: 500;
  line-height: 1.5;
  word-wrap: break-word;
  white-space: normal;
}

@media (min-width: 768px) {
  .course-title-header,
  .course-title-cell, 
  .products-title-cell {
    min-width: 320px;
    max-width: 500px;
  }
}

/* Status Badges Styling mapped to theme system tokens */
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
  color:  var(--status-text-1);
  border: 1px solid rgba(46, 204, 113, 0.25);
}

.badge-inprogress {
  background-color: rgba(74, 144, 217, 0.12);
  color:  var(--status-text-2);
  border: 1px solid rgba(74, 144, 217, 0.25);
}

.badge-unenrolled {
  background-color: rgba(148, 163, 184, 0.12);
  color:  var(--status-text-3);
  border: 1px solid rgba(148, 163, 184, 0.2);
}

/* Time Input Spinner */
.time-input-spinner-wrapper {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-color, #2d2d2d);
  border-radius: var(--border-radius-sm, 6px);
  padding: 4px 8px;
  width: 68px;
  justify-content: space-between;
}

.time-spinner-input {
  background: transparent;
  border: none;
  color: var(--new-text-primary, #f1f5f9);
  width: 32px;
  font-size: 11px;
  font-family: monospace;
  text-align: left;
  outline: none;
}

.spinner-arrow-controls {
  color: var(--new-text-muted, #64748b);
  font-size: 8px;
  line-height: 1;
}

.spinner-arrow-controls i {
  cursor: pointer;
  padding: 1px;
}

.spinner-arrow-controls i:hover {
  color: var(--new-text-primary, #f1f5f9);
}

.actions-header-width {
  width: 140px;
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar { height: 5px; width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-primary, #343434); border-radius: 4px; }
</style>