<script setup>
import { ref } from 'vue'
import { Brush, Connection, Cpu, DataAnalysis, Monitor, SetUp } from '@element-plus/icons-vue'

import SectionHeading from '../SectionHeading.vue'
import { profile, sections } from '../../data/profile'

const iconMap = {
  Cpu,
  Monitor,
  Connection,
  SetUp,
  Brush,
  DataAnalysis,
}

const activeTab = ref(profile.skillGroups[0]?.id || '')
</script>

<template>
  <section id="skills" class="skills section section--soft">
    <div class="container">
      <SectionHeading
        v-reveal
        :index="sections.skills.index"
        :eyebrow="sections.skills.eyebrow"
        :title="sections.skills.title"
        :lead="sections.skills.lead"
      />

      <div class="skills__layout">
        <aside class="skills__aside" v-reveal="40">
          <p class="skills__quote">
            <span class="skills__quote-mark" aria-hidden="true">“</span>{{ profile.skillsNote }}
          </p>

          <div class="skills__toolbelt">
            <span class="skills__toolbelt-label">日常工具 · Toolbelt</span>
            <div class="skills__tags">
              <ElTag v-for="tool in profile.toolbelt" :key="tool" class="tool-tag">
                {{ tool }}
              </ElTag>
            </div>
          </div>
        </aside>

        <div class="skills__main" v-reveal="100">
          <ElTabs v-model="activeTab" class="skills-tabs">
            <ElTabPane
              v-for="(group, index) in profile.skillGroups"
              :key="group.id"
              :name="group.id"
            >
              <template #label>
                <span class="skill-tab">
                  <span class="skill-tab__num">0{{ index + 1 }}</span>
                  <span class="skill-tab__full">{{ group.name }}</span>
                  <span class="skill-tab__short">{{ group.short }}</span>
                </span>
              </template>

              <div class="skill-panel">
                <div class="skill-panel__head">
                  <span class="skill-panel__icon">
                    <component :is="iconMap[group.icon]" />
                  </span>
                  <div class="skill-panel__heading">
                    <p class="skill-panel__en">{{ group.en }}</p>
                    <h3 class="skill-panel__title">{{ group.name }}</h3>
                  </div>
                  <p class="skill-panel__desc">{{ group.description }}</p>
                </div>

                <ul class="skill-list">
                  <li
                    v-for="(item, itemIndex) in group.items"
                    :key="item.name"
                    class="skill-item"
                  >
                    <span class="skill-item__num">
                      {{ String(itemIndex + 1).padStart(2, '0') }}
                    </span>
                    <div class="skill-item__copy">
                      <span class="skill-item__name">{{ item.name }}</span>
                      <span class="skill-item__note">{{ item.note }}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </ElTabPane>
          </ElTabs>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(36px, 5vw, 78px);
  align-items: start;
}

.skills__aside {
  position: sticky;
  top: calc(var(--header-height) + 34px);
}

.skills__quote {
  position: relative;
  color: var(--ink);
  font-size: clamp(1.25rem, 1.8vw, 1.6rem);
  font-weight: 500;
  line-height: 1.68;
  letter-spacing: -0.025em;
  text-wrap: pretty;
}

.skills__quote-mark {
  display: block;
  height: 0.55em;
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 2.8em;
  font-style: italic;
  line-height: 0.72;
}

.skills__toolbelt {
  margin-top: 36px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.skills__toolbelt-label {
  display: block;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.skills__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.skills__main {
  min-width: 0;
}

.skill-tab {
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
}

.skill-tab__num {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.53rem;
  letter-spacing: 0.04em;
}

.skill-tab__short {
  display: none;
}

.skill-panel {
  padding-top: 2px;
}

.skill-panel__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 14px;
  margin-bottom: 24px;
}

.skill-panel__icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  color: var(--accent);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 13px;
}

.skill-panel__icon :deep(svg) {
  width: 1.05rem;
  height: 1.05rem;
}

.skill-panel__heading {
  min-width: 0;
}

.skill-panel__en {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  line-height: 1.4;
  text-transform: uppercase;
}

.skill-panel__title {
  margin-top: 2px;
  color: var(--ink);
  font-size: 1.24rem;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.02em;
}

.skill-panel__desc {
  flex: 1 1 240px;
  margin-left: auto;
  color: var(--ink-soft);
  font-size: 0.86rem;
  line-height: 1.75;
  text-align: right;
}

.skill-list {
  border-top: 1px solid var(--line);
}

.skill-item {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  gap: 0 6px;
  padding: 15px 0;
  border-bottom: 1px solid var(--line);
}

.skill-item__num {
  padding-top: 0.28em;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.04em;
  line-height: 1.5;
}

.skill-item__copy {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  align-items: baseline;
  gap: 5px 24px;
}

.skill-item__name {
  color: var(--ink);
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.55;
  letter-spacing: -0.01em;
}

.skill-item__note {
  color: var(--muted);
  font-size: 0.81rem;
  line-height: 1.7;
}

@media (max-width: 1040px) {
  .skills__layout {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .skills__aside {
    position: static;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
    gap: 30px 40px;
    align-items: start;
  }

  .skills__toolbelt {
    margin-top: 0;
    padding-top: 20px;
  }
}

@media (max-width: 720px) {
  .skills__aside {
    display: block;
  }

  .skills__toolbelt {
    margin-top: 26px;
  }

  .skill-tab__full {
    display: none;
  }

  .skill-tab__short {
    display: inline;
  }

  .skill-tab__num {
    display: none;
  }

  .skill-panel__desc {
    flex-basis: 100%;
    margin-left: 0;
    text-align: left;
  }

  .skill-item__copy {
    grid-template-columns: 1fr;
    gap: 3px;
  }
}

@media (max-width: 480px) {
  .skills__quote {
    font-size: 1.2rem;
    line-height: 1.65;
  }

  .skills__quote-mark {
    font-size: 2.4em;
  }

  .skill-item {
    grid-template-columns: 22px minmax(0, 1fr);
    padding: 13px 0;
  }

  .skill-item__name {
    font-size: 0.88rem;
  }

  .skill-item__note {
    font-size: 0.8rem;
  }
}
</style>
