import { prefersReducedMotion } from '../utils/scroll'

let observer = null

function getObserver() {
  if (observer || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return observer
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  )

  return observer
}

/**
 * v-reveal 或 v-reveal="120"：元素进入视口时淡入上移。
 * 延迟单位为毫秒；尊重用户的减少动效偏好。
 */
export default {
  mounted(el, binding) {
    const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay
    el.classList.add('reveal')
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const activeObserver = getObserver()
    if (!activeObserver || prefersReducedMotion()) {
      el.classList.add('is-revealed')
      return
    }

    activeObserver.observe(el)
  },

  unmounted(el) {
    observer?.unobserve(el)
  },
}
