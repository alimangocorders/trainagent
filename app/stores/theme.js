// stores/theme.js
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    theme: 'dark',
  }),

  actions: {
    initTheme() {
      if (!process.client) return

      const saved = localStorage.getItem('ta-theme')

      if (saved === 'dark' || saved === 'light') {
        this.theme = saved
      }

      this.applyTheme()
    },

    toggle() {
      this.theme = this.theme === 'light'
        ? 'dark'
        : 'light'

      this.persist()
      this.applyTheme()
    },

    setTheme(theme) {
      if (!['dark', 'light'].includes(theme)) return

      this.theme = theme

      this.persist()
      this.applyTheme()
    },

    applyTheme() {
      if (!process.client) return

      const root = document.documentElement

      // remove old classes
      root.classList.remove('dark')
      root.classList.remove('light')

      // add active theme class
      root.classList.add(this.theme)
    },

    persist() {
      if (!process.client) return

      localStorage.setItem('ta-theme', this.theme)
    },
  },
})