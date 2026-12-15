import { ref, watch } from 'vue'

const STORAGE_KEY = 'yjc-theme'
const root = document.documentElement
const isDark = ref(root.classList.contains('dark'))

function applyTheme(value) {
  root.classList.toggle('dark', value)
  root.style.colorScheme = value ? 'dark' : 'light'

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', value ? '#12110D' : '#F3EFE6')
  }
}

applyTheme(isDark.value)

watch(isDark, (value) => {
  applyTheme(value)
  try {
    localStorage.setItem(STORAGE_KEY, value ? 'dark' : 'light')
  } catch {
    // 隐私模式或存储被禁用时，仅本次会话生效即可
  }
})

export function useTheme() {
  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return { isDark, toggleTheme }
}
