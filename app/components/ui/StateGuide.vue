<template>
    <section class="py-5 bg-page">
        <div class="container">
            <div class="row g-5">

                <!-- Sticky TOC sidebar -->
                <div class="col-lg-4">
                    <div class="sticky-top" style="top: 100px; z-index: 10;">
                        <div class="glass-panel p-4">
                            <h5 class="fw-bold mb-4 text-primary-theme">In This Guide</h5>
                            <ul class="list-unstyled guide-nav">
                                <li v-for="(item, index) in guide.navItems" :key="item.id" class="mb-3">
                                    <a :href="'#' + item.id" class="text-decoration-none d-flex align-items-start"
                                        :class="{ active: activeSection === item.id }"
                                        @click.prevent="scrollTo(item.id)">
                                        <span class="me-2 toc-num">{{ index + 1 }}.</span>{{ item.title }}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Guide content -->
                <div class="col-lg-8">
                    <!-- Header -->
                    <div class="mb-5">
                        <TopBadge text="Step-by-Step Guide" icon="bi-book" />

                        <h2 class="heading-md fw-bold mb-3 text-primary-theme">{{ guide.title }}</h2>
                        <p class="text-secondary guidance-subtext">{{ guide.intro }}</p>
                    </div>

                    <!-- Dynamic sections -->
                    <div v-for="section in guide.sections" :id="section.id" :key="section.id"
                        class="guide-section mb-5">
                        <div class="d-flex align-items-center mb-4">
                            <div class="step-number me-3">{{ section.step }}</div>
                            <h3 class="h4 fw-bold mb-0 text-primary-theme">{{ section.title }}</h3>
                        </div>

                        <div class="guide-content-box p-4">

                            <template v-if="section.type === 'three-day-rule'">
                                <div>
                                    <div class="d-flex align-items-start mb-3">
                                        <div class="info-icon-circle me-3">
                                            <i class="bi bi-info-lg"></i>
                                        </div>
                                        <p class="text-secondary mb-0" v-html="highlightDays(section.body)"></p>
                                    </div>

                                    <div v-if="section.timeline" class="pro-tip-box p-4 rounded-lg mt-3">
                                        <div class="text-uppercase fw-bold text-primary mb-3" style="font-size: 14px;">
                                            {{ section.timeline.title || 'Pro Tip: Timeline Example' }}
                                        </div>
                                        <div class="row align-items-center text-center text-md-start">
                                            <div class="col-md-5">
                                                <div class="text-uppercase" style="font-size: 12px;">{{
                                                    section.timeline.startLabel }}</div>
                                                <div class="fw-bold text-primary-theme">{{ section.timeline.startValue
                                                    }}</div>
                                            </div>
                                            <div class="col-md-2 text-center py-2">
                                                <i class="bi bi-arrow-right fs-4 text-muted"></i>
                                            </div>
                                            <div class="col-md-5">
                                                <div class="text-success text-uppercase" style="font-size: 12px;">{{
                                                    section.timeline.endLabel }}</div>
                                                <div class="fw-bold text-primary-theme">{{ section.timeline.endValue }}
                                                </div>
                                            </div>
                                        </div>
                                        <div class="mt-3 fst-italic" style="font-size: 12px;">
                                            {{ section.timeline.note }}
                                        </div>
                                    </div>

                                    <div v-if="section.alert"
                                        class="strict-alert mt-4 d-flex align-items-center p-3 rounded">
                                        <i class="bi bi-exclamation-triangle-fill me-3"></i>
                                        <span class="small-text fw-bold">{{ section.alert }}</span>
                                    </div>
                                </div>
                            </template>
                            <!-- ── type: guarantee ── -->
                            <template v-else-if="section.type === 'guarantee'">
                                <p class="text-secondary  mb-4">{{ section.body }}</p>
                                <div class="d-grid gap-3">
                                    <div v-for="(check, i) in section.checks" :key="i"
                                        class="check-item d-flex align-items-center p-3"
                                        :class="{ 'opacity-60': check.excluded }">
                                        <div class="check-icon me-3"
                                            :class="check.excluded ? 'bg-warning-icon' : 'bg-success-icon'">
                                            <i
                                                :class="check.excluded ? 'bi bi-exclamation-triangle' : 'bi bi-check-lg'"></i>
                                        </div>
                                        <span class="text-secondary">{{ check.text }}</span>
                                    </div>
                                </div>
                            </template>

                            <!-- ── type: grid (numbered 2-col grid) ── -->
                            <template v-else-if="section.type === 'grid'">
                                <div class="row g-3">
                                    <div v-for="(item, gi) in section.gridItems" :key="gi" class="col-md-6">
                                        <div class="grid-item p-3">
                                            <span class="grid-num">{{ String(gi + 1).padStart(2, '0') }}</span>
                                            <p class="text-secondary mb-0 mt-1">{{ item }}</p>
                                        </div>
                                    </div>
                                </div>
                            </template>

                            <!-- ── type: checklist ── -->
                            <template v-else-if="section.type === 'checklist'">
                                <ul class="list-unstyled mb-0">
                                    <li v-for="(item, ci) in section.checkItems" :key="ci"
                                        class="check-item d-flex align-items-center p-3 mb-2">
                                        <div
                                            class="check-icon bg-success-icon me-3 flex justify-content-center align-items-center">
                                            <i class="bi bi-check-lg text-success"></i>
                                        </div>
                                        <span class="text-secondary ">{{ item }}</span>
                                    </li>
                                </ul>
                            </template>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import TopBadge from '~/components/ui/TopBadge.vue';


defineProps({
    guide: {
        type: Object,
        required: true,
    },
})

const activeSection = ref('')

function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        activeSection.value = id
    }
}

// Bold "3 days" and "12 hours per day" in the 3-day rule body
function highlightDays(text) {
    if (!text) return ''
    return text
        .replace(/(3 days)/gi, '<strong class="text-success-detail">$1</strong>')
        .replace(/(12 hours per day)/gi, '<strong class="text-success-detail">$1</strong>')
}
</script>

<style scoped>
/* TOC */
/* Highlighting for v-html content */
:deep(.text-success-detail) {
    color: #4ade80 !important;
    /* Texas Green from design */
    font-weight: 700;
}



/* Info Icon Circle */
.info-icon-circle {
    width: 32px;
    height: 32px;
    border: 2px solid var(--new-color-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--new-color-primary);
    flex-shrink: 0;
}

/* Strict Alert Box matching the image */
.strict-alert {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #a1a1aa;
}

.strict-alert i {
    color: #f87171;
    /* Warning red/orange */
}

.pro-tip-box {
    background: rgba(var(--new-color-primary-rgb), 0.05);
    border: 1px solid rgba(var(--new-color-primary-rgb), 0.1);
}


.guide-content-box :deep(.text-success-detail) {
    color: var(--new-color-primary) !important;
}

.guide-nav a {
    color: var(--new-text-secondary);
    font-size: var(--new-font-size-base);
    transition: color var(--transition-fast);
    line-height: 1.4;
}

.guide-nav a.active,
.guide-nav a:hover {
    color: var(--new-color-primary);
}

.toc-num {
    color: var(--new-color-primary);
    font-weight: 700;
}

/* Step badge */
.step-badge {
    display: inline-flex;
    align-items: center;
    background: rgba(74, 144, 217, 0.1);
    color: var(--new-color-primary);
    padding: 4px 14px;
    border-radius: 50px;
    font-size: var(--font-size-xs);
    font-weight: 600;
}

.guidance-subtext {
    font-size: var(--font-size-md);
}

/* Step number circle */
.step-number {
    width: 40px;
    height: 40px;
    min-width: 40px;
    background: var(--primary-gradient);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-weight: 800;
    font-size: var(--font-size-sm);
}

/* Glass panel (TOC) */
.glass-panel {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(var(--glass-blur));
    border-radius: var(--border-radius-lg);
}

/* Guide content box */
.guide-content-box {
    background: var(--card-bg);
    border: 1px solid var(--border-primary);
    border-radius: var(--border-radius-lg);
}

/* Pro tip box */
.pro-tip-box {
    background: rgba(74, 144, 217, 0.05);
    border: 1px solid rgba(74, 144, 217, 0.15);
    border-radius: var(--border-radius-md);
}

/* Warning alert */
.warn-alert {
    background: rgba(212, 136, 6, 0.08);
    border: 1px solid rgba(212, 136, 6, 0.2);
    border-radius: var(--border-radius-md);
    padding: 12px 16px;
    font-size: var(--font-size-sm);
    color: var(--color-warning);
}

/* Guarantee check items */
.check-item {
    background: var(--bg-secondary);
    border: 1px solid var(--border-primary);
    border-radius: var(--border-radius-md);
}

.check-icon {
    width: 28px;
    height: 28px;
    min-width: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 0.8rem;
}

.bg-success-icon {
    background-color: var(--color-success);
}

.bg-warning-icon {
    background-color: #37270a;
}

.opacity-60 {
    opacity: 0.6;
}

/* Grid items */
.grid-item {
    background: var(--bg-secondary);
    border: 1px solid var(--border-primary);
    border-radius: var(--border-radius-md);
    height: 100%;
}

.grid-num {
    font-size: var(--font-size-md);
    font-weight: 800;
    color: var(--new-color-primary);
}

/* Checklist rows */
.check-row {
    border-bottom: 1px solid var(--border-primary);
}

.check-row:last-child {
    border-bottom: none;
}

.text-primary-theme {
    color: var(--new-text-primary);
    font-size: 20px;
}
</style>