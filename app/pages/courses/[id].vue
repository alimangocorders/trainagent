<template>
  <div>
    <div v-if="pkg" class="course-details-page min-vh-100">
      
      <header 
        class="hero-section py-5 mb-5 position-relative"
        :style="heroDynamicStyle"
      >
        <div class="container py-4">
          <h1 class="display-5 fw-bold mb-4 max-w-heading">
            {{ pkg.name || pkg.title }}
          </h1>
          
          <div class="d-flex flex-wrap gap-3 header-metrics">
            <div class="metric-badge">
              <span class="metric-val">{{ pkg.hours }} hrs</span>
              <span class="metric-lbl">Credit Hours</span>
            </div>

            <div v-if="pkg.coursesIncluded?.length" class="metric-badge">
              <span class="metric-val">{{ pkg.coursesIncluded.length }}</span>
              <span class="metric-lbl">Courses Included</span>
            </div>

            <div class="metric-badge">
              <span class="metric-val">12,000+</span>
              <span class="metric-lbl">Enrolled</span>
            </div>
          </div>
        </div>
      </header>

      <main class="container pb-5">
        <div class="row g-4 justify-content-between">
          
          <div class="col-12 col-lg-7 col-xl-8">
            
            <section v-if="pkg.aboutText" class="details-content-card mb-4">
              <h2 class="section-title mb-3">About Course Requirement</h2>
              <p class="about-paragraph">
                {{ pkg.aboutText }}
              </p>
            </section>

            <section v-if="pkg.whatsIncluded?.length" class="details-content-card mb-4">
              <h2 class="section-title mb-4">What's Included</h2>
              <div class="features-grid">
                <div v-for="(feature, idx) in pkg.whatsIncluded" :key="idx" class="feature-grid-item">
                  <div class="feature-item-pill">
                    <div class="feature-inner">
                      <div class="icon-circle-check">
                        <i class="bi bi-check2"></i>
                      </div>
                      <span class="feature-text">{{ feature }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div class="col-12 col-lg-5 col-xl-4 position-relative">
            <aside class="checkout-sticky-sidebar p-4 sticky-top">
              <div class="price-label mb-1">TOTAL PRICE</div>
              <div class="display-4 fw-black price-text mb-2">${{ pkg.price }}</div>
              <div class="payment-subtitle mb-4">One-time payment</div>

              <button 
                @click="handleDetailsPurchase"
                class="btn-enroll-action w-100 mb-4 py-3 fw-bold text-uppercase tracking-wide"
              >
                Purchase Now
              </button>

              <ul class="value-prop-list list-unstyled m-0 d-flex flex-column gap-3">
                <li v-if="pkg.coursesIncluded?.length" class="d-flex align-items-start gap-2 small value-prop-item">
                  <i class="bi bi-check2 mt-1 text-success"></i>
                  <span>Includes {{ pkg.coursesIncluded.length }} comprehensive modules</span>
                </li>
                <li class="d-flex align-items-start gap-2 small value-prop-item">
                  <i class="bi bi-check2 mt-1 text-success"></i>
                  <span>Take up to 12 months to complete</span>
                </li>
                <li class="d-flex align-items-start gap-2 small value-prop-item">
                  <i class="bi bi-check2 mt-1 text-success"></i>
                  <span>7-day money-back guarantee</span>
                </li>
                <li class="d-flex align-items-start gap-2 small value-prop-item">
                  <i class="bi bi-check2 mt-1 text-success"></i>
                  <span>TREC State-approved curriculum</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>

        <section v-if="pkg.coursesIncluded?.length" class="mt-5 pt-4">
          <h2 class="section-title mb-4 text-start fw-bold">
            {{ pkg.promotext ? 'Courses Included in This Package' : 'Courses Structure Breakdown' }}
          </h2>

          <div class="row g-4">
            <div 
              v-for="course in pkg.coursesIncluded" 
              :key="course.id" 
              class="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3"
            >
              <div 
                @click="openCourseDetailsModal(course)" 
                class="mini-course-card h-100 d-flex flex-column positional-clickable-card"
                role="button"
              >
                <div class="mini-img-wrap">
                  <img :src="course.image" :alt="course.title" class="mini-img" />
                </div>
                <div class="p-3 bg-dark-card flex-grow-1 border-top-0 rounded-bottom d-flex align-items-center justify-content-between">
                  <h4 class="mini-course-title m-0 fw-semibold">{{ course.title }}</h4>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>

    <div v-else class="container py-5 text-center min-vh-100 d-flex flex-column justify-content-center align-items-center missing-pkg-state">
      <i class="bi bi-exclamation-triangle display-4 mb-3"></i>
      <h4>Course Package Not Found</h4>
      <p>We couldn't find a matching state course bundle for "{{ $route.params.id }}".</p>
      <NuxtLink to="/" class="btn rounded-pill px-4 mt-2 return-catalog-btn">Return to Catalog</NuxtLink>
    </div>

    <Transition name="fade">
      <div v-if="showSpecsModal" class="image-modal-backdrop" @click.self="closeCourseDetailsModal">
        <div class="image-modal-window d-flex flex-column" v-if="selectedModalCourse">
          
          <div class="image-modal-header d-flex align-items-center justify-content-between flex-shrink-0">
            <h3 class="image-modal-title m-0">Course Details</h3>
            <button @click="closeCourseDetailsModal" class="image-modal-close-x-btn" aria-label="Close Modal Viewport">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>

          <div class="image-modal-scrollable-body flex-grow-1">
            
            <div class="image-modal-banner-container">
              <img :src="selectedModalCourse.image" :alt="selectedModalCourse.title" class="image-modal-banner-img" />
            </div>

            <div class="image-modal-body-content">
              <h2 class="image-modal-course-name mb-3">{{ selectedModalCourse.title }}</h2>
              
              <div class="image-modal-desc-block">
                <h4 class="image-modal-desc-heading mb-2">Description:</h4>
                <p class="image-modal-desc-text m-0">
                  {{ selectedModalCourse.description || `${selectedModalCourse.title} - This comprehensive training curriculum delivers direct validation alignment, interactive modules, structural guidelines, and full real estate compliance matrices configured perfectly to cover requisite certification steps.` }}
                </p>
              </div>
            </div>

          </div>

          <div class="image-modal-footer d-flex justify-content-end align-items-center flex-shrink-0">
            <button @click="closeCourseDetailsModal" class="image-modal-action-pill-btn">
              Close
            </button>
          </div>

        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { websiteData } from '~/data/states'

const route = useRoute()
const router = useRouter()

const showSpecsModal = ref(false)
const selectedModalCourse = ref(null)

const { contentData, washingtonContentData, oregonContentData } = websiteData

const pkg = computed(() => {
  const paramId = String(route.params.id || '').toLowerCase().replace(/\/$/, '')
  const currentPath = `/courses/${paramId}`

  const flatPackages = [
    ...(contentData?.license?.packages || []),
    ...(contentData?.renewal?.packages || []),
    ...(contentData?.ce?.packages || []),
    ...(contentData?.broker?.packages || []),
    
    ...(washingtonContentData?.license?.packages || []),
    ...(washingtonContentData?.ce?.packages || []),
    ...(washingtonContentData?.packages || []) ,
    ...(washingtonContentData?.renewal?.packages || []),
    ...(washingtonContentData?.ce?.packages || []),
    ...(washingtonContentData?.broker?.packages || []),

    ...(oregonContentData?.license?.packages || []),
    ...(oregonContentData?.ce?.packages || [])
  ]

  const flatSingles = [
    ...(contentData?.license?.individualCourses?.courses || []),
    ...(contentData?.ce?.individualCourses?.courses || []),
    ...(contentData?.broker?.individualCourses?.courses || []),
    
    ...(washingtonContentData?.license?.individualCourses?.courses || []),
    ...(washingtonContentData?.ce?.individualCourses?.courses || []),
    ...(washingtonContentData?.individualCourses?.courses || []),
    ...(washingtonContentData?.renewal?.individualCourses?.courses || []),
    ...(washingtonContentData?.ce?.individualCourses?.courses || []),
    ...(washingtonContentData?.broker?.individualCourses?.courses || []),

    ...(oregonContentData?.license?.individualCourses?.courses || []),
    ...(oregonContentData?.ce?.individualCourses?.courses || []),
  ]

  const combinedDataPool = [...flatPackages, ...flatSingles]

  return combinedDataPool.find(item => {
    if (!item.link) return false
    return item.link.toLowerCase().trim().replace(/\/$/, '') === currentPath
  }) || null
})

const heroDynamicStyle = computed(() => {
  if (!pkg.value || !pkg.value.image) {
    return {
      backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.65) 0%, #0b0b0b 100%), url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1600&auto=format&fit=crop')`
    }
  }
  return {
    backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.65) 0%, #0b0b0b 100%), url('${pkg.value.image}')`
  }
})

const openCourseDetailsModal = (courseItem) => {
  if (!courseItem) return
  selectedModalCourse.value = courseItem
  showSpecsModal.value = true
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

const closeCourseDetailsModal = () => {
  showSpecsModal.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

const handleDetailsPurchase = () => {
  if (!pkg.value) return

  const itemLink = String(pkg.value.link || '').toLowerCase()
  const itemName = String(pkg.value.name || pkg.value.title || '').toLowerCase()

  let determinedState = 'texas'
  if (itemLink.includes('washington') || itemName.includes('washington') || itemName.includes('wa')) {
    determinedState = 'washington'
  } else if (itemLink.includes('oregon') || itemName.includes('oregon') || itemName.includes('or')) {
    determinedState = 'oregon'
  }

  let determinedModule = 'ce'
  if (itemLink.includes('license') || itemName.includes('license')) {
    determinedModule = 'license'
  } else if (itemLink.includes('renewal') || itemName.includes('renewal')) {
    determinedModule = 'renewal'
  } else if (itemLink.includes('broker') || itemName.includes('broker')) {
    determinedModule = 'broker'
  }

  const determinedType = pkg.value.coursesIncluded ? 'package' : 'course'
  const cleanUrlSlugSegment = pkg.value.link ? String(pkg.value.link).split('/').pop() : pkg.value.id

  router.push({
    path: '/checkout',
    query: {
      id: cleanUrlSlugSegment,
      type: determinedType,
      state: determinedState,
      module: determinedModule
    }
  })
}
</script>

<style scoped>
/* ==========================================================================
   FLEXIBLE RESPONSIVE POPUP MODAL ARCHITECTURE
   ========================================================================== */

.image-modal-backdrop {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: var(--bg-overlay);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.image-modal-window {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  width: 100%;
  max-width: 680px;
  max-height: 85vh;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.image-modal-header {
  padding: 18px 22px;
  background: var(--card-bg);
  border-bottom: 1px solid var(--border-primary);
}

.image-modal-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.image-modal-close-x-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border-primary);
  background: var(--bg-secondary);
  color: var(--new-text-secondary);
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition-base);
}

.image-modal-close-x-btn:hover {
  background: var(--new-color-primary);
  border-color: var(--new-color-primary);
  color: var(--text-inverse);
  transform: rotate(90deg);
}

.image-modal-scrollable-body {
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: var(--border-secondary) transparent;
}

.image-modal-scrollable-body::-webkit-scrollbar {
  width: 6px;
}

.image-modal-scrollable-body::-webkit-scrollbar-track {
  background: transparent;
}

.image-modal-scrollable-body::-webkit-scrollbar-thumb {
  background: var(--border-secondary);
  border-radius: 999px;
}

.image-modal-banner-container {
  width: 100%;
  height: 260px;
  overflow: hidden;
  background: var(--bg-secondary);
}

.image-modal-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-modal-body-content {
  padding: 28px 24px;
  background: var(--card-bg);
}

.image-modal-course-name {
  color: var(--new-text-primary);
  font-size: clamp(18px, 4vw, 26px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}



.image-modal-desc-heading {
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
  font-weight: 700;
}

.image-modal-desc-text {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
  line-height: 1.8;
  font-weight: 400;
}

.image-modal-footer {
  padding: 18px 22px;
  background: var(--card-bg);
  border-top: 1px solid var(--border-primary);
}

.image-modal-action-pill-btn {
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: 999px;
  padding: 12px 40px;
  font-size: var(--new-font-size-base);
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-base);
  box-shadow: var(--shadow-md);
}

.image-modal-action-pill-btn:hover {
  transform: translateY(-2px);
  opacity: 0.95;
}

/* ==========================================================================
   ANIMATION TRANSITIONS
   ========================================================================== */

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ==========================================================================
   PAGE STRUCTURE
   ========================================================================== */

.positional-clickable-card {
  cursor: pointer;
}

.course-details-page {
  background: var(--bg-page);
  font-family: var(--font-family);
  color: var(--new-text-primary);
}

.tracking-wider {
  letter-spacing: 0.05em;
}

.tracking-wide {
  letter-spacing: 0.02em;
}

/* ==========================================================================
   HERO SECTION
   ========================================================================== */

.hero-section {
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--border-primary);
  transition: background-image var(--transition-base);
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, var(--bg-primary) 10%, rgba(255, 255, 255, 0.132) 100%);

}

.hero-section .container {
  position: relative;
  z-index: 2;
}

.max-w-heading {
  max-width: 860px;
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-size: clamp(32px, 5vw, 56px);
  color: var(--new-text-primary);
}

/* ==========================================================================
   METRIC BADGES
   ========================================================================== */

.header-metrics {
  margin-top: 10px;
}

.metric-badge {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  padding: 16px 20px;
  border-radius: var(--border-radius-xl);
  min-width: 160px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: var(--shadow-sm);
}

.metric-val {
  display: block;
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--new-color-success);
  line-height: 1.1;
}

.metric-lbl {
  font-size: var(--font-size-xs);
  color: var(--);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: 6px;
}

/* ==========================================================================
   CONTENT CARDS
   ========================================================================== */

.details-content-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  padding: clamp(20px, 4vw, 34px);
  box-shadow: var(--shadow-sm);
}

.section-title {
  font-size: clamp(22px, 4vw, 30px);
  font-weight: 700;
  color: var(--new-text-primary);
  letter-spacing: -0.02em;
}

.about-paragraph {
  color: var(--new-text-secondary);
  font-size: var(--new-font-size-base);
  line-height: 1.95;
  margin-bottom: 0;
}

/* ==========================================================================
   FEATURES GRID
   ========================================================================== */

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.feature-grid-item {
  height: 100%;
}

.feature-item-pill {
  background: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  min-height: 92px;
  height: 100%;
  padding: 18px;
  transition: var(--transition-base);
}

.feature-item-pill:hover {
  transform: translateY(-3px);
  border-color: var(--new-color-success);
  box-shadow: var(--shadow-md);
}

.feature-inner {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.icon-circle-check {
  width: 38px;
  height: 38px;
  min-width: 38px;
  border-radius: 50%;
  background: var(--new-color-primary-light);
  color: var(--new-color-success);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-md);
}

.feature-text {
  font-size: var(--new-font-size-base);
  line-height: 1.7;
  font-weight: 500;
  color: var(--new-text-secondary);
}

/* ==========================================================================
   SIDEBAR
   ========================================================================== */

.checkout-sticky-sidebar {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  position: sticky;
  top: 30px;
  z-index: var(--z-floating);
  box-shadow: var(--shadow-md);
}

.price-label {
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: var(--new-color-success);
  letter-spacing: 0.1em;
}

.price-text {
  color: var(--new-text-primary);
  font-weight: 800;
  line-height: 1;
  font-size: clamp(40px, 6vw, 52px);
}

.payment-subtitle {
  font-size: var(--font-size-sm);
  color: var(--new-text-muted);
}

.btn-enroll-action {
  background: var(--primary-gradient);
  color: white;
  border: none;
  border-radius: 999px;
  font-size: var(--font-size-md);
  transition:
    transform var(--transition-fast),
    opacity var(--transition-fast),
    box-shadow var(--transition-fast);
  box-shadow: var(--shadow-md);
}

.btn-enroll-action:hover {
  transform: translateY(-2px);
  opacity: 0.96;
}

.btn-enroll-action:active {
  transform: scale(0.99);
}

.value-prop-item {
  color: var(--new-text-secondary);
  line-height: 1.7;
}

.value-prop-item i {
  color: var(--new-color-success);
}

/* ==========================================================================
   COURSE CARDS
   ========================================================================== */

.mini-course-card {
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-xl);
  overflow: hidden;
  background: var(--card-bg);
  transition: var(--transition-base);
  box-shadow: var(--shadow-sm);
}

.mini-course-card:hover {
  transform: translateY(-4px);
  border-color: var(--new-color-success);
  box-shadow: var(--shadow-lg);
}

.mini-img-wrap {
  position: relative;
  height: 190px;
  overflow: hidden;
  background: var(--bg-secondary);
}

.mini-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.mini-course-card:hover .mini-img {
  transform: scale(1.05);
}

.bg-dark-card {
  background: var(--bg-secondary);
}

.mini-course-title {
  font-size: var(--font-size-sm);
  color: var(--new-text-primary);
  line-height: 1.7;
  transition: var(--transition-fast);
}

.mini-course-card:hover .mini-course-title {
  color: var(--new-color-primary);
}

/* ==========================================================================
   EMPTY STATE
   ========================================================================== */

.missing-pkg-state {
  color: var(--new-text-primary);
}

.missing-pkg-state i {
  color: var(--color-warning);
}

.missing-pkg-state p {
  color: var(--new-text-secondary);
}

.return-catalog-btn {
  background: var(--primary-gradient);
  color: var(--text-inverse);
  border: none;
}

.return-catalog-btn:hover {
  opacity: 0.95;
}

/* ==========================================================================
   RESPONSIVE DESIGN
   ========================================================================== */

@media (max-width: 1199px) {
  .metric-badge {
    min-width: 145px;
  }
}

@media (max-width: 991px) {
  .checkout-sticky-sidebar {
    position: relative;
    top: 0;
    margin-top: 10px;
  }

  .hero-section {
    padding-top: 20px;
    padding-bottom: 20px;
  }

  .mini-img-wrap {
    height: 200px;
  }
}

@media (max-width: 767px) {
  .header-metrics {
    gap: 12px !important;
  }

  .metric-badge {
    flex: 1 1 calc(50% - 12px);
    min-width: unset;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .image-modal-banner-container {
    height: 190px;
  }

  .image-modal-body-content {
    padding: 22px 18px;
  }

  .image-modal-footer {
    padding: 16px 18px;
  }

  .mini-img-wrap {
    height: 220px;
  }
}

@media (max-width: 576px) {
  .hero-section {
    margin-bottom: 32px !important;
  }

  .max-w-heading {
    font-size: 32px;
  }

  .metric-badge {
    width: 100%;
    flex: unset;
    padding: 14px 16px;
  }

  .details-content-card {
    border-radius: var(--border-radius-lg);
  }

  .checkout-sticky-sidebar {
    border-radius: var(--border-radius-lg);
  }

  .mini-course-card {
    border-radius: var(--border-radius-lg);
  }

  .mini-img-wrap {
    height: 200px;
  }

  .image-modal-backdrop {
    padding: 12px;
  }

  .image-modal-window {
    max-height: 92vh;
    border-radius: var(--border-radius-lg);
  }

  .image-modal-header {
    padding: 16px;
  }

  .image-modal-title {
    font-size: 18px;
  }

  .image-modal-banner-container {
    height: 160px;
  }

  .image-modal-body-content {
    padding: 16px;
  }

  .image-modal-course-name {
    font-size: 20px;
  }

  .image-modal-desc-block {
    padding: 14px;
  }

  .image-modal-footer {
    padding: 16px;
  }

  .image-modal-action-pill-btn {
    width: 100%;
    justify-content: center;
    padding: 13px 20px;
  }
}

@media (max-width: 400px) {
  .hero-section .container {
    padding-left: 10px;
    padding-right: 10px;
  }

  .details-content-card {
    padding: 18px 14px;
  }

  .checkout-sticky-sidebar {
    padding: 18px 14px !important;
  }

  .feature-item-pill {
    padding: 14px;
  }

  .mini-img-wrap {
    height: 180px;
  }

  .price-text {
    font-size: 38px;
  }

  .btn-enroll-action {
    font-size: 12px;
    padding-left: 12px !important;
    padding-right: 12px !important;
  }

  .image-modal-header,
  .image-modal-footer,
  .image-modal-body-content {
    padding-left: 14px;
    padding-right: 14px;
  }
}
</style>