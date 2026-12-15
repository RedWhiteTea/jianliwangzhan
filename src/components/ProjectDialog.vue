<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowRight, Check, Close, TopRight } from '@element-plus/icons-vue'

import ProjectVisual from './ProjectVisual.vue'
import { profile } from '../data/profile'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  project: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['update:modelValue', 'navigate'])

const scrollEl = ref(null)

const current = computed(() => props.project || profile.projects[0])

const nextProject = computed(() => {
  const index = profile.projects.findIndex((item) => item.id === current.value.id)
  return profile.projects[(index + 1) % profile.projects.length]
})

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

function goNext() {
  emit('navigate', nextProject.value)
}

watch(
  () => props.project?.id,
  () => {
    nextTick(() => {
      if (scrollEl.value) scrollEl.value.scrollTop = 0
    })
  },
)

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    nextTick(() => {
      if (scrollEl.value) scrollEl.value.scrollTop = 0
    })
  },
)
</script>

<template>
  <ElDialog
    v-model="visible"
    class="project-dialog"
    width="min(980px, calc(100vw - 28px))"
    align-center
    append-to-body
    destroy-on-close
    :show-close="false"
    :title="current.name"
  >
    <template #header="{ close, titleId, titleClass }">
      <div class="project-dialog__head">
        <div class="project-dialog__head-copy">
          <p class="project-dialog__kicker">
            <span>{{ current.category }}</span>
            <i aria-hidden="true"></i>
            <span>Case study · {{ current.year }}</span>
          </p>
          <h2 :id="titleId" :class="['project-dialog__title', titleClass]">
            {{ current.name }}
          </h2>
        </div>
        <ElButton
          circle
          class="btn-round-icon project-dialog__close"
          aria-label="关闭项目详情"
          @click="close"
        >
          <Close />
        </ElButton>
      </div>
    </template>

    <div
      ref="scrollEl"
      class="project-dialog__scroll"
      role="region"
      :aria-label="`${current.name} 案例详情`"
      tabindex="0"
    >
      <div class="project-dialog__hero">
        <div class="project-dialog__cover">
          <ProjectVisual :variant="current.cover" />
        </div>

        <div class="project-dialog__brief">
          <p class="project-dialog__summary">{{ current.summary }}</p>

          <dl class="project-dialog__meta">
            <div>
              <dt>角色</dt>
              <dd>{{ current.role }}</dd>
            </div>
            <div>
              <dt>年份</dt>
              <dd>{{ current.year }}</dd>
            </div>
            <div>
              <dt>类别</dt>
              <dd>{{ current.category }}</dd>
            </div>
          </dl>

          <div class="project-dialog__tech">
            <ElTag v-for="tech in current.tech" :key="tech" class="tech-tag">
              {{ tech }}
            </ElTag>
          </div>

          <div v-if="current.links?.length" class="project-dialog__links">
            <ElButton
              v-for="link in current.links"
              :key="link.href"
              tag="a"
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              class="btn-outline btn-small project-dialog__link"
            >
              {{ link.label }}
              <TopRight v-if="link.external" />
            </ElButton>
          </div>
        </div>
      </div>

      <div class="project-dialog__story">
        <div class="project-dialog__details">
          <section class="project-dialog__block">
            <span class="project-dialog__block-label">01 / Context</span>
            <h3>问题与挑战</h3>
            <p>{{ current.challenge }}</p>
          </section>

          <section class="project-dialog__block">
            <span class="project-dialog__block-label">02 / Process</span>
            <h3>我做了什么</h3>
            <p>{{ current.solution }}</p>
          </section>
        </div>

        <section class="project-dialog__results">
          <span class="project-dialog__block-label">03 / Outcome</span>
          <h3>带来了什么</h3>
          <ul class="project-dialog__results-list">
            <li v-for="result in current.results" :key="result">
              <span class="project-dialog__check"><Check /></span>
              <span>{{ result }}</span>
            </li>
          </ul>
        </section>
      </div>

      <div class="project-dialog__footer">
        <div>
          <span class="project-dialog__next-label">Next case</span>
          <ElButton class="btn-text project-dialog__next" @click="goNext">
            {{ nextProject.name }}
            <ArrowRight />
          </ElButton>
        </div>

        <span class="project-dialog__count">
          {{ String(profile.projects.findIndex((item) => item.id === current.id) + 1).padStart(2, '0') }}
          / {{ String(profile.projects.length).padStart(2, '0') }}
        </span>
      </div>
    </div>
  </ElDialog>
</template>

<style scoped>
.project-dialog__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 22px clamp(18px, 3vw, 30px) 18px;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
}

.project-dialog__head-copy {
  min-width: 0;
}

.project-dialog__kicker {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  color: var(--ink-soft);
  font-family: var(--font-display);
  font-size: 1rem;
  font-style: italic;
  line-height: 1.3;
}

.project-dialog__kicker i {
  width: 4px;
  height: 4px;
  background: var(--accent);
  border-radius: 50%;
}

.project-dialog__title {
  margin-top: 7px;
  color: var(--ink);
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.04em;
}

.project-dialog__close {
  flex-shrink: 0;
}

.project-dialog__scroll {
  max-height: min(78vh, 860px);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.project-dialog__scroll:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: -3px;
}

.project-dialog__hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(20px, 3vw, 32px);
  align-items: center;
  padding: 24px clamp(18px, 3vw, 30px) 8px;
}

.project-dialog__cover {
  overflow: hidden;
  border-radius: 20px;
  box-shadow: var(--shadow-md);
}

.project-dialog__cover :deep(.visual) {
  border-radius: 20px;
}

.project-dialog__brief {
  min-width: 0;
}

.project-dialog__summary {
  color: var(--ink);
  font-size: 1.02rem;
  font-weight: 500;
  line-height: 1.8;
  letter-spacing: -0.01em;
}

.project-dialog__meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.project-dialog__meta div {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.project-dialog__meta dt {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
}

.project-dialog__meta dd {
  color: var(--ink);
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.45;
}

.project-dialog__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 18px;
}

.project-dialog__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.project-dialog__link.el-button {
  height: 38px;
  padding-inline: 15px;
  font-size: 0.78rem;
}

.project-dialog__story {
  padding: 20px clamp(18px, 3vw, 30px) 6px;
  margin-top: 22px;
  border-top: 1px solid var(--line);
}

.project-dialog__details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 4vw, 42px);
}

.project-dialog__block-label {
  display: block;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.13em;
  line-height: 1.5;
  text-transform: uppercase;
}

.project-dialog__block h3,
.project-dialog__results h3 {
  margin-top: 7px;
  color: var(--ink);
  font-size: 1.04rem;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.project-dialog__block p {
  margin-top: 10px;
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.92;
}

.project-dialog__results {
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.project-dialog__results-list {
  display: grid;
  gap: 10px;
  margin-top: 13px;
}

.project-dialog__results-list li {
  display: flex;
  gap: 10px;
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.75;
}

.project-dialog__check {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-top: 3px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 50%;
}

.project-dialog__check svg {
  width: 10px;
  height: 10px;
}

.project-dialog__footer {
  position: sticky;
  bottom: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-top: 22px;
  padding: 15px clamp(18px, 3vw, 30px) 17px;
  background: var(--surface);
  border-top: 1px solid var(--line);
  box-shadow: 0 -16px 30px -26px rgba(0, 0, 0, 0.35);
}

.project-dialog__next-label {
  display: block;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.13em;
  line-height: 1.4;
  text-transform: uppercase;
}

.project-dialog__next.el-button {
  margin-top: 5px;
  color: var(--ink);
  font-size: 0.88rem;
  text-align: left;
  white-space: normal;
}

.project-dialog__next.el-button:hover {
  color: var(--accent);
  transform: translateX(3px);
}

.project-dialog__count {
  flex-shrink: 0;
  color: var(--muted);
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-style: italic;
  letter-spacing: 0.02em;
}

@media (max-width: 760px) {
  .project-dialog__hero {
    grid-template-columns: 1fr;
    gap: 20px;
    align-items: start;
    padding-top: 18px;
  }

  .project-dialog__brief {
    padding-inline: 2px;
  }

  .project-dialog__summary {
    font-size: 0.96rem;
  }

  .project-dialog__details {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .project-dialog__scroll {
    max-height: 76vh;
  }
}

@media (max-width: 480px) {
  .project-dialog__head {
    padding: 16px 16px 14px;
    gap: 12px;
  }

  .project-dialog__kicker {
    font-size: 0.88rem;
  }

  .project-dialog__title {
    font-size: 1.35rem;
    margin-top: 5px;
  }

  .project-dialog__hero {
    padding: 14px 16px 4px;
  }

  .project-dialog__story {
    padding-inline: 16px;
    margin-top: 16px;
  }

  .project-dialog__footer {
    padding: 14px 16px 16px;
    margin-top: 16px;
  }

  .project-dialog__meta {
    gap: 8px;
  }

  .project-dialog__block p,
  .project-dialog__results-list li {
    font-size: 0.86rem;
  }

  .project-dialog__cover {
    border-radius: 16px;
  }

  .project-dialog__cover :deep(.visual) {
    border-radius: 16px;
  }
}
</style>
