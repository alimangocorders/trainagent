<template>
  <div class="state-tab-container">
    <div v-if="current.banner" class="container mb-4 banner-main">
      <div class="alert-banner text-center">
        <i class="bi bi-info-circle me-2"></i>{{ current.banner }}
      </div>
    </div>

    <!-- ✅ stateKey + activeTab (module) passed to every PricingCard so all tabs route correctly -->
    <div v-if="current.packages?.length" class="container mb-5">
      <div class="row g-4 justify-content-center">
        <div
          v-for="pkg in current.packages"
          :key="pkg.id"
          class="col-lg-4 col-md-6"
        >
          <PricingCard
            :pkg="pkg"
            :state-key="stateKey"
            :module-key="activeTab"
          />
        </div>
      </div>
    </div>

    <FeatureTable
      v-if="current.featureGroups"
      :feature-groups="current.featureGroups"
      class="mt-2"
    />

    <StateGuide
      v-if="current.guide"
      :guide="current.guide"
      class="mt-2"
    />

    <!-- Individual courses — Purchase Now now routes correctly -->
    <div v-if="current.individualCourses" class="page-bg py-5">
      <div class="container mb-5">
        <h4 class="fw-bold text-primary-theme mb-3">{{ current.individualCourses.title }}</h4>
        <p v-if="current.individualCourses.subtitle" class="text-secondary mb-4 text-center">
          {{ current.individualCourses.subtitle }}
        </p>
        <div class="row g-3">
          <div
            v-for="course in current.individualCourses.courses"
            :key="course.id"
            class="col-12 col-sm-6 col-lg-3"
          >
            <div class="course-card h-100 d-flex flex-column">
              <div class="course-img-wrap">
                <span v-if="course.tag" class="course-tag" :class="course.tagClass">{{ course.tag }}</span>

                <img
                  v-if="course.image"
                  :src="course.image"
                  :alt="course.title"
                  class="course-img"
                />
                <div v-else class="course-img-placeholder"></div>
              </div>

              <div class="p-3 d-flex flex-column flex-grow-1">
                <p class="fw-semibold text-primary-theme small mb-2">{{ course.title }}</p>
                <div class="d-flex align-items-center justify-content-between mb-2">
                  <div>
                    <span style="font-size:11px">{{ course.hours }} hrs</span><br>
                    <span class="fw-bold text-primary-theme">${{ course.price }}</span>
                  </div>

                  <NuxtLink :to="course.link || `/courses/single-${course.id}`" class="details-link">
                    Details
                    <i class="bi bi-arrow-up-right"></i>
                  </NuxtLink>
                </div>

                <!-- ✅ Wired: pushes /checkout?type=course&id=X&state=Y&module=Z -->
                <button
                  class="btn-purchase w-100 mt-auto"
                  @click="handleCoursePurchase(course)"
                >
                  Purchase Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from '#app'
import PricingCard from '~/components/ui/PricingCard.vue'
import FeatureTable from '~/components/ui/FeatureTable.vue'
import StateGuide   from '~/components/ui/StateGuide.vue'

const props = defineProps({
  activeTab: {
    type: String,
    required: true,
  },
  contentData: {
    type: Object,
    required: true,
  },
  /**
   * Which state this tab renders.
   * Set in your page: <StateTabContent state-key="texas" ... />
   * Defaults to 'texas' — existing pages without the prop keep working.
   */
  stateKey: {
    type: String,
    default: 'texas',
  },
})

const router = useRouter()

// Single computed — all sub-components read from here
const current = computed(() => props.contentData[props.activeTab] ?? {})

/**
 * Routes an individual course "Purchase Now" to /checkout.
 * Contract matches exactly what checkout.vue reads from route.query:
 *   type   = 'course'
 *   id     = course.id        (number)
 *   state  = stateKey         e.g. 'texas'
 *   module = activeTab        e.g. 'ce' | 'license' | 'broker' | 'renewal'
 */
const handleCoursePurchase = (course) => {
  router.push({
    path: '/checkout',
    query: {
      type:   'course',
      id:     course.id,
      state:  props.stateKey,
      module: props.activeTab,
    },
  })
}
</script>

<style scoped>
.page-bg {
  background: var(--bg-primary);
}
.banner-main {
  background: var(--bg-primary);
  padding: 30px;
  border-top: 1px solid var(--border-primary);
  border-bottom: 1px solid var(--border-primary);
}
.alert-banner {
  background: linear-gradient(90deg, #11301E 0%, #0E2016 48%, #11301E 100%);
  color: white;
  padding: 14px 24px;
  font-size: var(--font-size-md);
  font-weight: 600;
  cursor: pointer;
}

.course-card {
  background: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  overflow: hidden;
  transition: transform var(--transition-base);
}
.course-card:hover { transform: translateY(-4px); }

.course-img-wrap {
  position: relative;
  height: 140px;
  overflow: hidden;
}
.course-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.course-img-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a3a5c 0%, #2ECC71 100%);
  opacity: 0.75;
}
.course-tag {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 10px;
  border-radius: 50px;
  font-size: 10px;
  font-weight: 700;
  z-index: 2;
}
.tag-even    { background: var(--new-color-primary); color: white; }
.tag-expired { background: #f39c12; color: white; font-size: 9px; }

.details-link {
  font-size: 12px;
  font-weight: 600;
  color: #1c6ea4;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color 0.2s ease;
}
.details-link:hover { color: #113f67; }

.btn-purchase {
  background: var(--primary-gradient);
  border: none;
  color: white;
  padding: 10px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity var(--transition-base);
}
.btn-purchase:hover { opacity: 0.9; }

.text-primary-theme { color: var(--new-text-primary); }
</style>