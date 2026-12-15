<script setup>
import { Location, Medal } from '@element-plus/icons-vue'

import BrandMark from '../BrandMark.vue'
import SectionHeading from '../SectionHeading.vue'
import { profile, sections } from '../../data/profile'
</script>

<template>
  <section id="education" class="education section">
    <div class="container">
      <SectionHeading
        v-reveal
        :index="sections.education.index"
        :eyebrow="sections.education.eyebrow"
        :title="sections.education.title"
        :lead="sections.education.lead"
      />

      <div class="education__grid">
        <div class="education__main" v-reveal="40">
          <article
            v-for="edu in profile.education"
            :key="edu.school"
            class="edu-card"
          >
            <div class="edu-card__top">
              <span class="edu-card__eyebrow">Education / 教育背景</span>
              <span class="edu-card__mark"><BrandMark /></span>
            </div>

            <div class="edu-card__body">
              <span class="edu-card__period">{{ edu.period }}</span>
              <h3 class="edu-card__school">{{ edu.school }}</h3>
              <p class="edu-card__degree">{{ edu.degree }}</p>
              <p class="edu-card__note">{{ edu.note }}</p>
              <p v-if="edu.courses?.length" class="edu-card__courses">
                <span>主修</span>{{ edu.courses.join('、') }}
              </p>
            </div>

            <div class="edu-card__foot">
              <span class="edu-card__location">
                <Location class="edu-card__location-icon" />
                {{ edu.location }}
              </span>
              <span>B.S. / 2027</span>
            </div>
          </article>
        </div>

        <div class="education__side" v-reveal="100">
          <div class="certs-head">
            <span class="certs-head__label">Certifications &amp; Honors / 证书与荣誉</span>
            <span class="certs-head__count">
              {{ String(profile.certifications.length).padStart(2, '0') }} items
            </span>
          </div>

          <ul class="cert-list">
            <li
              v-for="cert in profile.certifications"
              :key="cert.name"
              class="cert"
            >
              <span class="cert__icon"><Medal /></span>
              <span class="cert__copy">
                <span class="cert__name">{{ cert.name }}</span>
                <span class="cert__issuer">{{ cert.issuer }}</span>
              </span>
              <span class="cert__year">{{ cert.year }}</span>
            </li>
          </ul>

          <div class="learning">
            <span class="learning__label">近期在深入 · Exploring now</span>
            <div class="learning__tags">
              <ElTag
                v-for="item in profile.learningNow"
                :key="item"
                class="tool-tag"
              >
                {{ item }}
              </ElTag>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: stretch;
}

.education__main {
  display: flex;
  min-width: 0;
}

.edu-card {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 390px;
  padding: clamp(24px, 3vw, 34px);
  overflow: hidden;
  color: #f8f3ea;
  background: linear-gradient(148deg, var(--accent-solid) 0%, #1a2eb5 100%);
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 58px -36px var(--accent-glow);
}

.edu-card::before {
  position: absolute;
  right: -86px;
  bottom: -116px;
  width: 270px;
  height: 270px;
  content: '';
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
}

.edu-card::after {
  position: absolute;
  right: 6px;
  bottom: -38px;
  color: rgba(255, 255, 255, 0.1);
  font-family: var(--font-display);
  font-size: 10.5rem;
  line-height: 1;
  content: 'B.S.';
  pointer-events: none;
}

.edu-card__top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.edu-card__eyebrow {
  color: rgba(248, 243, 234, 0.78);
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-style: italic;
  line-height: 1.2;
}

.edu-card__mark {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  color: #f8f3ea;
  --brand-mark-ink: var(--accent-solid);
}

.edu-card__body {
  position: relative;
  z-index: 1;
  padding-top: clamp(36px, 5vw, 58px);
}

.edu-card__period {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  color: rgba(248, 243, 234, 0.86);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.08em;
  line-height: 1.4;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
}

.edu-card__school {
  margin-top: 16px;
  color: #fffaf0;
  font-size: clamp(2rem, 3.4vw, 2.7rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.045em;
}

.edu-card__degree {
  margin-top: 7px;
  color: rgba(248, 243, 234, 0.9);
  font-size: 0.97rem;
  font-weight: 500;
  line-height: 1.5;
}

.edu-card__note {
  max-width: 27em;
  margin-top: 16px;
  color: rgba(248, 243, 234, 0.78);
  font-size: 0.84rem;
  line-height: 1.8;
}

.edu-card__courses {
  max-width: 30em;
  margin-top: 10px;
  color: rgba(248, 243, 234, 0.62);
  font-size: 0.78rem;
  line-height: 1.78;
}

.edu-card__courses span {
  display: inline-block;
  margin-right: 7px;
  color: rgba(248, 243, 234, 0.88);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.edu-card__foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 22px;
  color: rgba(248, 243, 234, 0.68);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.1em;
  line-height: 1.5;
  text-transform: uppercase;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

.edu-card__location {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.edu-card__location-icon {
  width: 0.78rem;
  height: 0.78rem;
}

.education__side {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.certs-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--line);
}

.certs-head__label {
  color: var(--ink-soft);
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-style: italic;
  line-height: 1.3;
}

.certs-head__count {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.11em;
  line-height: 1.4;
  text-transform: uppercase;
}

.cert-list {
  display: flex;
  flex-direction: column;
}

.cert {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}

.cert__icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 38px;
  height: 38px;
  color: var(--accent);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 50%;
}

.cert__icon svg {
  width: 1rem;
  height: 1rem;
}

.cert__copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.cert__name {
  color: var(--ink);
  font-size: 0.89rem;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.005em;
}

.cert__issuer {
  color: var(--muted);
  font-size: 0.77rem;
  line-height: 1.5;
}

.cert__year {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--ink-soft);
  font-family: var(--font-display);
  font-size: 1.04rem;
  font-style: italic;
  line-height: 1;
}

.learning {
  padding-top: 20px;
  margin-top: 4px;
}

.learning__label {
  display: block;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.learning__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

@media (max-width: 900px) {
  .education__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 38px;
  }

  .edu-card {
    min-height: 350px;
  }
}

@media (max-width: 560px) {
  .edu-card {
    min-height: 0;
    padding: 22px 20px 20px;
    border-radius: 24px;
  }

  .edu-card::after {
    right: -4px;
    bottom: -24px;
    font-size: 7.5rem;
  }

  .edu-card__body {
    padding-top: 34px;
  }

  .edu-card__foot {
    margin-top: 32px;
    padding-top: 18px;
  }

  .cert {
    gap: 11px;
    padding: 15px 0;
  }

  .cert__icon {
    width: 34px;
    height: 34px;
  }

  .cert__name {
    font-size: 0.85rem;
  }

  .cert__issuer {
    font-size: 0.74rem;
  }
}
</style>
