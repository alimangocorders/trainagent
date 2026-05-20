<template>
  <section class="feature-section py-5">
    <div class="container px-3">
      <h2 class="heading-lg text-center mb-4 mb-sm-5 feature-heading">Deep Dive Into Features</h2>

      <div class="table-wrapper">
        <div class="table-responsive-container">
          <table class="table comparison-table align-middle mb-0">
            <thead>
              <tr>
                <th class="feature-col"></th>
                <th class="text-center plan-header">Silver</th>
                <th class="text-center plan-header">Gold</th>
                <th class="text-center plan-header">Platinum</th>
              </tr>
            </thead>

            <tbody v-for="(group, gIdx) in featureGroups" :key="gIdx">
              <tr class="category-row">
                <td colspan="4" class="category-title-cell">
                  {{ group.category }}
                </td>
              </tr>

              <tr
                v-for="(feature, fIdx) in group.features"
                :key="fIdx"
                class="feature-row"
                :class="{ 'is-expanded': expandedFeatures[`${gIdx}-${fIdx}`] }"
                @click="toggleFeature(`${gIdx}-${fIdx}`)"
              >
                <td class="feature-name">
                  <div class="d-flex align-items-center justify-content-between w-100 py-1">
                    <span class="feature-title-text text-truncate pe-2">
                      {{ feature.name }}
                    </span>
                    <i class="bi bi-chevron-down feature-arrow"></i>
                  </div>

                  <div class="mobile-tier-accordion-drawer" @click.stop>
                    <div class="mobile-tier-row">
                      <span class="mobile-tier-label">Silver</span>
                      <div class="mobile-tier-status">
                        <div v-if="feature.silver" class="check-icon"><i class="bi bi-check-lg"></i></div>
                        <i v-else class="bi bi-x-lg x-icon"></i>
                      </div>
                    </div>
                    <div class="mobile-tier-row">
                      <span class="mobile-tier-label">Gold</span>
                      <div class="mobile-tier-status">
                        <div v-if="feature.gold" class="check-icon"><i class="bi bi-check-lg"></i></div>
                        <i v-else class="bi bi-x-lg x-icon"></i>
                      </div>
                    </div>
                    <div class="mobile-tier-row">
                      <span class="mobile-tier-label">Platinum</span>
                      <div class="mobile-tier-status">
                        <div v-if="feature.platinum" class="check-icon"><i class="bi bi-check-lg"></i></div>
                        <i v-else class="bi bi-x-lg x-icon"></i>
                      </div>
                    </div>
                  </div>
                </td>

                <td class="text-center feature-icon-cell desktop-only-cell">
                  <div v-if="feature.silver" class="check-icon">
                    <i class="bi bi-check-lg"></i>
                  </div>
                  <i v-else class="bi bi-x-lg x-icon"></i>
                </td>

                <td class="text-center feature-icon-cell desktop-only-cell">
                  <div v-if="feature.gold" class="check-icon">
                    <i class="bi bi-check-lg"></i>
                  </div>
                  <i v-else class="bi bi-x-lg x-icon"></i>
                </td>

                <td class="text-center feature-icon-cell desktop-only-cell">
                  <div v-if="feature.platinum" class="check-icon">
                    <i class="bi bi-check-lg"></i>
                  </div>
                  <i v-else class="bi bi-x-lg x-icon"></i>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  featureGroups: {
    type: Array,
    required: true,
  },
});

// Manage accordion states seamlessly on micro screens without tracking boilerplate layout keys
const expandedFeatures = ref({})

const toggleFeature = (key) => {
  if (window.innerWidth < 640) {
    expandedFeatures.value[key] = !expandedFeatures.value[key]
  }
}
</script>

<style scoped>
/* ==========================================================================
   CORE STRUCTURE & VARIABLES COMPATIBILITY
   ========================================================================== */
.feature-section {
  background: var(--bg-page);
}

.feature-heading {
  color: var(--new-text-primary);
  font-size: clamp(1.8rem, 5vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
}

.table-wrapper {
  border: 1px solid var(--border-primary);
  border-radius: 18px;
  overflow: hidden;
  background: var(--card-bg);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.table-responsive-container {
  width: 100%;
}

.comparison-table {
  width: 100%;
  margin: 0;
  background: var(--card-bg);
  border-collapse: separate;
  border-spacing: 0;
}

/* ==========================================================================
   DESKTOP MATRIX HEADER & ROWS LAYOUTS
   ========================================================================== */
.comparison-table thead th {
  background: rgba(255, 255, 255, 0.01);
  color: var(--new-text-primary);
  border-bottom: 1px solid var(--border-primary);
  padding: 1.45rem 1rem;
  font-size: 1.15rem;
  font-weight: 700;
  text-align: center;
}

.comparison-table thead th:not(:last-child) {
  border-right: 1px solid var(--border-primary);
}

.feature-col { width: 40%; }
.plan-header { width: 20%; }

.category-title-cell {
  background: linear-gradient(90deg, rgba(74, 144, 217, 0.2) 0%, rgba(46, 204, 113, 0.25) 100%);
  color: #ffffff;
  padding: 1rem 1.2rem;
  font-size: 1.05rem;
  font-weight: 700;
  border: none !important;
}

.feature-row td {
  background: transparent;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding: 1.15rem 1rem;
  vertical-align: middle;
}

.feature-row td:not(:last-child) {
  border-right: 1px solid rgba(74, 144, 217, 0.15);
}

.feature-row:nth-child(odd) td {
  background: rgba(255, 255, 255, 0.01);
}

.feature-name {
  color: var(--new-text-primary);
  font-size: 14px;
  font-weight: 500;
}

.feature-title-text {
  font-size: 14px;
  font-weight: 500;
}

.feature-arrow {
  color: #57a8ff;
  font-size: 12px;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: none; /* Hide drawer toggle arrows on desktop workspace arrays */
}

/* STATUS CHIP UTILITIES */
.check-icon {
  width: 24px;
  height: 24px;
  margin-inline: auto;
  border-radius: 50%;
  background: var(--new-color-primary, #2ecc71);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
}

.x-icon {
  color: rgba(255, 255, 255, 0.35);
  font-size: 1.1rem;
}

/* MOBILE RESPONSIVE DRAWER ACCORDION UTILITIES */
.mobile-tier-accordion-drawer {
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: max-height 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease, margin-top 0.2s ease;
  margin-top: 0;
}

/* ==========================================================================
   MOBILE MATRIX TRANSFORMATION EMULATOR ENGINE (< 640px Matrix Viewports)
   ========================================================================== */
@media (max-width: 640px) {
  .comparison-table thead {
    display: none; /* Strip multi-column table headers context to clean layout space */
  }

  .desktop-only-cell {
    display: none !important; /* Retract column tracks entirely */
  }

  .comparison-table, .comparison-table tbody, .comparison-table tr, .comparison-table td {
    display: block; /* Recast row frames to clean stacked flexblocks */
    width: 100% !important;
  }

  .feature-row {
    cursor: pointer;
    user-select: none;
    padding: 0 !important;
  }

  .feature-row td.feature-name {
    padding: 14px 16px !important;
    border-right: none !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
  }

  .feature-arrow {
    display: block; /* Activate interactive navigation controls indicator pointers */
  }

  /* ACTIVE ACCORDION SYSTEM SLOTS */
  .feature-row.is-expanded {
    background-color: rgba(255, 255, 255, 0.03) !important;
  }

  .feature-row.is-expanded .feature-arrow {
    transform: rotate(180deg);
    color: var(--new-color-primary, #2ecc71);
  }

  .feature-row.is-expanded .mobile-tier-accordion-drawer {
    max-height: 200px; /* Safely spans framework context block layout footprints */
    opacity: 1;
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
  }

  /* ACCORDION RE-INDEXED MULTI TIER ROW CONTAINER STRIPS */
  .mobile-tier-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 0;
  }

  .mobile-tier-row:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.02);
  }

  .mobile-tier-label {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.65);
    font-weight: 500;
  }

  .mobile-tier-status {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
  }

  .mobile-tier-status .check-icon {
    width: 22px;
    height: 22px;
    font-size: 12px;
    margin: 0;
  }

  .mobile-tier-status .x-icon {
    font-size: 0.95rem;
  }

  .category-title-cell {
    padding: 12px 16px !important;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
}

/* SPECIFIC CRITICAL EXTRA-SMALL REFINEMENTS DOWN TO 350PX VIEWPORTS */
@media (max-width: 375px) {
  .feature-heading {
    font-size: 1.5rem;
  }
  .feature-title-text {
    font-size: 13px;
  }
  .table-wrapper {
    border-radius: 12px;
  }
}
</style>