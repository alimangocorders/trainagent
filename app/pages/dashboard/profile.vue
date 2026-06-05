<!-- pages/dashboard/profile.vue -->
<template>
  <div class="profile-viewport-wrapper custom-scrollbar">
    
    <!-- Top Action Bar Profile Control Frame -->
    <header class="account-profile-header d-flex justify-content-between align-items-sm-center align-items-start flex-sm-row flex-column gap-3">
      <div class="header-titles w-100">
        <h1 class="main-profile-title m-0">Account Profile</h1>
        <p class="main-profile-subtitle m-0">Manage your personal and professional information.</p>
      </div>
      
      <div class="profile-actions-row d-flex align-items-center gap-2 w-sm-auto w-100 justify-content-end flex-wrap">
        <button 
          v-if="!isEditing" 
          @click="startEditing" 
          class="btn-profile-secondary d-flex align-items-center gap-2"
        >
          <i class="bi bi-pencil-square"></i>
          Edit Profile
        </button>
        <template v-else>
          <button @click="cancelEditing" class="btn-profile-secondary">Cancel</button>
          <button @click="saveChanges" class="btn-profile-primary">Save Changes</button>
        </template>
      </div>
    </header>

    <!-- User Branding Banner Hero Module -->
    <header class="profile-identity-hero position-relative overflow-hidden flex-shrink-0">
      <div class="identity-gradient-backdrop"></div>
      
      <div class="identity-content-row d-flex gap-3 align-items-sm-end align-items-center justify-content-between flex-sm-row flex-column">
        <div class="user-meta-core d-flex align-items-center gap-3 flex-sm-row flex-column text-center-mobile">
          
          <div class="avatar-fallback-wrapper position-relative mx-auto-mobile">
            <div class="avatar-fallback-circle d-flex align-items-center justify-content-center flex-shrink-0">
              <img v-if="profileData.avatarUrl" :src="profileData.avatarUrl" class="avatar-img-preview" alt="Avatar" />
              <span v-else class="initials-text">
                {{ profileData.firstName.charAt(0) }}{{ profileData.lastName.charAt(0) }}
              </span>
            </div>
            
            <button 
              v-if="isEditing" 
              @click="triggerAvatarSelection" 
              class="avatar-edit-icon-badge d-flex align-items-center justify-content-center"
              data-tooltip="Upload new image"
            >
              <i class="bi bi-pencil-fill"></i>
            </button>
            
            <input 
              type="file" 
              ref="avatarFileInput" 
              @change="handleAvatarChange" 
              accept="image/*" 
              class="d-none" 
            />
          </div>

          <div class="name-column w-100-mobile">
            <div class="d-flex align-items-center justify-content-center-mobile gap-2 flex-wrap">
              <h2 class="user-fullname m-0">{{ profileData.firstName }} {{ profileData.lastName }}</h2>
              <span class="active-student-pill mb-0">ACTIVE STUDENT</span>
            </div>
            <span class="user-handle-text">{{ profileData.email }}</span>
          </div>
        </div>
        
        <div class="date-birth-badge d-flex align-items-center gap-2 mx-auto-mobile">
          <i class="bi bi-calendar-event badge-icon calendar-icon-color"></i>
          <div class="d-flex flex-column text-start">
            <span class="badge-label-caption">DATE OF BIRTH</span>
            <span class="badge-value-text">{{ formatBirthdate(profileData.birthday) }}</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Clean Layout Sections Stack Container -->
    <main class="page-main-layout-stack">
      
      <!-- Detached Profile Inputs Component Container -->
      <ProfileFormFields 
        v-model="profileData" 
        :is-editing="isEditing" 
      />

      <!-- Change Password Workspace Card -->
      <section v-if="isEditing" class="profile-layout-segment password-change-card animate-fade-in">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <div class="panel-icon-circle d-flex align-items-center justify-content-center password-icon-color">
            <i class="bi bi-shield-lock"></i>
          </div>
          <h3 class="panel-section-title m-0">Security Update</h3>
        </div>

        <div class="security-grid-matrix">
          <!-- Current Password Container -->
          <div class="grid-meta-cell row-break-cell-full">
            <span class="cell-label">CURRENT PASSWORD</span>
            <div class="input-password-wrapper position-relative">
              <input 
                v-model="passwordForm.currentPassword" 
                :type="showCurrentPassword ? 'text' : 'password'" 
                class="cell-input-field pe-5"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                @click="showCurrentPassword = !showCurrentPassword" 
                class="password-visibility-toggle-btn d-flex align-items-center justify-content-center"
              >
                <i :class="showCurrentPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
              </button>
            </div>
          </div>
          
          <!-- New Password Container -->
          <div class="grid-meta-cell">
            <span class="cell-label">NEW PASSWORD</span>
            <div class="input-password-wrapper position-relative">
              <input 
                v-model="passwordForm.newPassword" 
                :type="showNewPassword ? 'text' : 'password'" 
                class="cell-input-field pe-5"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                @click="showNewPassword = !showNewPassword" 
                class="password-visibility-toggle-btn d-flex align-items-center justify-content-center"
              >
                <i :class="showNewPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
              </button>
            </div>
          </div>
          
          <!-- Confirm Password Container -->
          <div class="grid-meta-cell">
            <span class="cell-label">CONFIRM NEW PASSWORD</span>
            <div class="input-password-wrapper position-relative">
              <input 
                v-model="passwordForm.confirmPassword" 
                :type="showConfirmPassword ? 'text' : 'password'" 
                class="cell-input-field pe-5"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                @click="showConfirmPassword = !showConfirmPassword" 
                class="password-visibility-toggle-btn d-flex align-items-center justify-content-center"
              >
                <i :class="showConfirmPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Course Transcript Segment -->
      <section class="profile-layout-segment">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <div class="panel-icon-circle d-flex align-items-center justify-content-center">
            <i class="bi bi-journal-text"></i>
          </div>
          <h3 class="panel-section-title m-0">Transcript</h3>
        </div>

        <div class="table-responsive-wrapper custom-scrollbar">
          <ProfileTable :headers="transcriptHeaders" :items="transcripts">
            <template #progress="{ value }">
              <div class="table-progress-wrapper d-flex align-items-center gap-2">
                <div class="progress-bar-rail flex-grow-1 position-relative">
                  <div class="progress-bar-fill" :style="{ width: value + '%' }" :class="{ 'fill-completed': value === 100 }"></div>
                </div>
                <span class="progress-metric-label flex-shrink-0 text-end">{{ value }}%</span>
              </div>
            </template>

            <template #actions>
              <div class="table-actions-group d-flex align-items-center justify-content-end gap-2">
                <button class="action-btn-pill">Track exams</button>
                <button class="action-btn-icon d-flex align-items-center justify-content-center" data-tooltip="Change Period">
                  <i class="bi bi-calendar3"></i>
                </button>
              </div>
            </template>
          </ProfileTable>
        </div>
      </section>

      <!-- Financial Log Segment -->
      <section class="profile-layout-segment">
        <div class="panel-header-row d-flex align-items-center gap-2">
          <div class="panel-icon-circle d-flex align-items-center justify-content-center">
            <i class="bi bi-credit-card"></i>
          </div>
          <h3 class="panel-section-title m-0">Transactions</h3>
        </div>

        <div class="table-responsive-wrapper custom-scrollbar">
          <!-- Added v-slot item binding to grab current row information -->
          <ProfileTable :headers="transactionHeaders" :items="transactions">
            <template #actions="{ item }">
              <div class="d-flex justify-content-end align-items-center pe-2">
                <button 
                  @click="viewInvoice(item)"
                  class="invoice-inspect-icon-btn d-flex align-items-center justify-content-center" 
                  data-tooltip="View Invoice"
                >
                  <i class="bi bi-eye"></i>
                </button>
              </div>
            </template>
          </ProfileTable>
        </div>
      </section>

    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProfileTable from '~/components/dashboard/ProfileTable.vue'
import ProfileFormFields from '~/components/dashboard/ProfileFormFields.vue'

definePageMeta({
  layout: 'dashboard'
})

const router = useRouter()
const isEditing = ref(false)
const avatarFileInput = ref(null)

// Password Visibility States
const showCurrentPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const profileData = ref({
  avatarUrl: null, 
  username: 'tteast_29',
  studentId: 'ST-882910',
  firstName: 'Test',
  lastName: 'Teast',
  birthday: '1997-05-03',
  email: 'emarty29@gmail.com',
  phone: '+1 (555) 000-0000',
  street: '123 Financial District Way',
  city: 'New York',
  state: 'NY',
  zip: '10001',
  realEstateLicense: 'RE-99021-X',
  licenseType: 'Broker',
  diplomaStatus: 'Obtained'
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

let originalProfileData = {}

const startEditing = () => {
  originalProfileData = JSON.parse(JSON.stringify(profileData.value))
  isEditing.value = true
}

const resetPasswordFormVisibilityStates = () => {
  showCurrentPassword.value = false
  showNewPassword.value = false
  showConfirmPassword.value = false
}

const cancelEditing = () => {
  profileData.value = JSON.parse(JSON.stringify(originalProfileData))
  passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
  resetPasswordFormVisibilityStates()
  isEditing.value = false
}

const saveChanges = () => {
  if (passwordForm.value.newPassword) {
    console.log('Synchronizing new password credentials:', passwordForm.value)
  }
  passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
  resetPasswordFormVisibilityStates()
  isEditing.value = false
}

const triggerAvatarSelection = () => {
  if (avatarFileInput.value) {
    avatarFileInput.value.click()
  }
}

const handleAvatarChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      profileData.value.avatarUrl = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const formatBirthdate = (dateString) => {
  if (!dateString) return ''
  const parts = dateString.split('-')
  if (parts.length === 3) {
    const date = new Date(parts[0], parts[1] - 1, parts[2])
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const transcriptHeaders = ref([
  { label: 'Course Name', key: 'courseName' },
  { label: 'Status', key: 'status' },
  { label: 'Start Date', key: 'startDate' },
  { label: 'Completion', key: 'completion' },
  { label: 'Time To Complete', key: 'timeToComplete', align: 'center' },
  { label: 'Expiration Date', key: 'expirationDate' },
  { label: 'Progress', key: 'progress' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transcripts = ref([
  { courseName: 'Legal Update II (2026-2027) Course #42040 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 31, 2027', progress: 0 },
  { courseName: 'Legal Update I (2026-2027) Course #42039 4 Hours CE Credit', status: 'UnEnrolled', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jan 21, 2027', progress: 0 },
  { courseName: 'Principles of Real Estate II 122', status: 'InProgress', startDate: 'Aug 05, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Sep 1, 2026', progress: 67 },
  { courseName: 'Real Estate Practices', status: 'UnEnrolled', startDate: 'Jan 31, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jul 22, 2026', progress: 2 },
  { courseName: 'APRIL PL TEST COURSE', status: 'InProgress', startDate: 'Jan 21, 2026', completion: '-', timeToComplete: '0.00', expirationDate: 'Jun 2, 2026', progress: 44 },
  { courseName: 'Texas Real Estate Brokerage 751', status: 'Completed', startDate: 'Jan 05, 2026', completion: 'Apr 30, 2027', timeToComplete: '0.00', expirationDate: 'Apr 15, 2026', progress: 100 }
])

const transactionHeaders = ref([
  { label: 'Invoice #', key: 'invoice' },
  { label: 'Products', key: 'products' },
  { label: 'Transaction Amount', key: 'amount' },
  { label: 'Transaction Date', key: 'date' },
  { label: 'Actions', key: 'actions', align: 'right' }
])

const transactions = ref([
  { invoice: 'INV-7687', products: 'August 2018 Test - Texas Real Estate Brokerage 751', amount: '$2.00', date: 'Apr 28, 2026' },
  { invoice: '3205', products: 'Legal Update II (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 31, 2026' },
  { invoice: '3204', products: 'Legal Update I (2026-2027) 4 Hours CE Credit', amount: '$29.00', date: 'Jan 21, 2026' },
  { invoice: '2995', products: 'Proctoring for course Texas Law of Contracts 1251', amount: '$15.00', date: 'Nov 17, 2025' },
  { invoice: '1944', products: 'Texas Law of Contracts 1251', amount: '$15.00', date: 'Aug 20, 2025' }
])

// Dynamic routing function for parsing transaction item info over to the invoices page layout
const viewInvoice = (item) => {
  router.push({
    path: '/dashboard/invoices',
    query: {
      id: item.invoice,
      products: item.products,
      amount: item.amount,
      date: item.date
    }
  })
}
</script>

<style scoped>
/* Tooltip, layout panel, animation and responsive CSS code blocks remain entirely unchanged */
.profile-viewport-wrapper {
  font-family: var(--font-family);
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
  background-color: var(--bg-page);
}

.page-main-layout-stack {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

[data-tooltip] {
  position: relative;
}

[data-tooltip]::before {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) scale(0.92);
  background-color: #1e293b;
  color: #ffffff;
  font-size: 11px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transform-origin: bottom center;
  transition: opacity 0.15s cubic-bezier(0.16, 1, 0.3, 1), transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
}

[data-tooltip]::after {
  content: "";
  position: absolute;
  bottom: calc(100% + 3px);
  left: 50%;
  transform: translateX(-50%) translateY(2px);
  border-width: 5px 5px 0;
  border-style: solid;
  border-color: #1e293b transparent transparent;
  opacity: 0;
  pointer-events: none;
  z-index: 999;
  transition: opacity 0.12s cubic-bezier(0.16, 1, 0.3, 1);
}

[data-tooltip]:hover::before,
[data-tooltip]:focus-within::before {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}

[data-tooltip]:hover::after,
[data-tooltip]:focus-within::after {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

:deep(td:last-child) [data-tooltip]::before {
  left: auto;
  right: 0;
  transform: scale(0.92);
  transform-origin: bottom right;
}
:deep(td:last-child) [data-tooltip]:hover::before {
  transform: scale(1);
}
:deep(td:last-child) [data-tooltip]::after {
  left: auto;
  right: 10px;
  transform: translateY(2px);
}
:deep(td:last-child) [data-tooltip]:hover::after {
  transform: translateY(0);
}

.account-profile-header {
  padding-bottom: 8px;
  width: 100%;
}

.main-profile-title {
  color: var(--new-text-primary);
  font-size: var(--font-size-2xl);
  font-weight: 500;
  letter-spacing: -0.3px;
}

.main-profile-subtitle {
  color: var(--new-text-muted);
  font-size: var(--font-size-sm);
  margin-top: 4px;
  line-height: 1.4;
}

.btn-profile-secondary {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-primary);
  color: var(--new-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  padding: 9px 18px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--transition-fast);
}

.btn-profile-secondary:hover {
  background-color: var(--border-primary);
}

.btn-profile-primary {
  background: var(--primary-gradient);
  border: 1px solid var(--primary-gradient);
  color: white;
  font-size: var(--font-size-sm);
  font-weight: 600;
  padding: 9px 18px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity var(--transition-fast);
}

.btn-profile-primary:hover {
  opacity: 0.9;
}

.profile-identity-hero {
  background-color: var(--glass-bg);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-lg);
  min-height: 180px;
  padding: 20px;
  display: flex;
  align-items: flex-end;
}

.identity-gradient-backdrop {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  background: var(--primary-gradient);
}

.identity-content-row {
  width: 100%;
  position: relative;
  z-index: 2;
}

.avatar-fallback-wrapper {
  width: 88px;
  height: 88px;
}

.avatar-fallback-circle {
  width: 100%;
  height: 100%;
  background-color: var(--bg-page);
  border: 3px solid var(--border-primary);
  border-radius: 50%;
  box-shadow: var(--shadow-md);
  overflow: hidden;
  position: relative;
}

.avatar-img-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.avatar-edit-icon-badge {
  position: absolute;
  bottom: 0px;
  right: 0px;
  width: 26px;
  height: 26px;
  background-color: var(--color-primary);
  border: 2px solid var(--bg-page);
  border-radius: 50%;
  color: var(--text-inverse);
  font-size: var(--font-size-xs);
  cursor: pointer;
  z-index: var(--z-floating);
}

.initials-text {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 700;
  text-transform: uppercase;
}

.user-fullname {
  color: var(--new-text-primary);
  font-size: var(--font-size-xl);
  font-weight: 600;
  letter-spacing: -0.3px;
}

.active-student-pill {
  background-color: var(--status-pill);
  color: var(--status-text);
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  letter-spacing: 0.4px;
  line-height: 12px;
}

.user-handle-text {
  color: var(--new-text-muted);
  font-size: var(--font-size-sm);
  display: block;
  margin-top: 4px;
  word-break: break-all;
}

.date-birth-badge {
  background-color: var(--bg-page);
  border: 1px solid var(--border-primary);
  border-radius: var(--border-radius-sm);
  padding: 8px 14px;
  white-space: nowrap;
}

.calendar-icon-color {
  color: var(--color-primary) !important;
}

.badge-label-caption {
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: var(--new-text-muted);
  letter-spacing: 0.5px;
}

.badge-value-text {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--new-text-primary);
}

.name-column {
  margin-top: 48px;
}

:deep(.panel-header-row) {
  margin-bottom: 16px;
  padding-bottom: 4px;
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

.security-grid-matrix {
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
}

.cell-input-field:focus {
  border-color: var(--new-color-primary);
}

.password-visibility-toggle-btn {
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--new-text-muted);
  font-size: var(--font-size-base);
  cursor: pointer;
  padding: 0;
  z-index: 5;
}

.password-visibility-toggle-btn:hover {
  color: var(--new-text-secondary);
}

.row-break-cell-full {
  grid-column: 1 / -1;
}

.table-responsive-wrapper {
  width: 100%;
  overflow-x: auto;
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--border-primary);
}

.table-progress-wrapper {
  width: 90px;
}

.progress-bar-rail {
  height: 4px;
  background-color: var(--bg-secondary);
  border-radius: 2px;
}

.progress-bar-fill {
  height: 100%;
  background-color: var(--new-text-muted);
  border-radius: 2px;
}

.progress-bar-fill.fill-completed {
  background: var(--primary-gradient);
}

.progress-metric-label {
  font-size: var(--font-size-xs);
  color: var(--new-text-muted);
  width: 24px;
}

.action-btn-pill {
  background: var(--primary-gradient);
  border: none;
  color: white;
  font-size: var(--font-size-xs);
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
}

.action-btn-icon {
  background-color: transparent;
  border: 1px solid var(--border-primary);
  color: var(--new-color-success);
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: var(--font-size-xs);
}

.invoice-inspect-icon-btn {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  border: 1px solid var(--border-primary);
  font-size: var(--new-font-size-base);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-base);
}



.invoice-inspect-icon-btn:hover {
  background: var(--primary-gradient);
  border: 1px solid var(--primary-gradient);
  -webkit-text-fill-color: #ffffff; 
}
.animate-fade-in {
  animation: fadeIn var(--transition-base) cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 575px) {
  .text-center-mobile { text-align: center !important; flex-direction: column !important; }
  .mx-auto-mobile { margin-left: auto !important; margin-right: auto !important; }
  .justify-content-center-mobile { justify-content: center !important; }
  .w-100-mobile { width: 100% !important; }
  .name-column { margin-top: 12px; }
  .profile-identity-hero { align-items: center; padding-top: 44px; }
  .profile-actions-row { width: 100% !important; }
}

@media (min-width: 576px) and (max-width: 991px) {
  .security-grid-matrix { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 992px) {
  .security-grid-matrix { grid-template-columns: repeat(2, 1fr); padding: 24px; gap: 20px; }
}

.custom-scrollbar::-webkit-scrollbar { height: 4px; width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--border-primary); border-radius: 6px; }
</style>