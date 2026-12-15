<script setup>
import { computed, ref } from 'vue'
import { ArrowRight } from '@element-plus/icons-vue'

import SectionHeading from '../SectionHeading.vue'
import ProjectVisual from '../ProjectVisual.vue'
import ProjectDialog from '../ProjectDialog.vue'
import { profile, sections } from '../../data/profile'

const filterOptions = ['全部', ...new Set(profile.projects.map((project) => project.category))]
const activeFilter = ref('全部')
const activeProject = ref(profile.projects[0] || null)
const dialogVisible = ref(false)

const filteredProjects = computed(() => {
  if (activeFilter.value === '全部') return profile.projects
  return profile.projects.filter((project) => project.category === activeFilter.value)
})

const formattedCount = computed(() => String(filteredProjects.value.length).padStart(2, '0'))

function openProject(project) {
  activeProject.value = project
  dialogVisible.value = true
}

function handleNavigate(project) {
  activeProject.value = project
}
</script>

<template>
  <section id="projects" class="projects section">
    <div class="container">
      <SectionHeading
        v-reveal
        :index="sections.projects.index"
        :eyebrow="sections.projects.eyebrow"
        :title="sections.projects.title"
        :lead="sections.projects.lead"
      />

      <div class="projects__controls" v-reveal="60">
        <p
          class="projects__count"
          aria-live="polite"
          :aria-label="`${filteredProjects.length} 个项目`"
        >
          <span class="projects__count-num">{{ formattedCount }}</span>
          <span>Projects</span>
        </p>

        <ElSegmented
          v-model="activeFilter"
          :options="filterOptions"
          class="project-filter"
          aria-label="按类别筛选项目"
        />
      </div>

      <div
        class="project-grid"
        :class="{ 'is-single': filteredProjects.length === 1 }"
      >
        <div
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          class="project-cell"
          v-reveal="index * 70"
        >
          <ElCard
            shadow="never"
            class="project-card"
            @click="openProject(project)"
          >
            <div class="project-card__cover">
              <ProjectVisual :variant="project.cover" />
            </div>

            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-card__category">{{ project.category }}</span>
                <span>{{ project.year }}</span>
              </div>

              <div class="project-card__heading">
                <h3 class="project-card__title">{{ project.name }}</h3>
                <ElButton
                  class="btn-text project-card__cta"
                  :aria-label="`查看案例：${project.name}`"
                  @click.stop="openProject(project)"
                >
                  查看案例
                  <ArrowRight />
                </ElButton>
              </div>

              <p class="project-card__summary">{{ project.summary }}</p>

              <div class="project-card__tech">
                <ElTag
                  v-for="tech in project.tech.slice(0, 4)"
                  :key="tech"
                  class="tech-tag"
                >
                  {{ tech }}
                </ElTag>
                <span v-if="project.tech.length > 4" class="project-card__more">
                  +{{ project.tech.length - 4 }}
                </span>
              </div>
            </div>
          </ElCard>
        </div>
      </div>
    </div>

    <ProjectDialog
      v-model="dialogVisible"
      :project="activeProject"
      @navigate="handleNavigate"
    />
  </section>
</template>

<style scoped>
.projects__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 20px;
  margin-bottom: clamp(22px, 3vw, 32px);
}

.projects__count {
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.61rem;
  letter-spacing: 0.13em;
  line-height: 1;
  text-transform: uppercase;
}

.projects__count-num {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.65rem;
  font-style: italic;
  letter-spacing: 0.02em;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.4vw, 28px);
}

.project-grid.is-single {
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
}

.project-grid.is-single .project-cell {
  max-width: 640px;
}

.project-cell {
  display: flex;
  min-width: 0;
}

/* 三个项目时，让最后一张卡片单独居中，避免右下角留空 */
@media (min-width: 761px) {
  .project-grid:not(.is-single) > .project-cell:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    justify-self: center;
    width: 100%;
    max-width: 640px;
  }
}

.project-card.el-card {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: none;
  cursor: pointer;
  transition:
    transform 0.45s var(--ease-out),
    box-shadow 0.45s var(--ease-out),
    border-color 0.3s ease;
}

.project-card.el-card:hover {
  border-color: var(--line-strong);
  box-shadow: var(--card-shadow);
  transform: translateY(-6px);
}

.project-card :deep(.el-card__body) {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 10px 10px 22px;
}

.project-card__cover {
  flex-shrink: 0;
  overflow: hidden;
  background: var(--panel);
  border-radius: 20px;
}

.project-card__cover :deep(.visual) {
  transition: transform 0.75s var(--ease-out);
}

.project-card:hover .project-card__cover :deep(.visual) {
  transform: scale(1.03);
}

.project-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 20px 14px 2px;
}

.project-card__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.1em;
  line-height: 1.4;
  text-transform: uppercase;
}

.project-card__category {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink-soft);
  font-weight: 500;
}

.project-card__category::before {
  width: 5px;
  height: 5px;
  content: '';
  background: var(--accent);
  border-radius: 50%;
}

.project-card__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 12px;
}

.project-card__title {
  color: var(--ink);
  font-size: clamp(1.25rem, 1.85vw, 1.5rem);
  font-weight: 700;
  line-height: 1.32;
  letter-spacing: -0.035em;
}

.project-card__cta.el-button {
  flex-shrink: 0;
  color: var(--ink);
  font-size: 0.8rem;
  font-weight: 600;
  transition:
    color 0.2s ease,
    transform 0.25s var(--ease-out);
}

.project-card__cta.el-button:hover {
  color: var(--accent);
  transform: translateX(2px);
}

.project-card__cta svg {
  width: 0.82rem;
  height: 0.82rem;
}

.project-card:hover .project-card__cta {
  color: var(--accent);
}

.project-card__summary {
  margin-top: 10px;
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.82;
}

.project-card__tech {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 18px;
}

.project-card__more {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.02em;
}

@media (max-width: 760px) {
  .project-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .project-cell {
    justify-self: center;
    width: 100%;
    max-width: 560px;
  }

  .project-card__body {
    padding-inline: 8px;
  }

  .project-card__title {
    font-size: 1.25rem;
  }
}

@media (max-width: 420px) {
  .projects__controls {
    align-items: flex-start;
    flex-direction: column;
  }

  .project-card.el-card {
    border-radius: 24px;
  }

  .project-card :deep(.el-card__body) {
    padding: 8px 8px 20px;
  }

  .project-card__cover {
    border-radius: 17px;
  }

  .project-card__cover :deep(.visual) {
    border-radius: 17px;
  }

  .project-card__cta.el-button {
    font-size: 0.78rem;
  }
}
</style>
