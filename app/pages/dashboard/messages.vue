<template>
  <div class="messages-layout-container">
    
    <aside class="messages-sidebar-pane">
      <h2 class="sidebar-pane-title">Messages</h2>
      
      <div class="search-input-wrapper">
        <i class="bi bi-filter filter-prefix-icon"></i>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Filter messages" 
          class="sidebar-search-field"
        />
      </div>

      <div class="message-pills-row">
        <button 
          v-for="filter in ['All', 'New', 'Opened', 'Answered']" 
          :key="filter"
          class="msg-pill-btn"
          :class="{ 'is-active': activeFilter === filter }"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>

      <div class="threads-scroll-stack custom-scrollbar">
        <div 
          v-for="thread in filteredThreads" 
          :key="thread.id"
          class="thread-card-item"
          :class="{ 'is-selected': selectedThreadId === thread.id }"
          @click="selectedThreadId = thread.id"
        >
          <div class="avatar-frame-box">
            <img :src="thread.avatar" :alt="thread.sender" class="user-avatar-img" />
            <span class="status-indicator-dot" :class="thread.onlineStatus"></span>
          </div>

          <div class="thread-meta-body">
            <div class="thread-header-line">
              <h4 class="sender-name-text">{{ thread.sender }}</h4>
              <span class="timestamp-meta-text">{{ thread.time }}</span>
            </div>
            <p class="snippet-preview-text">{{ thread.lastMessageSnippet }}</p>
            <span class="context-tag-label">{{ thread.courseContext }}</span>
          </div>
        </div>
      </div>
    </aside>

    <main v-if="activeThread" class="chat-viewport-pane">
      
      <header class="chat-window-header">
        <div class="avatar-frame-box header-avatar-sizing">
          <img :src="activeThread.avatar" :alt="activeThread.sender" class="user-avatar-img" />
          <span class="status-indicator-dot" :class="activeThread.onlineStatus"></span>
        </div>
        <div class="header-details-column">
          <div class="header-name-row">
            <h3 class="active-chat-username">{{ activeThread.sender }}</h3>
            <span class="badge-status-pill">{{ activeThread.onlineStatus.toUpperCase() }}</span>
          </div>
          <div class="header-subtext-meta">
            <span class="meta-course-title">{{ activeThread.courseContext }}</span>
            <span class="meta-divider-bullet">•</span>
            <span class="meta-course-code">{{ activeThread.courseCode }}</span>
          </div>
        </div>
      </header>

      <section class="chat-subject-ribbon">
        <span class="subject-title-label">SUBJECT</span>
        <h4 class="subject-content-text">{{ activeThread.subject }}</h4>
      </section>

      <div class="conversation-bubbles-container custom-scrollbar">
        <div class="date-marker-divider">
          <span class="date-marker-pill">OCTOBER 27, 2023</span>
        </div>

        <div 
          v-for="message in activeThread.messages" 
          :key="message.id"
          class="message-bubble-row"
          :class="message.senderRole === 'user' ? 'row-outgoing-align' : 'row-incoming-align'"
        >
          <div v-if="message.senderRole !== 'user'" class="bubble-avatar-wrapper">
            <img :src="activeThread.avatar" alt="avatar" class="bubble-sender-avatar" />
          </div>

          <div class="bubble-content-block">
            <div 
              class="message-text-bubble"
              :class="message.senderRole === 'user' ? 'bubble-outgoing' : 'bubble-incoming'"
            >
              <p class="bubble-paragraph-text">{{ message.text }}</p>
            </div>
            <div class="bubble-timestamp-line">
              <span class="bubble-time-text">{{ message.time }}</span>
              <span v-if="message.senderRole === 'user'" class="read-receipt-check"> • Read</span>
            </div>
          </div>
        </div>
      </div>

      <footer class="chat-input-footer-action-bar">
        <div class="input-inner-flex-box">
          <button class="emoji-picker-action-btn">
            <i class="bi bi-emoji-smile"></i>
          </button>
          <input 
            v-model="newMessageText"
            type="text" 
            placeholder="Write a message..." 
            class="chat-footer-text-input"
            @keyup.enter="sendMessage"
          />
          <button class="send-message-action-btn" @click="sendMessage">
            <i class="bi bi-send-fill"></i>
          </button>
        </div>
      </footer>

    </main>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

definePageMeta({
  layout: 'dashboard'
})

const searchQuery = ref('')
const activeFilter = ref('All')
const selectedThreadId = ref(1)
const newMessageText = ref('')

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
  },
  {
    id: 3,
    sender: 'Jenna Whitfield',
    avatar: '/images/user3.png',
    onlineStatus: 'offline',
    time: 'Mon',
    lastMessageSnippet: 'The link for the webinar is...',
    courseContext: 'MARKETING ETHICS',
    courseCode: 'COURSE 88321',
    subject: 'Webinar links schedule update details',
    messages: []
  }
])

const activeThread = computed(() => {
  return messageThreads.value.find(t => t.id === selectedThreadId.value)
})

const filteredThreads = computed(() => {
  return messageThreads.value.filter(thread => {
    const matchesSearch = thread.sender.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          thread.courseContext.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesSearch
  })
})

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
  }
  newMessageText.value = ''
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300;1,9..40,400&display=swap');

/* ==========================================================================
   CUSTOM INBOX SCROLLER
   ========================================================================== */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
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

/* Framework Container Setup */
.messages-layout-container {
  display: flex;
  background-color: var(--glass-bg, #0d0d0e);
  border: 1px solid var(--border-primary, #343434);
  border-radius: var(--border-radius-xl, 16px);
  height: calc(100vh - 140px);
  min-height: 620px;
  overflow: hidden;
  font-family: var(--font-family, 'DM Sans', 'Inter', sans-serif);
}

/* ==========================================================================
   LEFT PANE: MESSAGES SIDEBAR STYLES
   ========================================================================== */
.messages-sidebar-pane {
  width: 340px;
  border-right: 1px solid var(--border-primary, #343434);
  background-color: var(--bg-primary, #0a0a0a);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.sidebar-pane-title {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-xl, 20px);
  font-weight: 600;
  padding: 24px 20px 16px 20px;
  margin: 0;
}

.search-input-wrapper {
  position: relative;
  margin: 0 20px 16px 20px;
}

.filter-prefix-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--new-text-muted, #64748b);
  font-size: var(--font-size-md, 16px);
}

.sidebar-search-field {
  width: 100%;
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
  display: flex;
  gap: 6px;
  padding: 0 20px 18px 20px;
  border-bottom: 1px solid var(--border-primary, #343434);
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
  background: var(--new-color-primary-light, #0a2116);
  color: var(--new-color-primary, #4a90d9);
  border-color: var(--new-color-primary, #4a90d9);
}

/* Thread Stack List Scroll Area */
.threads-scroll-stack {
  flex: 1;
  overflow-y: auto;
}

.thread-card-item {
  display: flex;
  gap: 14px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-primary, #343434);
  cursor: pointer;
  transition: background-color var(--transition-fast, 0.15s ease);
  position: relative;
}

.thread-card-item:hover {
  background-color: var(--bg-secondary, #111111);
}

.thread-card-item.is-selected {
  background: linear-gradient(90deg, var(--new-color-primary-light, #0a2116) 0%, rgba(0,0,0,0) 100%);
}

.thread-card-item.is-selected::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 4px;
  height: 100%;
  background-color: var(--new-color-primary, #4a90d9);
}

/* Shared Avatar Architecture components */
.avatar-frame-box {
  position: relative;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
}

.user-avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  background-color: var(--border-primary, #343434);
}

.status-indicator-dot {
  position: absolute;
  bottom: 1px;
  right: 1px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--bg-primary, #0a0a0a);
}

.status-indicator-dot.online { background-color: var(--new-color-success, #2ecc71); }
.status-indicator-dot.offline { background-color: var(--new-text-muted, #64748b); }

.thread-meta-body {
  flex: 1;
  min-width: 0;
}

.thread-header-line {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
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
  margin: 0 0 6px 0;
  white-space: nowrap;
  overflow: hidden;
  text-transform: none;
  text-overflow: ellipsis;
}

.context-tag-label {
  display: inline-block;
  font-size: var(--font-size-xs, 11px);
  font-weight: 700;
  color: var(--new-color-primary, #4a90d9);
  letter-spacing: 0.5px;
}

/* ==========================================================================
   RIGHT PANE: CHAT DISPLAY MODULE
   ========================================================================== */
.chat-viewport-pane {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-primary, #0a0a0a);
}

.chat-window-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 24px;
  border-bottom: 1px solid var(--border-primary, #343434);
  background-color: var(--bg-secondary, #111111);
}

.header-avatar-sizing {
  width: 44px;
  height: 44px;
}

.header-details-column {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.header-name-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.active-chat-username {
  color: var(--new-text-primary, #f1f5f9);
  font-size: var(--font-size-md, 16px);
  font-weight: 600;
  margin: 0;
}

.badge-status-pill {
  font-size: var(--font-size-xs, 11px);
  font-weight: 700;
  color: var(--new-text-secondary, #94a3b8);
  background-color: var(--border-primary, #343434);
  padding: 2px 6px;
  border-radius: var(--border-radius-sm, 6px);
  letter-spacing: 0.5px;
}

.header-subtext-meta {
  display: flex;
  align-items: center;
  gap: 6px;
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
  font-weight: 500;
}

/* Content Ribbon Row Setup */
.chat-subject-ribbon {
  background-color: var(--bg-secondary, #111111);
  border-bottom: 1px solid var(--border-primary, #343434);
  padding: 14px 24px;
}

.subject-title-label {
  display: block;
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

/* Chat Canvas Center Section */
.conversation-bubbles-container {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.date-marker-divider {
  display: flex;
  justify-content: center;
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
  display: flex;
  gap: 12px;
  max-width: 75%;
}

.row-incoming-align {
  align-self: flex-start;
}

.row-outgoing-align {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.bubble-avatar-wrapper {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  margin-top: 2px;
}

.bubble-sender-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.bubble-content-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.row-outgoing-align .bubble-content-block {
  align-items: flex-end;
}

.message-text-bubble {
  padding: 14px 18px;
  border-radius: var(--border-radius-lg, 12px);
  line-height: 1.5;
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
  margin: 0;
  word-break: break-word;
}

.bubble-timestamp-line {
  font-size: var(--font-size-xs, 11px);
  color: var(--new-text-muted, #64748b);
}

.read-receipt-check {
  color: var(--new-color-success, #2ecc71);
}

/* ==========================================================================
   INPUT TEXTAREA FOOTER ACTIONS PANEL
   ========================================================================== */
.chat-input-footer-action-bar {
  padding: 16px 24px 24px 24px;
  background-color: var(--bg-primary, #0a0a0a);
}

.input-inner-flex-box {
  display: flex;
  align-items: center;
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
  display: flex;
  align-items: center;
  padding: 4px;
  transition: color var(--transition-fast, 0.15s ease);
}

.emoji-picker-action-btn:hover {
  color: var(--new-text-secondary, #94a3b8);
}

.chat-footer-text-input {
  flex: 1;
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
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform var(--transition-fast, 0.15s ease), opacity var(--transition-fast, 0.15s ease);
}

.send-message-action-btn i {
  font-size: var(--new-font-size-base, 14px);
  margin-left: -1px;
}

.send-message-action-btn:hover {
  opacity: 0.95;
  transform: scale(1.02);
}
</style>