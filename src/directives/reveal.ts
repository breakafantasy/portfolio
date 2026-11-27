import type { Directive } from 'vue'

/**
 * v-reveal 滚动入场指令
 * 用法：v-reveal 或 v-reveal="200"（延迟毫秒，用于 stagger 效果）
 * 元素进入视口后加 is-visible 类（样式见 style.css）
 */
export const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    const delay = binding.value
    if (delay) el.style.transitionDelay = `${delay}ms`
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver = observer
  },
  unmounted(el) {
    ;(el as HTMLElement & { _revealObserver?: IntersectionObserver })._revealObserver?.disconnect()
  },
}
