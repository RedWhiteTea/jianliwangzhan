<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, HomeFilled } from '@element-plus/icons-vue'

import BrandMark from '../components/BrandMark.vue'
import { profile } from '../data/profile'

const router = useRouter()
const homeHref = computed(() => router.resolve({ name: 'home' }).href)

function goHome() {
  router.push({ name: 'home' })
}

function goProjects() {
  router.push({ name: 'home', hash: '#projects' })
}
</script>

<template>
  <main class="notfound">
    <div class="notfound__orb" aria-hidden="true"></div>
    <div class="notfound__inner">
      <div class="notfound__top">
        <RouterLink :to="{ name: 'home' }" class="notfound__brand" aria-label="返回首页">
          <span class="notfound__brand-mark"><BrandMark /></span>
          <span class="notfound__brand-text">
            <strong>{{ profile.name }}</strong>
            <small>{{ profile.nameEn }}</small>
          </span>
        </RouterLink>
        <a :href="homeHref" class="notfound__top-link">Back home <ArrowRight /></a>
      </div>

      <ElResult
        title="这条链接走丢了"
        sub-title="它可能被移动、删除，或者从未存在过。不如回到首页，看看我最近在做些什么。"
      >
        <template #icon>
          <div class="notfound__icon">
            <span class="notfound__code">404</span>
          </div>
        </template>

        <template #extra>
          <ElButton class="btn-main" @click="goHome">
            <HomeFilled />
            回到首页
          </ElButton>
          <ElButton class="btn-outline" @click="goProjects">
            看看项目
            <ArrowRight />
          </ElButton>
        </template>
      </ElResult>

      <p class="notfound__foot">Lost in the details — let's get you back.</p>
    </div>
  </main>
</template>

<style scoped>
.notfound {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 32px 20px;
  overflow: hidden;
  isolation: isolate;
}

.notfound__orb {
  position: absolute;
  top: -26%;
  right: -12%;
  z-index: -1;
  width: min(62vw, 780px);
  aspect-ratio: 1;
  pointer-events: none;
  background: radial-gradient(circle, var(--accent-glow), transparent 65%);
}

.notfound__orb::after {
  position: absolute;
  inset: 12%;
  content: '';
  border: 1px solid var(--line);
  border-radius: 50%;
}

.notfound__inner {
  width: min(700px, 100%);
}

.notfound__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: clamp(24px, 6vh, 60px);
}

.notfound__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
}

.notfound__brand-mark {
  width: 32px;
  height: 32px;
  color: var(--accent-solid);
}

.notfound__brand-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 1;
}

.notfound__brand-text strong {
  color: var(--ink);
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.notfound__brand-text small {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.notfound__top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--ink-soft);
  font-size: 0.78rem;
  font-weight: 600;
  transition: color 0.2s ease;
}

.notfound__top-link:hover {
  color: var(--accent);
}

.notfound__top-link svg {
  width: 0.8rem;
  height: 0.8rem;
}

.notfound__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(142px, 24vw, 178px);
  aspect-ratio: 1;
  overflow: hidden;
  color: #f7f2e8;
  background:
    radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.28), transparent 42%),
    linear-gradient(148deg, var(--accent-solid), #1a2eb5);
  border-radius: 50%;
  box-shadow: 0 30px 60px -32px var(--accent-glow);
}

.notfound__icon::before {
  position: absolute;
  inset: 10px;
  content: '';
  border: 1px dashed rgba(247, 242, 232, 0.28);
  border-radius: 50%;
}

.notfound__code {
  position: relative;
  z-index: 1;
  color: #fffaf0;
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 7vw, 4.8rem);
  font-style: italic;
  line-height: 1;
  letter-spacing: -0.03em;
}

.notfound__foot {
  margin-top: 22px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.13em;
  line-height: 1.7;
  text-align: center;
  text-transform: uppercase;
}

.notfound :deep(.el-result) {
  padding: 0;
}

.notfound :deep(.el-result__title) {
  margin-top: 22px;
}

.notfound :deep(.el-result__title p) {
  font-size: clamp(1.45rem, 3vw, 2rem);
}

.notfound :deep(.el-result__subtitle) {
  max-width: 34em;
  margin: 10px auto 0;
}

.notfound :deep(.el-result__extra) {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

@media (max-width: 520px) {
  .notfound {
    align-items: flex-start;
    padding-top: 20px;
    min-height: 100vh;
  }

  .notfound__top {
    margin-bottom: 26px;
  }

  .notfound__foot {
    margin-top: 16px;
  }
}
</style>
