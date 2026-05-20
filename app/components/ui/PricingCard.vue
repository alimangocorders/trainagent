<template>
  <div
    class="pricing-card h-100"
    :class="{ featured: pkg.featured }"
  >

    <!-- BADGE -->
    <div
      v-if="pkg.badge"
      class="card-badge"
      :class="[pkg.badgeClass, pkg.badgePosition]"
    >
      {{ pkg.badge }}
    </div>

    <!-- CARD BODY -->
    <div class="card-body-custom d-flex flex-column h-100">

      <!-- TITLE -->
      <h3 class="card-title">
        {{ pkg.name || pkg.title }}
      </h3>

      <!-- DESCRIPTION -->
      <p class="card-description flex-grow-1">
        {{
          pkg.description ||
          'Access premium real estate education modules built directly to state specifications.'
        }}
      </p>

      <!-- PRICE + DETAILS -->
      <div class="price-row mb-3">
        
        <div class="price-wrap">
          <span class="price-value">
            ${{ pkg.price }}
          </span>

          <span class="hours-text">
            {{ pkg.hours }} hours
          </span>
        </div>

        <NuxtLink
          :to="pkg.link || '#'"
          class="details-link"
        >
          Details
          <i class="bi bi-arrow-up-right ms-1"></i>
        </NuxtLink>
      </div>

      <!-- PROMO -->
      <div
        v-if="pkg.promotext && pkg.promotext.trim() !== ''"
        class="promo-tag mb-4"
      >
        <i class="bi bi-tag me-2"></i>
        {{ pkg.promotext }}
      </div>

      <!-- PURCHASE BUTTON -->
      <button
        @click="handlePurchase"
        class="btn-purchase"
      >
        Purchase Now
      </button>

      <!-- FOOTER -->
      <p class="secure-text mt-3 mb-0">
        <i class="bi bi-shield-check me-1"></i>
        Secure checkout · 7-day money-back guarantee
      </p>

    </div>
  </div>
</template>

<script setup>
import { useRouter } from '#app'

const props = defineProps({
  pkg: {
    type: Object,
    required: true,
  },

  /**
   * Dynamically passed from parent
   * Works for:
   * texas
   * oregon
   * washington
   * etc.
   */
  stateKey: {
    type: String,
    required: true,
  },

  /**
   * license / renewal / ce / broker
   */
  moduleKey: {
    type: String,
    required: true,
  },
})

const router = useRouter()

/**
 * PURCHASE FLOW
 * Routes to checkout dynamically
 */
const handlePurchase = () => {

  router.push({
    path: '/checkout',

    query: {
      type: 'package',

      id: props.pkg.id,

      // ✅ Dynamic state support
      state: props.stateKey,

      // ✅ Dynamic module support
      module: props.moduleKey,
    },
  })
}
</script>

<style scoped>
/* =========================================================
   CARD
========================================================= */

.pricing-card {
  position: relative;

  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.02) 0%,
      rgba(255, 255, 255, 0.01) 100%
    ),
    var(--card-bg);

  border: 1px solid var(--border-primary);
  border-radius: 24px;

  overflow: visible;

  transition:
    transform var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base);

  box-shadow:
    0 0 0 rgba(0, 0, 0, 0);
}

.pricing-card:hover {
  transform: translateY(-6px);

  border-color: rgba(74, 144, 217, 0.5);

  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.25);
}

/* FEATURED */
.pricing-card.featured {
  border: 2px solid var(--new-color-primary);

  box-shadow:
    0 0 0 1px rgba(74, 144, 217, 0.08),
    0 0 24px rgba(74, 144, 217, 0.15);
}

/* =========================================================
   CARD BODY
========================================================= */

.card-body-custom {
  padding: 30px 24px 24px;
}

/* =========================================================
   BADGE
========================================================= */

.card-badge {
  position: absolute;
  top: -13px;

  padding: 7px 20px;

  border-radius: 999px;

  color: white;

  font-size: 13px;
  font-weight: 600;

  z-index: 2;

  line-height: 1;

  box-shadow:
    0 4px 12px rgba(0, 0, 0, 0.2);
}

/* CENTER */
.card-badge.center {
  left: 50%;
  transform: translateX(-50%);
}

/* RIGHT */
.card-badge.right {
  right: 18px;
}

/* BADGE COLORS */
.bg-primary {
  background: var(--primary-gradient) !important;
}

.bg-success {
  background: #16a34a !important;
}

/* =========================================================
   TITLE
========================================================= */

.card-title {
  color: var(--new-text-primary);

  font-size: 20px;
  font-weight: 700;

  line-height: 1.45;

  margin-bottom: 14px;
}

/* =========================================================
   DESCRIPTION
========================================================= */

.card-description {
  color: var(--new-text-secondary);

  font-size: var(--new-font-size-base);

  line-height: 1.9;

  min-height: 115px;
}

/* =========================================================
   PRICE ROW
========================================================= */

.price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.price-wrap {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
}

/* =========================================================
   PRICE
========================================================= */

.price-value {
  font-size: 32px;
  font-weight: 800;

  line-height: 1;

  background: var(--primary-gradient);

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hours-text {
  color: var(--new-text-muted);

  font-size: 16px;
  margin-bottom: 3px;
}

/* =========================================================
   DETAILS LINK
========================================================= */

.details-link {
  color: #56bfff;

  text-decoration: none;

  font-size: 15px;
  font-weight: 600;

  display: inline-flex;
  align-items: center;

  transition:
    opacity var(--transition-base),
    transform var(--transition-base);
}

.details-link:hover {
  opacity: 0.8;
  transform: translateY(-1px);
}

/* =========================================================
   PROMO TAG
========================================================= */

.promo-tag {
  display: inline-flex;
  align-items: center;

  width: fit-content;

  padding: 8px 14px;

  border-radius: 999px;

  background: rgba(46, 204, 113, 0.08);

  border: 1px solid rgba(46, 204, 113, 0.35);

  color: #22c55e;

  font-size: 14px;
  font-weight: 500;
}

/* =========================================================
   BUTTON
========================================================= */

.btn-purchase {
  width: 100%;

  border: none;
  outline: none;

  border-radius: 999px;

  padding: 15px 22px;

  background: var(--primary-gradient);

  color: white;

  font-size: 16px;
  font-weight: 700;

  cursor: pointer;

  transition:
    transform var(--transition-base),
    opacity var(--transition-base),
    box-shadow var(--transition-base);
}

.btn-purchase:hover {
  transform: translateY(-2px);
  opacity: 0.95;
}

/* =========================================================
   FOOTER
========================================================= */

.secure-text {
  text-align: center;

  color: var(--new-text-muted);

  font-size: 11px;
  line-height: 1.6;
}

/* =========================================================
   RESPONSIVE
========================================================= */

@media (max-width: 991px) {

  .card-description {
    min-height: auto;
  }

  .price-value {
    font-size: 30px;
  }
}

@media (max-width: 576px) {

  .card-body-custom {
    padding: 24px 18px 20px;
  }

  .card-title {
    font-size: 1.3rem;
  }

  .card-description {
    font-size: 14px;
    line-height: 1.7;
  }

  .price-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .price-wrap {
    width: 100%;
  }

  .details-link {
    font-size: 14px;
  }

  .price-value {
    font-size: 28px;
  }

  .hours-text {
    font-size: 14px;
  }

  .btn-purchase {
    font-size: 15px;
    padding: 14px 18px;
  }

  .card-badge {
    font-size: 12px;
    padding: 6px 16px;
  }
}
</style>