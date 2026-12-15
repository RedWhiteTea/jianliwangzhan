<script setup>
import { Location } from '@element-plus/icons-vue'
import SectionHeading from '../SectionHeading.vue'
import { profile, sections } from '../../data/profile'
</script>

<template>
  <section id="experience" class="experience section section--soft">
    <div class="container">
      <SectionHeading
        v-reveal
        :index="sections.experience.index"
        :eyebrow="sections.experience.eyebrow"
        :title="sections.experience.title"
        :lead="sections.experience.lead"
      />

      <ElTimeline class="career-timeline">
        <ElTimelineItem
          v-for="(job, index) in profile.experience"
          :key="job.organization"
          :type="index === 0 ? 'primary' : 'info'"
          :hollow="index !== 0"
          hide-timestamp
        >
          <article class="job-card" v-reveal="index * 80">
            <header class="job-card__head">
              <div class="job-card__identity">
                <span class="job-card__period">{{ job.period }}</span>
                <h3 class="job-card__company">{{ job.organization }}</h3>
                <p class="job-card__role">{{ job.role }}</p>
              </div>

              <span class="job-card__location">
                <Location class="job-card__location-icon" />
                {{ job.location }}
              </span>
            </header>

            <p class="job-card__summary">{{ job.summary }}</p>

            <ul class="job-card__list">
              <li v-for="highlight in job.highlights" :key="highlight">
                {{ highlight }}
              </li>
            </ul>

            <div class="job-card__tags">
              <ElTag v-for="keyword in job.keywords" :key="keyword" class="tech-tag">
                {{ keyword }}
              </ElTag>
            </div>
          </article>
        </ElTimelineItem>
      </ElTimeline>
    </div>
  </section>
</template>

<style scoped>
.experience :deep(.el-timeline) {
  max-width: 1020px;
}

.job-card {
  padding: clamp(22px, 3vw, 34px);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.35s var(--ease-out);
}

.job-card:hover {
  border-color: var(--line-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.job-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 16px;
}

.job-card__identity {
  min-width: 0;
}

.job-card__period {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}

.job-card__company {
  margin-top: 9px;
  color: var(--ink);
  font-size: clamp(1.35rem, 2.2vw, 1.78rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.035em;
}

.job-card__role {
  margin-top: 4px;
  color: var(--accent);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.5;
}

.job-card__location {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 4px;
  padding-top: 2px;
  color: var(--muted);
  font-size: 0.74rem;
  line-height: 1.5;
}

.job-card__location-icon {
  width: 0.78rem;
  height: 0.78rem;
}

.job-card__summary {
  padding-bottom: 18px;
  color: var(--ink);
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.85;
  border-bottom: 1px solid var(--line);
}

.job-card__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 18px;
}

.job-card__list li {
  position: relative;
  padding-left: 18px;
  color: var(--ink-soft);
  font-size: 0.92rem;
  line-height: 1.85;
}

.job-card__list li::before {
  position: absolute;
  top: 0.78em;
  left: 2px;
  width: 5px;
  height: 5px;
  content: '';
  background: var(--accent);
  border-radius: 50%;
  opacity: 0.8;
}

.job-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 20px;
}

@media (max-width: 640px) {
  .job-card {
    padding: 20px 18px 22px;
    border-radius: 22px;
  }

  .job-card__head {
    flex-direction: column;
    gap: 10px;
    margin-bottom: 14px;
  }

  .job-card__location {
    padding-top: 0;
  }

  .job-card__summary {
    font-size: 0.9rem;
    line-height: 1.8;
  }

  .job-card__list {
    gap: 9px;
    margin-top: 15px;
  }

  .job-card__list li {
    padding-left: 15px;
    font-size: 0.86rem;
    line-height: 1.82;
  }

  .job-card__tags {
    margin-top: 17px;
  }
}
</style>
