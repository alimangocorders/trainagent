<template>
  <section class="pt-5 bg-page">
    <div class="container text-center mb-5">
      <TopBadge text="Washington Real Estate School" icon="bi-geo-alt" />


      <h1 class="heading-lg text-primary-theme fw-bold mb-2"">Get Your Washington Real Estate License in 2026</h1>
      <p class=" paragraph-text text-secondary mx-auto" style="max-width: 600px;">
        TREC-approved courses and packages to help you earn your Washington real estate license on your schedule.
        </p>

        <!-- Tabs Wrapper -->
        <div class="tabs-wrapper d-flex flex-wrap justify-content-center gap-2 mt-4">
          <button v-for="tab in tabs" :key="tab.id" class="btn-filter" :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id">
            {{ tab.label }}
          </button>
        </div>
    </div>

    <!--
      StateTab receives:
        - activeTab  : which tab is selected
        - contentData: the full data map for this state
    -->
<StateTab
  :active-tab="activeTab"
  :content-data="washingtonContentData"
  state-key="washington"
/>

</section>
</template>

<script setup>
import { ref } from 'vue'
import StateTab from '~/components/statestabs/statestab.vue'
import TopBadge from '~/components/ui/TopBadge.vue';


import { websiteData } from '~/data/states';
const { washingtonContentData } = websiteData;

// ─── Active tab ───────────────────────────────────────────
const activeTab = ref('license')

const tabs = [
  { id: 'license', label: 'Get Your License' },
  { id: 'renewal', label: 'First Renewal' },
  { id: 'ce', label: 'Continuing Education' },
  { id: 'broker', label: "Broker's License" },
]

useHead({
  title: 'Washington Real Estate License | State Approved Courses',
  meta: [
    { name: 'description', content: 'Get your Washington Real Estate License with Train Agents. TREC-approved 180-hour qualifying education courses.' }
  ]
})
</script>

<style scoped>
.bg-page {
  background: var(--bg-secondary);
}

.text-primary-theme {
  color: var(--new-text-primary);
}


/* Tabs Wrapper */
.tabs-wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;

  width: fit-content;
  margin-inline: auto;
  margin-top: 1.5rem;
  padding: 8px;
  border: 1px solid var(--border-primary);
  border-radius: 999px;
  background: var(--bg-secondary);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  box-shadow: var(--shadow-sm);
  transition: var(--transition-base);
}

/* Tab Button */
.btn-filter {
  border: 1px solid var(--border-primary);
  background: transparent;
  color: var(--new-text-secondary);
  padding: 10px 22px;
  border-radius: 999px;
  font-size: var(--new-font-size-base);
  font-family: var(--font-family);
  font-weight: 500;
  transition: all var(--transition-base);
  cursor: pointer;
}

/* Hover */
.btn-filter:hover {
  color: var(--new-text-primary);
  border-color: var(--border-secondary);
  background: var(--bg-secondary);
}

/* Active Tab */
.btn-filter.active {
  background: var(--primary-gradient);
  color: white;
  border-color: transparent;
  box-shadow: var(--shadow-md);
}

.course-img-wrap {
  position: relative;
  height: 160px;
  width: 100%;
  overflow: hidden;
}

.course-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.course-img-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a3a5c 0%, #2ECC71 100%);
  opacity: 0.75;
}

/* Responsive */
@media (max-width: 768px) {
  .tabs-wrapper {
    padding: 6px;
    gap: 8px;
  }

  .btn-filter {
    padding: 8px 16px;
    font-size: var(--font-size-sm);
  }


  .tabs-wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;

  width: fit-content;
  margin-inline: auto;
  margin-top: 1.5rem;
  padding: 16px;
  border: 1px solid var(--border-primary);
  border-radius: 12px;
  background: var(--bg-secondary);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  box-shadow: var(--shadow-sm);
  transition: var(--transition-base);
}
  /* Tab Button */
.btn-filter {
  width: 100%;
}
}
</style>