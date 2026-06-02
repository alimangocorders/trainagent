<template>
  <div class="dashboard-workspace-inner">

    
<section class="welcome-banner-strip">
      <div class="banner-text-content">
        <p class="welcome-subtitle">Welcome to your learning portal!</p>
        <h1 class="portal-main-heading">Texas SILVER 180 Hour Fast Track License Package</h1>
      </div>
    </section>

    <section class="courses-management-block">
      <div class="block-header-toolbar">
        <h2 class="section-title">My Courses</h2>
        
        <div class="toolbar-controls-row">
          <div class="filter-pills-group">
            <button 
              v-for="tab in ['All', 'In Progress', 'Expired', 'Completed', 'Not Started']" 
              :key="tab"
              class="pill-button"
              :class="{ 'is-active': activeTab === tab }"
              @click="activeTab = tab"
            >
              {{ tab }}
            </button>
          </div>

          <div class="sort-select-wrapper" v-click-outside="closeDropdown">
            <span class="sort-label">Sort by:</span>
            <div class="custom-select-box" @click="toggleDropdown">
              <span>{{ activeSortLabel }}</span>
              <i class="bi bi-chevron-down" :class="{ 'icon-rotated': isDropdownOpen }"></i>
            </div>

            <transition name="fade-slide">
              <div v-if="isDropdownOpen" class="dropdown-popover-menu">
                <div 
                  v-for="option in sortOptions" 
                  :key="option.value"
                  class="dropdown-menu-item"
                  :class="{ 'item-selected': activeSort === option.value }"
                  @click="selectSortOption(option)"
                >
                  {{ option.label }}
                  <i v-if="activeSort === option.value" class="bi bi-check text-success-icon"></i>
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </section>

    <div class="courses-responsive-grid">
      <DashboardCourseCard 
        v-for="(course, index) in processedCourses" 
        :key="index"
        v-bind="course"
      />
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

definePageMeta({
  layout: 'dashboard'
})

const activeTab = ref('All')
const isDropdownOpen = ref(false)
const activeSort = ref('recent')

const sortOptions = [
  { label: 'Recent Activity', value: 'recent' },
  { label: 'Course Hours (High to Low)', value: 'hours-desc' },
  { label: 'Course Hours (Low to High)', value: 'hours-asc' },
  { label: 'Alphabetical (A-Z)', value: 'alpha-asc' }
]

const activeSortLabel = computed(() => {
  return sortOptions.find(opt => opt.value === activeSort.value)?.label || 'Recent Activity'
})

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const closeDropdown = () => {
  isDropdownOpen.value = false
}

const selectSortOption = (option) => {
  activeSort.value = option.value
  isDropdownOpen.value = false
}

// Click outside custom directive logic hook
const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}

const coursesList = ref([
  {
    title: 'Texas Real Estate Brokerage 751',
    image: '/images/Background.png',
    hours: 30,
    expiryDate: 'April 14, 2027',
    progress: 0,
    status: 'not-started',
    activityTimestamp: 1
  },
  {
    title: 'Current Issues in Washington Real Estate 2026-2027',
    image: '/images/Background.png',
    hours: 15,
    expiryDate: 'April 14, 2027',
    progress: 32,
    status: 'in-progress',
    activityTimestamp: 5
  },
  {
    title: 'Legal Update I (2026-2027)',
    image: '/images/Background.png',
    hours: 45,
    expiryDate: 'April 14, 2027',
    progress: 32,
    status: 'in-progress',
    activityTimestamp: 4
  },
  {
    title: 'Texas Real Estate Brokerage 751',
    image: '/images/Background.png',
    hours: 30,
    expiryDate: 'April 14, 2027',
    progress: 0,
    status: 'expired',
    activityTimestamp: 2
  },
  {
    title: 'Texas Real Estate Brokerage 751',
    image: '/images/Background.png',
    hours: 30,
    expiryDate: 'April 14, 2027',
    progress: 100,
    status: 'completed',
    activityTimestamp: 3
  }
])

const processedCourses = computed(() => {
  let result = [...coursesList.value]
  
  if (activeTab.value !== 'All') {
    const statusMap = {
      'In Progress': 'in-progress',
      'Expired': 'expired',
      'Completed': 'completed',
      'Not Started': 'not-started'
    }
    result = result.filter(course => course.status === statusMap[activeTab.value])
  }

  if (activeSort.value === 'recent') {
    result.sort((a, b) => b.activityTimestamp - a.activityTimestamp)
  } else if (activeSort.value === 'hours-desc') {
    result.sort((a, b) => b.hours - a.hours)
  } else if (activeSort.value === 'hours-asc') {
    result.sort((a, b) => a.hours - b.hours)
  } else if (activeSort.value === 'alpha-asc') {
    result.sort((a, b) => a.title.localeCompare(b.title))
  }

  return result
})
</script>

<style scoped>
.dashboard-workspace-inner {
  display: flex;
  flex-direction: column;
  gap: 24px;
  background-color: var(--bg-page);
  min-height: 100vh;
  font-family: var(--font-family);
}

/* Welcome Ribbon Panel */
.welcome-banner-strip {
  background: linear-gradient(90deg, #101726 0%, #162235 60%, #111827 100%);
  border: 1px solid #1e293b;
  border-radius: var(--border-radius-lg);
  padding: 28px 32px;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

/* Subtle graphic ambient glow effect matching reference design */
.welcome-banner-strip::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 300px;
  height: 100%;
  background: radial-gradient(circle at 80% 50%, rgba(30, 41, 59, 0.4) 0%, transparent 70%);
  pointer-events: none;
}

.banner-text-content {
  position: relative;
  z-index: 2;
}

.welcome-subtitle {
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 400;
  margin: 0 0 8px 0;
  letter-spacing: 0.2px;
}

.portal-main-heading {
  color: #ffffff;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.3px;
  margin: 0;
  line-height: 1.3;
}

/* Core Control Header Shell Box Area */
.courses-management-block {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);

}

.block-header-toolbar {
  display: flex;
  flex-direction: column;
}

.section-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  margin: 0;
  padding: 24px;
    background-color: var(--bg-nav);
    border-radius: 12px 12px 0 0;

}

.toolbar-controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px;
}

/* Navigation filtering pill hooks */
.filter-pills-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.pill-button {
  background-color: var(--card-bg);
  border: 1px solid var(--border-secondary);
  color: var(--new-text-secondary);
  padding: 8px 18px;
  border-radius: 20px;
  font-size: var(--font-size-sm);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.pill-button:hover {
  border-color: var(--new-text-muted);
  color: var(--new-text-primary);
}

.pill-button.is-active {
  background: var(--primary-gradient);
  color: white;
  border-color: transparent;
}

/* Sorting Selector Popover architecture setup styles */
.sort-select-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.sort-label {
  color: var(--color-primary);
  font-size: var(--font-size-sm);
}

.custom-select-box {
  background-color: var(--card-bg);
  border: 1px solid var(--border-primary);
  color: var(--new-text-primary);
  padding: 8px 16px;
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-sm);
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  user-select: none;
  transition: border-color var(--transition-fast);
}

.custom-select-box:hover {
  border-color: var(--border-secondary);
}

.custom-select-box i {
  transition: transform var(--transition-fast);
}

.custom-select-box i.icon-rotated {
  transform: rotate(180deg);
}

/* Floating Popover Container Options Elements menu block lists */
.dropdown-popover-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  background-color: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-sm);
  width: 220px;
  box-shadow: var(--shadow-lg);
  z-index: var(--z-dropdown);
  padding: 4px 0;
  overflow: hidden;
}

.dropdown-menu-item {
  padding: 10px 16px;
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color var(--transition-fast);
}

.dropdown-menu-item:hover {
  background-color: var(--bg-muted);
  color: var(--new-text-primary);
}

.dropdown-menu-item.item-selected {
  color: var(--color-primary);
  background-color: var(--color-primary-light);
  font-weight: 500;
}

.text-success-icon {
  font-size: var(--font-size-md);
  color: var(--color-success);
}

/* Translucent Animation transition adjustments wrapper core keys */
.fade-slide-enter-active, .fade-slide-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.fade-slide-enter-from, .fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* Clean Outside Course Responsive Grid Alignment Wrapper Base */
.courses-responsive-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 4px 0;
}

@media (max-width: 1280px) {
  .courses-responsive-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .toolbar-controls-row {
    flex-direction: column;
    align-items: flex-start;
  }
  .sort-select-wrapper {
    width: 100%;
    justify-content: space-between;
  }
  .courses-responsive-grid {
        grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .toolbar-controls-row {
    flex-direction: column;
    align-items: flex-start;
  }
  .sort-select-wrapper {
    width: 100%;
    justify-content: space-between;
  }
  .courses-responsive-grid {
        grid-template-columns: 1fr;
  }
}
</style>