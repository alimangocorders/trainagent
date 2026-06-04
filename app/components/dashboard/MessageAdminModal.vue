<template>
  <teleport to="body">
    <transition name="modal-fade">
      <div v-if="isOpen" class="modal-backdrop-overlay" @click.self="$emit('close')">
        <div class="message-modal-card" role="dialog" aria-modal="true">
          
          <header class="modal-header-block">
            <h2 class="modal-title-text">Send Message to School Administrator</h2>
            <button class="modal-close-icon-btn" @click="$emit('close')" aria-label="Close Modal">
              <i class="bi bi-x-lg"></i>
            </button>
          </header>

          <form @submit.prevent="handleSubmit" class="modal-body-form">
            
            <div class="form-group-row">
              <label for="message-title" class="field-label-text">Title</label>
              <input 
                id="message-title"
                v-model="form.title"
                type="text" 
                placeholder="Message about out-of-state Transacrions 19:10"
                class="form-input-field"
                required
              />
            </div>

            <div class="form-group-row">
              <label for="message-body" class="field-label-text">Message</label>
              <textarea 
                id="message-body"
                v-model="form.message"
                placeholder="Enter Your Message"
                class="form-textarea-field"
                rows="5"
                required
              ></textarea>
            </div>

            <footer class="modal-actions-footer">
              <button type="button" class="action-cancel-btn" @click="$emit('close')">
                Cancel
              </button>
              <button type="submit" class="action-send-btn" :disabled="isSubmitting">
                <span>{{ isSubmitting ? 'Sending...' : 'Send' }}</span>
              </button>
            </footer>

          </form>

        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'submit'])

const isSubmitting = ref(false)
const form = reactive({
  title: '',
  message: ''
})

// Reset form fields when the modal opens
watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    form.title = ''
    form.message = ''
  }
})

const handleSubmit = () => {
  isSubmitting.value = true
  setTimeout(() => {
    emit('submit', { ...form })
    isSubmitting.value = false
    emit('close')
  }, 600)
}
</script>

<style scoped>
/* ==========================================================================
   MESSAGE POPUP MODAL STYLING (USING SPECIFIED DESIGN VARIABLES)
   ========================================================================== */
.modal-backdrop-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: var(--bg-overlay);
  backdrop-filter: blur(var(--glass-blur, 10px));
  -webkit-backdrop-filter: blur(var(--glass-blur, 10px));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-md);
  z-index: var(--z-modal);
}

.message-modal-card {
  width: 100%;
  max-width: 615px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: var(--font-family);
}

/* Header structural styles */
.modal-header-block {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 28px 20px 28px;
  border-bottom: 1px solid var(--border-color);
}

.modal-title-text {
  color: var(--new-text-primary);
  font-size: var(--font-size-lg);
  font-weight: 500;
  margin: 0;
}

.modal-close-icon-btn {
  background: none;
  border: none;
  color: var(--new-text-muted);
  font-size: var(--font-size-lg);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  transition: color var(--transition-fast);
}

.modal-close-icon-btn:hover {
  color: var(--new-text-primary);
}

/* Form block controls positioning rules */
.modal-body-form {
  padding: 24px 28px 28px 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field-label-text {
  color: var(--new-text-primary);
  font-size: var(--font-size-md);
  font-weight: 400;
}

/* Inputs fields visual properties matching token variables */
.form-input-field,
.form-textarea-field {
  width: 100%;
  background-color: var(--glass-bg);
  border: 1px solid var(--border-secondary);
  border-radius: var(--border-radius-lg);
  color: var(--new-text-primary);
  padding: 13px 16px;
  font-size: var(--new-font-size-base);
  outline: none;
  font-family: var(--font-family);
  transition: border-color var(--transition-fast);
}

.form-input-field::placeholder,
.form-textarea-field::placeholder {
  color: var(--new-text-muted);
}

.form-input-field:focus,
.form-textarea-field:focus {
  border-color: var(--new-color-primary);
}

.form-textarea-field {
  resize: none;
}

/* Footer Control layouts properties matching design tokens */
.modal-actions-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 14px;
  margin-top: 8px;
}

.action-cancel-btn {
  background-color: transparent;
  border: 1px solid var(--border-secondary);
  color: var(--new-text-primary);
  font-size: var(--new-font-size-base);
  font-weight: 400;
  padding: 10px 24px;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.action-cancel-btn:hover {
  background-color: var(--border-primary);
}

.action-send-btn {
  background: var(--primary-gradient);
  border: none;
  color: var(--text-inverse);
  font-size: var(--new-font-size-base);
  font-weight: 500;
  padding: 11px 34px;
  border-radius: 999px;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}

.action-send-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.action-send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Base Transitions styling */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity var(--transition-fast);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>