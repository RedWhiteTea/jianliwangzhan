<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, Close, Menu, Moon, Sunny, TopRight } from '@element-plus/icons-vue'

import BrandMark from './BrandMark.vue'
import { navItems, profile } from '../data/profile'
import { useTheme } from '../composables/useTheme'
import { scrollToSection, scrollToTop } from '../utils/scroll'

const { isDark, toggleTheme } = useTheme()

const activeSection = ref('')
const isScrolled = ref(false)
const progress = ref(0)
const drawerOpen = ref(false)
const pendingSection = ref(null)

let scrollTicking = false

const themeLabel = computed(() => (isDark.value ? '切换为浅色模式' : '切换为深色模式'))

function updateHeaderState() {
  const y = window.scrollY || window.pageYOffset
  isScrolled.value = y > 24

  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  progress.value = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0

  const probe = y + window.innerHeight * 0.34
  let current = ''
  for (const item of navItems) {
    const el = document.getElementById(item.id)
    if (el && el.offsetTop <= probe) current = item.id
  }
  activeSection.value = current
}

function handleScroll() {
  if (scrollTicking) return
  scrollTicking = true
  window.requestAnimationFrame(() => {
    updateHeaderState()
    scrollTicking = false
  })
}

function handleMenuSelect(index) {
  scrollToSection(index)
}

function goHome() {
  scrollToTop()
}

function goToContact() {
  scrollToSection('contact')
}

function navigateFromDrawer(id) {
  pendingSection.value = id
  drawerOpen.value = false
}

function handleDrawerClosed() {
  if (!pendingSection.value) return
  const target = pendingSection.value
  pendingSection.value = null
  window.setTimeout(() => {
    if (target === 'top') scrollToTop()
    else scrollToSection(target)
  }, 80)
}

onMounted(() => {
  updateHeaderState()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="site-header__inner container">
      <a
        class="brand"
        href="#top"
        :aria-label="`${profile.name} · 返回顶部`"
        @click.prevent="goHome"
      >
        <span class="brand__mark"><BrandMark /></span>
        <span class="brand__text">
          <strong>{{ profile.name }}</strong>
          <small>{{ profile.nameEn }}</small>
        </span>
      </a>

      <nav class="site-nav" aria-label="主导航">
        <ElMenu
          mode="horizontal"
          :ellipsis="false"
          :default-active="activeSection"
          class="site-nav__menu"
          @select="handleMenuSelect"
        >
          <ElMenuItem v-for="item in navItems" :key="item.id" :index="item.id">
            {{ item.label }}
          </ElMenuItem>
        </ElMenu>
      </nav>

      <div class="site-header__actions">
        <ElTooltip :content="themeLabel" placement="bottom" :show-after="300">
          <ElButton
            circle
            class="btn-round-icon theme-toggle"
            :aria-label="themeLabel"
            :aria-pressed="isDark"
            @click="toggleTheme"
          >
            <component :is="isDark ? Moon : Sunny" />
          </ElButton>
        </ElTooltip>

        <ElButton class="btn-outline btn-small header-cta" @click="goToContact">
          聊聊机会
          <TopRight />
        </ElButton>

        <ElButton
          circle
          class="btn-round-icon menu-toggle"
          aria-label="打开导航菜单"
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          :aria-expanded="drawerOpen"
          @click="drawerOpen = true"
        >
          <Menu />
        </ElButton>
      </div>
    </div>

    <div class="site-header__progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
  </header>

  <ElDrawer
    v-model="drawerOpen"
    title="导航菜单"
    direction="rtl"
    size="min(86vw, 360px)"
    :with-header="false"
    append-to-body
    @closed="handleDrawerClosed"
  >
    <div id="mobile-navigation" class="mobile-nav">
      <div class="mobile-nav__head">
        <a class="brand" href="#top" aria-label="返回顶部" @click.prevent="navigateFromDrawer('top')">
          <span class="brand__mark"><BrandMark /></span>
          <span class="brand__text">
            <strong>{{ profile.name }}</strong>
            <small>{{ profile.nameEn }}</small>
          </span>
        </a>
        <ElButton
          circle
          class="btn-round-icon"
          aria-label="关闭导航菜单"
          @click="drawerOpen = false"
        >
          <Close />
        </ElButton>
      </div>

      <p class="mobile-nav__label">Navigation / 导航</p>

      <nav aria-label="移动端导航">
        <ul class="mobile-nav__list">
          <li v-for="(item, index) in navItems" :key="item.id">
            <button
              type="button"
              class="mobile-nav__item"
              :class="{ 'is-active': activeSection === item.id }"
              :aria-current="activeSection === item.id ? 'location' : undefined"
              @click="navigateFromDrawer(item.id)"
            >
              <span class="mobile-nav__num">0{{ index + 1 }}</span>
              <span class="mobile-nav__text">{{ item.label }}</span>
              <span class="mobile-nav__en">{{ item.en }}</span>
              <ArrowRight class="mobile-nav__arrow" />
            </button>
          </li>
        </ul>
      </nav>

      <div class="mobile-nav__foot">
        <p>{{ profile.availability }} · {{ profile.gradLine }}</p>
        <a class="mobile-nav__mail" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        <ElButton class="btn-main" @click="navigateFromDrawer('contact')">
          聊聊机会
          <TopRight />
        </ElButton>
      </div>
    </div>
  </ElDrawer>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 100;
  height: var(--header-height);
  background: transparent;
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease,
    backdrop-filter 0.35s ease;
}

.site-header.is-scrolled {
  background: var(--header-bg-scrolled);
  border-bottom-color: var(--header-border);
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
}

.site-header__inner {
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.6vw, 32px);
  height: 100%;
}

.brand {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 11px;
  border-radius: 10px;
}

.brand__mark {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  color: var(--accent-solid);
  transition: transform 0.5s var(--ease-spring);
}

.brand:hover .brand__mark {
  transform: rotate(90deg);
}

.brand__text {
  display: flex;
  flex-direction: column;
  gap: 5px;
  line-height: 1;
}

.brand__text strong {
  color: var(--ink);
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.brand__text small {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.site-nav {
  margin-left: auto;
}

.site-header__actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
}

.menu-toggle {
  display: none;
}

.site-header__progress {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.is-scrolled .site-header__progress {
  opacity: 1;
}

.site-header__progress span {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--accent);
  transform-origin: 0 50%;
  transition: transform 0.1s linear;
}

/* ---------- Mobile drawer content ---------- */

.mobile-nav {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  height: 100%;
  padding: 22px 24px 28px;
  overflow-y: auto;
  color: var(--ink);
  background: var(--surface);
}

.mobile-nav__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.mobile-nav__label {
  margin-top: clamp(32px, 8vh, 64px);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.63rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.mobile-nav__list {
  margin-top: 12px;
  border-top: 1px solid var(--line);
}

.mobile-nav__item {
  display: flex;
  align-items: baseline;
  gap: 10px;
  width: 100%;
  padding: 17px 2px;
  color: var(--ink);
  text-align: left;
  border-bottom: 1px solid var(--line);
  transition:
    color 0.2s ease,
    padding-left 0.25s var(--ease-out);
}

.mobile-nav__item:hover,
.mobile-nav__item.is-active {
  padding-left: 7px;
  color: var(--accent);
}

.mobile-nav__item.is-active .mobile-nav__num,
.mobile-nav__item.is-active .mobile-nav__arrow {
  color: var(--accent);
}

.mobile-nav__num {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.06em;
}

.mobile-nav__text {
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.mobile-nav__en {
  margin-left: auto;
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 0.96rem;
  font-style: italic;
}

.mobile-nav__arrow {
  align-self: center;
  width: 0.85rem;
  height: 0.85rem;
  color: var(--muted);
}

.mobile-nav__foot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: auto;
  padding-top: clamp(28px, 6vh, 52px);
}

.mobile-nav__foot p {
  color: var(--muted);
  font-size: 0.76rem;
}

.mobile-nav__mail {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.24rem;
  font-style: italic;
  line-height: 1.3;
  border-bottom: 1px solid var(--line-strong);
  transition: color 0.2s ease;
}

.mobile-nav__mail:hover {
  color: var(--accent);
}

.mobile-nav__foot .el-button {
  margin-top: 12px;
}

@media (max-width: 1000px) {
  .site-nav {
    display: none;
  }

  .site-header__actions {
    margin-left: auto;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media (max-width: 560px) {
  .header-cta {
    display: none;
  }

  .site-header__actions {
    gap: 6px;
  }

  .brand {
    gap: 9px;
  }

  .brand__mark {
    width: 30px;
    height: 30px;
  }
}
</style>
