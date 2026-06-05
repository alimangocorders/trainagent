<template>
  <div class="sections-stack-container">
    
    <section class="profile-layout-segment">
      <div class="panel-header-row d-flex align-items-center gap-2">
        <div class="panel-icon-circle d-flex align-items-center justify-content-center">
          <i class="bi bi-person"></i>
        </div>
        <h3 class="panel-section-title m-0">Personal Information</h3>
      </div>

      <div class="contact-grid-matrix">
        <div class="grid-meta-cell">
          <span class="cell-label">USERNAME</span>
          <input 
            :value="modelValue.username"
            @input="updateField('username', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field uneditable-tint-bg"
          />
        </div>
        <div class="grid-meta-cell">
          <span class="cell-label">STUDENT ID</span>
          <input 
            :value="modelValue.studentId"
            @input="updateField('studentId', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field uneditable-tint-bg"
          />
        </div>

        <div class="grid-meta-cell">
          <span class="cell-label">FIRST NAME</span>
          <input 
            :value="modelValue.firstName"
            @input="updateField('firstName', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>
        <div class="grid-meta-cell">
          <span class="cell-label">LAST NAME</span>
          <input 
            :value="modelValue.lastName"
            @input="updateField('lastName', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell row-break-cell-full">
          <span class="cell-label">BIRTHDAY</span>
          <div class="position-relative w-100">
            <input 
              :value="modelValue.birthday"
              @input="updateField('birthday', $event.target.value)"
              type="date" 
              :disabled="!isEditing" 
              class="cell-input-field date-field-input"
            />
          </div>
        </div>
      </div>
    </section>
    
    <section class="profile-layout-segment">
      <div class="panel-header-row d-flex align-items-center gap-2">
        <div class="panel-icon-circle d-flex align-items-center justify-content-center">
          <i class="bi bi-telephone"></i>
        </div>
        <h3 class="panel-section-title m-0">Contact Information</h3>
      </div>
      
      <div class="contact-grid-matrix">
        <div class="grid-meta-cell">
          <span class="cell-label">EMAIL ADDRESS</span>
          <input 
            :value="modelValue.email"
            @input="updateField('email', $event.target.value)"
            type="email" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell">
          <span class="cell-label">PHONE NUMBER</span>
          <input 
            :value="modelValue.phone"
            @input="updateField('phone', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell row-break-cell-full">
          <span class="cell-label">MAILING ADDRESS</span>
          <input 
            :value="modelValue.street"
            @input="updateField('street', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell regional-cell-city">
          <span class="cell-label">CITY</span>
          <input 
            :value="modelValue.city"
            @input="updateField('city', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell regional-cell-state" v-click-outside="closeStateDropdown">
          <span class="cell-label">STATE</span>
          <div class="custom-dropdown-container position-relative">
            <button
              type="button"
              class="dropdown-trigger-btn cell-input-field"
              :class="{ 'opened-state': stateOpen, 'disabled': !isEditing }"
              :disabled="!isEditing"
              @click="stateOpen = !stateOpen"
            >
              <span>{{ modelValue.state || 'Select State' }}</span>
              <i class="bi bi-chevron-down chevron-transition"></i>
            </button>
            
            <transition name="dropdown-slide">
              <ul v-if="stateOpen && isEditing" class="custom-dropdown-menu custom-scrollbar">
                <li 
                  v-for="option in stateOptions" 
                  :key="option"
                  class="dropdown-menu-item"
                  :class="{ 'item-selected': modelValue.state === option }"
                  @click="selectDropdownValue('state', option, closeStateDropdown)"
                >
                  {{ option }}
                  <i v-if="modelValue.state === option" class="bi bi-check check-indicator"></i>
                </li>
              </ul>
            </transition>
          </div>
        </div>

        <div class="grid-meta-cell regional-cell-zip">
          <span class="cell-label">ZIP</span>
          <input 
            :value="modelValue.zip"
            @input="updateField('zip', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>
      </div>
    </section>

    <section class="profile-layout-segment">
      <div class="panel-header-row d-flex align-items-center gap-2">
        <div class="panel-icon-circle d-flex align-items-center justify-content-center">
          <i class="bi bi-briefcase"></i>
        </div>
        <h3 class="panel-section-title m-0">Professional Information</h3>
      </div>

      <div class="contact-grid-matrix">
        <div class="grid-meta-cell">
          <span class="cell-label">REAL ESTATE LICENSE #</span>
          <input 
            :value="modelValue.realEstateLicense"
            @input="updateField('realEstateLicense', $event.target.value)"
            type="text" 
            :disabled="!isEditing" 
            class="cell-input-field"
          />
        </div>

        <div class="grid-meta-cell" v-click-outside="closeLicenseDropdown">
          <span class="cell-label">LICENSE TYPE</span>
          <div class="custom-dropdown-container position-relative">
            <button
              type="button"
              class="dropdown-trigger-btn cell-input-field"
              :class="{ 'opened-state': licenseOpen, 'disabled': !isEditing }"
              :disabled="!isEditing"
              @click="licenseOpen = !licenseOpen"
            >
              <span>{{ modelValue.licenseType || 'Select Type' }}</span>
              <i class="bi bi-chevron-down chevron-transition"></i>
            </button>
            
            <transition name="dropdown-slide">
              <ul v-if="licenseOpen && isEditing" class="custom-dropdown-menu custom-scrollbar">
                <li 
                  v-for="option in licenseOptions" 
                  :key="option"
                  class="dropdown-menu-item"
                  :class="{ 'item-selected': modelValue.licenseType === option }"
                  @click="selectDropdownValue('licenseType', option, closeLicenseDropdown)"
                >
                  {{ option }}
                  <i v-if="modelValue.licenseType === option" class="bi bi-check check-indicator"></i>
                </li>
              </ul>
            </transition>
          </div>
        </div>

        <div class="grid-meta-cell row-break-cell-full">
          <span class="cell-label mb-2">HIGH SCHOOL DIPLOMA STATUS</span>
          <div class="d-flex flex-wrap gap-3 align-items-center mt-1">
            <label class="custom-radio-container">
              <input 
                type="radio" 
                value="Obtained" 
                :checked="modelValue.diplomaStatus === 'Obtained'"
                @change="updateField('diplomaStatus', 'Obtained')"
                :disabled="!isEditing" 
              />
              <span class="radio-checkmark"></span>
              Obtained
            </label>
            <label class="custom-radio-container">
              <input 
                type="radio" 
                value="In Progress" 
                :checked="modelValue.diplomaStatus === 'In Progress'"
                @change="updateField('diplomaStatus', 'In Progress')"
                :disabled="!isEditing" 
              />
              <span class="radio-checkmark"></span>
              In Progress
            </label>
            <label class="custom-radio-container">
              <input 
                type="radio" 
                value="Not Applicable" 
                :checked="modelValue.diplomaStatus === 'Not Applicable'"
                @change="updateField('diplomaStatus', 'Not Applicable')"
                :disabled="!isEditing" 
              />
              <span class="radio-checkmark"></span>
              Not Applicable
            </label>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  isEditing: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const stateOpen = ref(false)
const licenseOpen = ref(false)

const stateOptions = ['NY', 'Washington', 'TX', 'CA']
const licenseOptions = ['Broker', 'Agent', 'Salesperson']

watch(() => props.isEditing, (newVal) => {
  if (!newVal) {
    closeStateDropdown()
    closeLicenseDropdown()
  }
})

const updateField = (key, value) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value
  })
}

const selectDropdownValue = (key, value, closeCallback) => {
  updateField(key, value)
  closeCallback()
}

const closeStateDropdown = () => { stateOpen.value = false }
const closeLicenseDropdown = () => { licenseOpen.value = false }

const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}
</script>

<style scoped>
.sections-stack-container {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.panel-header-row {
  margin-bottom: 16px;
  padding-bottom: 4px;
}

.panel-icon-circle {
  width: 40px;
  height: 40px;
  background-color: var(--color-primary);
  border-radius: 50%;
  color: white;
  font-size: 18px;
}

.panel-section-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
  font-weight: 600;
}

/* ==========================================================================
   STABLE GRID STRUCTURAL MATRIX
   ========================================================================== */
.contact-grid-matrix {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  background-color: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  padding: 16px;
}

.grid-meta-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.cell-label {
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: var(--new-text-muted);
  letter-spacing: 0.5px;
}

.cell-input-field {
  color: var(--new-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  margin: 0;
  background: var(--bg-page);
  border: 1px solid var(--border-primary);
  border-radius: 8px;
  padding: 11px 14px;
  width: 100%;
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.cell-input-field:not(:disabled):focus {
  border-color: var(--new-color-primary);
}

.cell-input-field:disabled {
  background-color: var(--bg-secondary);
  border-color: var(--border-primary);
  color: var(--new-text-muted);
  cursor: not-allowed;
}

.uneditable-tint-bg:disabled {
  background-color: var(--bg-muted);
  border-color: var(--border-secondary);
}

/* ==========================================================================
   CALENDAR NATIVE ICON tint CUSTOMIZATION
   ========================================================================== */
.date-field-input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  filter: invert(47%) sepia(87%) saturate(1814%) hue-rotate(174deg) brightness(98%) contrast(102%);
  transition: opacity var(--transition-fast);
}

.date-field-input:disabled::-webkit-calendar-picker-indicator {
  cursor: not-allowed;
  filter: invert(70%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(90%) contrast(90%);
  opacity: 0.5;
}

/* ==========================================================================
   CUSTOM DROPDOWN FRAMEWORK STYLES
   ========================================================================== */
.custom-dropdown-container {
  width: 100%;
}

.dropdown-trigger-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  text-align: left;
}

.dropdown-trigger-btn.disabled {
  cursor: not-allowed;
}

.dropdown-trigger-btn.opened-state:not(.disabled) {
  border-color: var(--new-color-primary);
}

.chevron-transition {
  font-size: var(--font-size-xs);
  color: var(--new-text-muted);
  transition: transform var(--transition-fast) ease;
  display: inline-flex;
}

.opened-state .chevron-transition {
  transform: rotate(180deg);
}

.custom-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  width: 100%;
  background-color: var(--card-bg);
  border: 1px solid var(--border-primary);
  border-radius: 8px;
  box-shadow: var(--shadow-md);
  padding: 6px;
  margin: 0;
  list-style: none;
  z-index: var(--z-floating, 99);
  max-height: 220px;
  overflow-y: auto;
}

.dropdown-menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  font-size: var(--font-size-sm);
  color: var(--new-text-primary);
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.dropdown-menu-item:hover {
  background-color: var(--bg-secondary);
}

.dropdown-menu-item.item-selected {
  background-color: var(--bg-secondary);
  color: var(--new-color-primary);
  font-weight: 600;
}

.check-indicator {
  font-size: var(--font-size-base);
  color: var(--new-color-primary);
}

.dropdown-slide-enter-active,
.dropdown-slide-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-slide-enter-from,
.dropdown-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* ==========================================================================
   RADIO BUTTON STYLING
   ========================================================================== */
.custom-radio-container {
  display: flex;
  align-items: center;
  position: relative;
  padding-left: 20px;
  cursor: pointer;
  font-size: var(--font-size-sm);
  color: var(--new-text-primary);
  user-select: none;
}

.custom-radio-container input {
  position: absolute;
  opacity: 0;
}

.radio-checkmark {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 14px;
  width: 14px;
  background-color: transparent;
  border: 1px solid var(--border-secondary);
  border-radius: 50%;
}

.custom-radio-container input:checked ~ .radio-checkmark {
  border-color: var(--color-primary);
}

.radio-checkmark::after {
  content: "";
  position: absolute;
  display: none;
  top: 3px;
  left: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-primary);
}

.custom-radio-container input:checked ~ .radio-checkmark::after {
  display: block;
}

.custom-radio-container input:disabled ~ .radio-checkmark {
  opacity: 0.4;
}

/* ==========================================================================
   MEDIA QUERIES FOR CLEAN GRID ALIGNMENT
   ========================================================================== */
@media (min-width: 576px) {
  .contact-grid-matrix {
    grid-template-columns: repeat(2, 1fr);
  }
  .row-break-cell-full {
    grid-column: 1 / span 2;
  }
  
  /* 3-Column structural split arrangement for City, State, and Zip fields */
  .regional-cell-city {
    grid-column: span 1;
  }
  .regional-cell-state {
    grid-column: span 1;
  }
  .regional-cell-zip {
    grid-column: 1 / span 2; /* Drops down nicely on medium devices */
  }
}

@media (min-width: 992px) {
  .contact-grid-matrix {
    grid-template-columns: repeat(6, 1fr);
    padding: 24px;
    gap: 20px;
  }
  
  /* Each standard block takes up 3 columns out of 6 (Equating to 2 side-by-side fields) */
  .grid-meta-cell {
    grid-column: span 3;
  }
  
  .row-break-cell-full {
    grid-column: 1 / span 6;
  }

  /* Split City (2 cols), State (2 cols), and Zip (2 cols) into an aligned single-row spanning 6 cols total */
  .regional-cell-city {
    grid-column: span 2;
  }
  .regional-cell-state {
    grid-column: span 2;
  }
  .regional-cell-zip {
    grid-column: span 2;
  }
}

.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-primary); border-radius: 6px; }
</style>