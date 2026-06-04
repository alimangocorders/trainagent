<template>
  <div class="messages-layout-container d-flex position-relative overflow-hidden w-100">
    
    <!-- ==========================================================================
       SIDEBAR PANELS (THREADS STACK)
       ========================================================================== -->
    <aside 
      class="messages-sidebar-pane d-flex flex-column flex-shrink-0" 
      :class="{ 'mobile-hidden': isMobile && isMobileChatActive }"
    >
      <!-- Title & Compose Header Box -->
      <div class="d-flex justify-content-between align-items-center padding-sidebar-header">
        <h2 class="sidebar-pane-title m-0 p-0">Messages</h2>
        <button 
          class="compose-message-btn d-flex align-items-center justify-content-center"
          title="New Message"
          @click="initiateNewMessage"
        >
          <i class="bi bi-pencil-square"></i>
        </button>
      </div>
      
      <div class="search-input-wrapper position-relative">
        <i class="bi bi-filter filter-prefix-icon position-absolute top-50 translate-middle-y"></i>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Filter messages" 
          class="sidebar-search-field w-100"
        />
      </div>

      <div class="message-pills-row custom-scrollbar d-flex">
        <button 
          v-for="filter in ['All', 'New', 'Opened', 'Answered']" 
          :key="filter"
          class="msg-pill-btn flex-shrink-0 text-nowrap"
          :class="{ 'is-active': activeFilter === filter }"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>

      <div class="threads-scroll-stack custom-scrollbar flex-grow-1 overflow-auto">
        <div 
          v-for="thread in filteredThreads" 
          :key="thread.id"
          class="thread-card-item d-flex position-relative"
          :class="{ 'is-selected': !isComposingNew && selectedThreadId === thread.id }"
          @click="selectThread(thread.id)"
        >
          <div class="avatar-frame-box position-relative flex-shrink-0">
            <img :src="thread.avatar" :alt="thread.sender" class="user-avatar-img w-100 h-100 rounded-circle" />
            <span class="status-indicator-dot position-absolute rounded-circle" :class="thread.onlineStatus"></span>
          </div>

          <div class="thread-meta-body flex-grow-1 custom-min-w-0">
            <div class="thread-header-line d-flex justify-content-between align-items-baseline">
              <h4 class="sender-name-text text-truncate pe-2">{{ thread.sender }}</h4>
              <span class="timestamp-meta-text flex-shrink-0">{{ thread.time }}</span>
            </div>
            <p class="snippet-preview-text text-nowrap overflow-hidden text-truncate m-0">{{ thread.lastMessageSnippet }}</p>
            <span class="context-tag-label d-inline-block">{{ thread.courseContext }}</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- ==========================================================================
       MAIN VIEWPORT CHAT PANE
       ========================================================================== -->
    <!-- Case A: Display Active Existing Conversation Thread -->
    <main 
      v-if="activeThread && !isComposingNew" 
      class="chat-viewport-pane d-flex flex-column flex-grow-1 custom-min-w-0"
      :class="{ 'mobile-visible': isMobile && isMobileChatActive }"
    >
      <header class="chat-window-header d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center custom-min-w-0">
          <button v-if="isMobile" @click="isMobileChatActive = false" class="mobile-back-action-btn d-flex align-items-center justify-content-center">
            <i class="bi bi-chevron-left"></i>
          </button>

          <div class="avatar-frame-box header-avatar-sizing position-relative flex-shrink-0">
            <img :src="activeThread.avatar" :alt="activeThread.sender" class="user-avatar-img w-100 h-100 rounded-circle" />
            <span class="status-indicator-dot position-absolute rounded-circle" :class="activeThread.onlineStatus"></span>
          </div>
          
          <div class="header-details-column d-flex flex-column ms-3 custom-min-w-0">
            <div class="header-name-row d-flex align-items-center">
              <h3 class="active-chat-username text-truncate m-0 pe-2">{{ activeThread.sender }}</h3>
              <span class="badge-status-pill flex-shrink-0">{{ activeThread.onlineStatus.toUpperCase() }}</span>
            </div>
            <div class="header-subtext-meta d-flex align-items-center text-truncate">
              <span class="meta-course-title text-truncate">{{ activeThread.courseContext }}</span>
              <span class="meta-divider-bullet mx-1">•</span>
              <span class="meta-course-code flex-shrink-0">{{ activeThread.courseCode }}</span>
            </div>
          </div>
        </div>
      </header>

      <section class="chat-subject-ribbon custom-min-w-0">
        <span class="subject-title-label d-block">SUBJECT</span>
        <h4 class="subject-content-text text-truncate w-100" :title="activeThread.subject">
          {{ activeThread.subject }}
        </h4>
      </section>

      <div ref="chatContainer" class="conversation-bubbles-container custom-scrollbar d-flex flex-column flex-grow-1 overflow-auto">
        <div class="date-marker-divider d-flex justify-content-center">
          <span class="date-marker-pill">OCTOBER 27, 2023</span>
        </div>

        <div 
          v-for="message in activeThread.messages" 
          :key="message.id"
          class="message-bubble-row d-flex"
          :class="message.senderRole === 'user' ? 'row-outgoing-align align-self-end' : 'row-incoming-align align-self-start'"
        >
          <div v-if="message.senderRole !== 'user'" class="bubble-avatar-wrapper flex-shrink-0 me-2">
            <img :src="activeThread.avatar" alt="avatar" class="bubble-sender-avatar w-100 h-100 rounded-circle" />
          </div>

          <div class="bubble-content-block d-flex flex-column">
            <div 
              class="message-text-bubble"
              :class="message.senderRole === 'user' ? 'bubble-outgoing' : 'bubble-incoming'"
            >
              <p class="bubble-paragraph-text m-0">{{ message.text }}</p>
            </div>
            <div class="bubble-timestamp-line">
              <span class="bubble-time-text">{{ message.time }}</span>
              <span v-if="message.senderRole === 'user'" class="read-receipt-check"> • Read</span>
            </div>
          </div>
        </div>
      </div>

      <footer class="chat-input-footer-action-bar">
        <div class="input-inner-flex-box d-flex align-items-center">
          <button class="emoji-picker-action-btn d-flex align-items-center justify-content-center">
            <i class="bi bi-emoji-smile"></i>
          </button>
          <input 
            v-model="newMessageText"
            type="text" 
            placeholder="Write a message..." 
            class="chat-footer-text-input flex-grow-1 custom-min-w-0"
            @keyup.enter="sendMessage"
          />
          <button class="send-message-action-btn d-flex align-items-center justify-content-center flex-shrink-0" @click="sendMessage">
            <i class="bi bi-send-fill"></i>
          </button>
        </div>
      </footer>
    </main>

    <!-- Case B: Display Compose Slate Viewport Configuration -->
    <main 
      v-else
      class="chat-viewport-pane d-flex flex-column flex-grow-1 custom-min-w-0"
      :class="{ 'mobile-visible': isMobile && isMobileChatActive }"
    >
      <header class="chat-window-header d-flex align-items-center">
        <button v-if="isMobile" @click="isMobileChatActive = false" class="mobile-back-action-btn d-flex align-items-center justify-content-center">
          <i class="bi bi-chevron-left"></i>
        </button>
        <h3 class="active-chat-username m-0">New Message</h3>
      </header>

      <!-- Recipient Select Line Wrapper -->
      <section class="compose-address-bar d-flex align-items-center position-relative">
        <span class="address-label flex-shrink-0">To:</span>
        <div class="select-field-custom-wrapper flex-grow-1 position-relative">
          <select v-model="newThreadData.recipientId" class="compose-select-dropdown w-100">
            <option value="" disabled selected>Select a dynamic instructor or agent...</option>
            <option v-for="user in directoryOptions" :key="user.id" :value="user.id">
              {{ user.name }} ({{ user.role }})
            </option>
          </select>
          <i class="bi bi-chevron-down select-arrow-overlay position-absolute top-50 translate-middle-y pointer-events-none"></i>
        </div>
      </section>

      <!-- Context Course Select Line Wrapper -->
      <section class="compose-address-bar d-flex align-items-center position-relative border-top-0 pt-0">
        <span class="address-label flex-shrink-0">Course:</span>
        <div class="select-field-custom-wrapper flex-grow-1 position-relative">
          <select v-model="newThreadData.courseIndex" class="compose-select-dropdown w-100">
            <option value="" disabled selected>Select corresponding course module...</option>
            <option v-for="(course, index) in coursesDirectory" :key="index" :value="index">
              {{ course.title }} — {{ course.code }}
            </option>
          </select>
          <i class="bi bi-chevron-down select-arrow-overlay position-absolute top-50 translate-middle-y pointer-events-none"></i>
        </div>
      </section>

      <section class="chat-subject-ribbon compose-subject-input-box">
        <span class="subject-title-label d-block">SUBJECT LINE</span>
        <input 
          v-model="newThreadData.subject" 
          type="text" 
          placeholder="Enter detailed conversation topic..." 
          class="compose-subject-field w-100"
        />
      </section>

      <!-- Blank Draft Setup Canvas Spacer Area -->
      <div class="conversation-bubbles-container d-flex align-items-center justify-content-center flex-grow-1 text-center opacity-50">
        <div class="p-4 d-flex flex-column align-items-center">
          <div class="empty-icon-hexagon mb-3 d-flex align-items-center justify-content-center">
            <i class="bi bi-chat-left-text text-muted"></i>
          </div>
          <p class="small text-muted m-0 max-w-ch">Type your message statement below to activate this secure thread canvas.</p>
        </div>
      </div>

      <footer class="chat-input-footer-action-bar">
        <div class="input-inner-flex-box d-flex align-items-center">
          <button class="emoji-picker-action-btn d-flex align-items-center justify-content-center">
            <i class="bi bi-emoji-smile"></i>
          </button>
          <input 
            v-model="newThreadData.bodyText"
            type="text" 
            placeholder="Type your introductory message to start thread..." 
            class="chat-footer-text-input flex-grow-1 custom-min-w-0"
            @keyup.enter="handleCreateThread"
          />
          <button class="send-message-action-btn d-flex align-items-center justify-content-center flex-shrink-0" @click="handleCreateThread">
            <i class="bi bi-send-fill"></i>
          </button>
        </div>
      </footer>
    </main>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

definePageMeta({
  layout: 'dashboard'
})

const searchQuery = ref('')
const activeFilter = ref('All')
const selectedThreadId = ref(1)
const newMessageText = ref('')
const isComposingNew = ref(false)

const chatContainer = ref(null)
const isMobile = ref(false)
const isMobileChatActive = ref(false)

const directoryOptions = ref([
  { id: 4, name: 'Sarah Jenkins', role: 'Compliance Broker', avatar: '/images/user1.png' },
  { id: 5, name: 'Professor Abraham', role: 'Legal Instructor', avatar: '/images/user2.png' },
  { id: 6, name: 'Support Desks', role: 'Platform Admin', avatar: '/images/user3.png' }
])

const coursesDirectory = ref([
  { title: 'REAL ESTATE LAW', code: 'COURSE 42039' },
  { title: 'MARKETING ETHICS', code: 'COURSE 88321' },
  { title: 'PRINCIPLES OF APPRAISAL', code: 'COURSE 55102' }
])

const newThreadData = ref({
  recipientId: '',
  courseIndex: '',
  subject: '',
  bodyText: ''
})

const messageThreads = ref([
  {
    id: 1,
    sender: 'Daniel Park',
    avatar: '/images/user1.png',
    onlineStatus: 'offline',
    time: '3:05 PM',
    lastMessageSnippet: "I'll double check that now.",
    courseContext: 'REAL ESTATE LAW',
    courseCode: 'COURSE 42039',
    subject: 'Question about Legal Update I (2026-2027) Course #42039 4 Hours CE Credit 1:5',
    messages: [
      {
        id: 101,
        senderRole: 'instructor',
        text: 'Hello! I had a quick question regarding the 4th module of the Legal Update I course. Should we prioritize the 2026 case studies over the 2025 ones for the final?',
        time: '2:00 PM'
      },
      {
        id: 102,
        senderRole: 'user',
        text: 'Hi Daniel! Yes, definitely focus more on the 2026 updates as they comprise about 60% of the CE requirements for this cycle.',
        time: '2:30 PM'
      }
    ]
  },
  {
    id: 2,
    sender: 'Marcus Chen',
    avatar: '/images/user2.png',
    onlineStatus: 'online',
    time: 'Yesterday',
    lastMessageSnippet: 'Attached the disclosure forms...',
    courseContext: 'CONTRACTS 101',
    courseCode: 'COURSE 11094',
    subject: 'Disclosure Form Requirements and Submissions',
    messages: []
  }
])

const activeThread = computed(() => {
  return messageThreads.value.find(t => t.id === selectedThreadId.value)
})

const filteredThreads = computed(() => {
  return messageThreads.value.filter(thread => {
    return thread.sender.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
           thread.courseContext.toLowerCase().includes(searchQuery.value.toLowerCase())
  })
})

const scrollToBottom = async () => {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTo({
      top: chatContainer.value.scrollHeight,
      behavior: 'smooth'
    })
  }
}

watch(selectedThreadId, () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
})

const selectThread = (id) => {
  isComposingNew.value = false
  selectedThreadId.value = id
  if (isMobile.value) {
    isMobileChatActive.value = true
  }
}

const initiateNewMessage = () => {
  isComposingNew.value = true
  newThreadData.value = { recipientId: '', courseIndex: '', subject: '', bodyText: '' }
  if (isMobile.value) {
    isMobileChatActive.value = true
  }
}

const handleCreateThread = () => {
  const data = newThreadData.value
  if (!data.recipientId || data.courseIndex === '' || !data.subject.trim() || !data.bodyText.trim()) {
    alert('Please complete all message fields to open this conversation thread channel.')
    return
  }

  const selectedUser = directoryOptions.value.find(u => u.id === data.recipientId)
  const selectedCourse = coursesDirectory.value[data.courseIndex]
  const brandNewId = Date.now()

  const generatedThread = {
    id: brandNewId,
    sender: selectedUser.name,
    avatar: selectedUser.avatar,
    onlineStatus: 'online',
    time: 'Just Now',
    lastMessageSnippet: data.bodyText,
    courseContext: selectedCourse.title,
    courseCode: selectedCourse.code,
    subject: data.subject,
    messages: [
      {
        id: Date.now() + 1,
        senderRole: 'user',
        text: data.bodyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]
  }

  messageThreads.value.unshift(generatedThread)
  isComposingNew.value = false
  selectedThreadId.value = brandNewId
  scrollToBottom()
}

const sendMessage = () => {
  if (!newMessageText.value.trim()) return
  
  const currentThread = messageThreads.value.find(t => t.id === selectedThreadId.value)
  if (currentThread) {
    currentThread.messages.push({
      id: Date.now(),
      senderRole: 'user',
      text: newMessageText.value,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })
    currentThread.lastMessageSnippet = newMessageText.value
    currentThread.time = 'Just Now'
    scrollToBottom()
  }
  newMessageText.value = ''
}

const checkScreenResolution = () => {
  isMobile.value = window.innerWidth <= 768
  if (!isMobile.value) {
    isMobileChatActive.value = false
  }
}

onMounted(() => {
  checkScreenResolution()
  window.addEventListener('resize', checkScreenResolution)
  if (activeThread.value) {
    nextTick(() => {
      if (chatContainer.value) chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    })
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', checkScreenResolution)
})
</script>

<style scoped>
/* ==========================================================================
   NEW EXCLUSIVE PREMIUM STYLING - COMPOSING LAYOUT ENHANCEMENTS
   ========================================================================== */
.select-field-custom-wrapper {
  position: relative;
}

.compose-select-dropdown {
  background-color: transparent;
  border: 1px solid transparent;
  border-radius: var(--border-radius-sm, 6px);
  color: var(--new-text-secondary, #94a3b8);
  font-size: var(--font-size-sm, 13px);
  padding: 6px 36px 6px 4px;
  outline: none;
  cursor: pointer;
  appearance: none; /* Disables native system arrows safely */
  -webkit-appearance: none;
  -moz-appearance: none;
  transition: all 0.15s ease-in-out;
}

.compose-select-dropdown:focus {
  color: var(--new-text-primary, #f1f5f9);
  border-color: rgba(74, 144, 217, 0.3);
  padding-left: 8px;
}

.select-arrow-overlay {
  right: 8px;
  color: var(--new-text-muted, #64748b);
  font-size: 12px;
  pointer-events: none;
}

.compose-subject-field {
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--border-radius-sm, 6px);
  outline: none;
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-sm, 13px);
  padding: 8px 12px;
  margin-top: 4px;
  transition: all 0.15s ease-in-out;
}

.compose-subject-field:focus {
  background-color: rgba(255, 255, 255, 0.02);
  border-color: var(--border-primary, #343434);
}

.empty-icon-hexagon {
  width: 56px;
  height: 56px;
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  border-radius: 14px;
  font-size: 22px;
}

.max-w-ch {
  max-width: 280px;
  line-height: 1.5;
}

/* ==========================================================================
   PREVIOUS SYSTEM ENGINE DESIGNS (UNTOUCHED PRESERVED SPECIFICATIONS)
   ========================================================================== */
.custom-min-w-0 {
  min-width: 0 !important;
}

.padding-sidebar-header {
  padding: 24px 20px 16px 20px;
}

.compose-message-btn {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
  border: none;
  color: #fff;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.compose-message-btn:hover {
  transform: scale(1.04);
  opacity: 0.95;
}

.compose-address-bar {
  padding: 12px 24px;
  background-color: var(--bg-secondary, #111111);
  border-bottom: 1px solid var(--border-primary, #343434);
  gap: 12px;
}

.address-label {
  color: var(--new-text-secondary, #94a3b8);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
  width: 60px;
}

.compose-select-dropdown option {
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-primary, #f1f5f9);
}

.compose-subject-input-box {
  padding: 12px 24px;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
  height: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--border-primary, #343434);
  border-radius: var(--border-radius-sm, 6px);
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: var(--border-secondary, #3f3e3e);
}

.messages-layout-container {
  background-color: var(--glass-bg, #0d0d0e);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-xl, 16px);
  height: calc(100vh - 140px);
  min-height: 580px;
}

.messages-sidebar-pane {
  width: 340px;
  border-right: 1px solid var(--border-primary, #343434);
  background-color: var(--bg-primary, #0a0a0a);
  z-index: 10;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-pane-title {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-xl, 20px);
  font-weight: 600;
}

.search-input-wrapper {
  margin: 0 20px 16px 20px;
}

.filter-prefix-icon {
  left: 14px;
  color: var(--new-text-muted, #64748b);
  font-size: var(--font-size-md, 16px);
}

.sidebar-search-field {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-sm, 6px);
  padding: 10px 12px 10px 42px;
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-sm, 13px);
  outline: none;
  transition: border-color var(--transition-fast, 0.15s ease);
}

.sidebar-search-field:focus {
  border-color: var(--border-secondary, #3f3e3e);
}

.message-pills-row {
  gap: 6px;
  padding: 0 20px 18px 20px;
  border-bottom: 1px solid var(--border-primary, #343434);
  overflow-x: auto;
}

.msg-pill-btn {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  color: var(--new-text-secondary, #94a3b8);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: var(--font-size-xs, 11px);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast, 0.15s ease);
}

.msg-pill-btn:hover {
  border-color: var(--border-secondary, #3f3e3e);
  color: var(--new-text-primary, #f1f5f9);
}

.msg-pill-btn.is-active {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
  color: white;
}

.thread-card-item {
  gap: 14px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-primary, #343434);
  cursor: pointer;
  transition: background-color var(--transition-fast, 0.15s ease);
}

.thread-card-item:hover {
  background-color: var(--bg-secondary, #111111);
}

.thread-card-item.is-selected {
  background: linear-gradient(90deg, rgba(74, 144, 217, 0.12), rgba(46, 204, 113, 0.12));
}

.thread-card-item.is-selected::before {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 4px;
  height: 100%;
  background: var(--primary-gradient);
}

.avatar-frame-box {
  width: 42px;
  height: 42px;
}

.user-avatar-img {
  object-fit: cover;
  background-color: var(--border-primary, #343434);
}

.status-indicator-dot {
  bottom: 1px;
  right: 1px;
  width: 10px;
  height: 10px;
  border: 2px solid var(--bg-primary, #0a0a0a);
}

.status-indicator-dot.online { background-color: var(--new-color-success, #2ecc71); }
.status-indicator-dot.offline { background-color: var(--new-text-muted, #64748b); }

.thread-header-line {
  margin-bottom: 4px;
}

.sender-name-text {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--new-font-size-base, 14px);
  font-weight: 500;
  margin: 0;
}

.timestamp-meta-text {
  color: var(--new-text-muted, #64748b);
  font-size: var(--font-size-xs, 11px);
}

.snippet-preview-text {
  color: var(--new-text-secondary, #94a3b8);
  font-size: var(--font-size-sm, 13px);
}

.context-tag-label {
  font-size: var(--font-size-xs, 11px);
  font-weight: 700;
  color: var(--new-color-primary, #4a90d9);
  letter-spacing: 0.5px;
}

.chat-viewport-pane {
  background-color: var(--bg-primary, #0a0a0a);
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.chat-window-header {
  gap: 14px;
  padding: 18px 24px;
  border-bottom: 1px solid var(--border-primary, #343434);
  background-color: var(--bg-secondary, #111111);
}

.mobile-back-action-btn {
  background: transparent;
  border: none;
  color: var(--new-text-primary, #f1f5f9);
  font-size: 20px;
  cursor: pointer;
  padding: 0 8px 0 0;
}

.header-avatar-sizing {
  width: 44px;
  height: 44px;
}

.header-details-column {
  gap: 2px;
}

.header-name-row {
  gap: 10px;
}

.active-chat-username {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-md, 16px);
  font-weight: 600;
  margin: 0;
}

.badge-status-pill {
  font-size: 9px;
  font-weight: 700;
  color: var(--new-text-secondary, #94a3b8);
  background-color: var(--border-primary, #343434);
  padding: 2px 6px;
  border-radius: var(--border-radius-sm, 6px);
  letter-spacing: 0.5px;
}

.header-subtext-meta {
  font-size: var(--font-size-sm, 13px);
}

.meta-course-title {
  color: var(--new-text-secondary, #94a3b8);
}

.meta-divider-bullet {
  color: var(--new-text-muted, #64748b);
}

.meta-course-code {
  color: var(--new-color-primary, #4a90d9);
}

.chat-subject-ribbon {
  background-color: var(--bg-secondary, #111111);
  border-bottom: 1px solid var(--border-primary, #343434);
  padding: 14px 24px;
}

.subject-title-label {
  font-size: var(--font-size-xs, 11px);
  font-weight: 700;
  color: var(--new-text-muted, #64748b);
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.subject-content-text {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-sm, 13px);
  font-weight: 500;
  margin: 0;
  line-height: 1.4;
}

.conversation-bubbles-container {
  padding: 24px;
  gap: 20px;
}

.date-marker-divider {
  margin: 10px 0;
}

.date-marker-pill {
  background-color: var(--new-text-primary, #f1f5f9);
  color: var(--text-inverse, #000000);
  font-size: var(--font-size-xs, 11px);
  font-weight: 700;
  padding: 6px 16px;
  border-radius: 20px;
  letter-spacing: 0.3px;
  box-shadow: var(--shadow-sm, 0 2px 6px rgba(0,0,0,0.06));
}

.message-bubble-row {
  gap: 12px;
  max-width: 85%;
}

.row-outgoing-align {
  flex-direction: row-reverse;
}

.bubble-avatar-wrapper {
  width: 32px;
  height: 32px;
  margin-top: 2px;
}

.bubble-sender-avatar {
  object-fit: cover;
}

.row-outgoing-align .bubble-content-block {
  align-items: flex-end;
}

.message-text-bubble {
  padding: 12px 16px;
  border-radius: var(--border-radius-lg, 12px);
  line-height: 1.45;
  font-size: var(--font-size-sm, 13px);
}

.bubble-incoming {
  background-color: var(--bg-secondary, #111111);
  color: var(--new-text-primary, #f1f5f9);
  border-bottom-left-radius: 2px;
  border: 1px solid var(--border-primary, #343434);
}

.bubble-outgoing {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
  color: var(--bg-page, #ffffff);
  border-bottom-right-radius: 2px;
}

.bubble-paragraph-text {
  word-break: break-word;
}

.bubble-timestamp-line {
  font-size: var(--font-size-xs, 11px);
  color: var(--new-text-muted, #64748b);
  margin-top: 4px;
}

.read-receipt-check {
  color: var(--new-color-success, #2ecc71);
}

.chat-input-footer-action-bar {
  padding: 16px 20px 20px 20px;
  background-color: var(--bg-primary, #0a0a0a);
}

.input-inner-flex-box {
  background-color: var(--bg-secondary, #111111);
  border: 1px solid var(--border-primary, #343434);
  border-radius: 24px;
  padding: 6px 8px 6px 14px;
  gap: 10px;
}

.emoji-picker-action-btn {
  background: transparent;
  border: none;
  color: var(--new-text-muted, #64748b);
  font-size: var(--font-size-lg, 18px);
  cursor: pointer;
  padding: 4px;
}

.chat-footer-text-input {
  background: transparent;
  border: none;
  outline: none;
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-sm, 13px);
  padding: 8px 0;
}

.chat-footer-text-input::placeholder {
  color: var(--new-text-muted, #64748b);
}

.send-message-action-btn {
  background: var(--primary-gradient, linear-gradient(90deg, #4a90d9, #2ecc71));
  border: none;
  color: var(--bg-page, #ffffff);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  cursor: pointer;
  transition: transform var(--transition-fast, 0.15s ease), opacity var(--transition-fast, 0.15s ease);
}

.send-message-action-btn i {
  font-size: var(--new-font-size-base, 14px);
  margin-left: -1px;
}

@media (max-width: 768px) {
  .messages-sidebar-pane {
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    transform: translateX(0);
  }

  .messages-sidebar-pane.mobile-hidden {
    transform: translateX(-100%);
    pointer-events: none;
  }

  .chat-viewport-pane {
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    transform: translateX(100%);
  }

  .chat-viewport-pane.mobile-visible {
    transform: translateX(0);
  }
}

@media (max-width: 375px) {
  .padding-sidebar-header {
    padding: 16px 16px 12px 16px;
  }

  .sidebar-pane-title {
    font-size: 18px;
  }

  .search-input-wrapper {
    margin: 0 14px 12px 14px;
  }

  .message-pills-row {
    padding: 0 14px 12px 14px;
  }

  .thread-card-item {
    padding: 12px 14px;
    gap: 10px;
  }

  .chat-window-header {
    padding: 12px 16px;
    gap: 10px;
  }

  .header-avatar-sizing {
    width: 36px;
    height: 36px;
  }

  .meta-divider-bullet,
  .meta-course-code {
    display: none;
  }

  .chat-subject-ribbon {
    padding: 10px 16px;
  }

  .conversation-bubbles-container {
    padding: 16px;
    gap: 14px;
  }

  .message-bubble-row {
    max-width: 90%;
  }

  .message-text-bubble {
    padding: 10px 14px;
    font-size: 12px;
  }

  .chat-input-footer-action-bar {
    padding: 12px 14px 14px 14px;
  }

  .input-inner-flex-box {
    padding: 4px 6px 4px 12px;
  }
}
</style>