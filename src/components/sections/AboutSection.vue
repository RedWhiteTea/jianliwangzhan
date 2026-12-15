<script setup>
import BrandMark from '../BrandMark.vue'
import SectionHeading from '../SectionHeading.vue'
import { profile, sections } from '../../data/profile'
</script>

<template>
  <section id="about" class="about section">
    <div class="container">
      <SectionHeading
        v-reveal
        :index="sections.about.index"
        :eyebrow="sections.about.eyebrow"
        :title="sections.about.title"
        :lead="sections.about.lead"
      />

      <div class="about__stats" v-reveal="80">
        <div v-for="stat in profile.stats" :key="stat.label" class="stat">
          <ElStatistic
            :value="stat.value"
            :precision="stat.precision ?? 0"
            :suffix="stat.suffix"
            :group-separator="''"
          />
          <p class="stat__label">{{ stat.label }}</p>
          <p class="stat__note">{{ stat.note }}</p>
        </div>
      </div>

      <div class="about__grid">
        <div class="about__story" v-reveal="40">
          <p
            v-for="(paragraph, index) in profile.about.paragraphs"
            :key="index"
            :class="{ 'about__lead': index === 0 }"
          >
            {{ paragraph }}
          </p>

          <div class="about__interests">
            <span class="about__interests-label">关注方向 · Focus</span>
            <ul class="about__interests-list">
              <li v-for="area in profile.about.focusAreas" :key="area">
                {{ area }}
              </li>
            </ul>
          </div>
        </div>

        <aside class="about__card" v-reveal="140">
          <div class="about__card-top">
            <span class="about__card-mark"><BrandMark /></span>
            <span class="about__card-label">A note to myself</span>
          </div>

          <blockquote class="about__quote">{{ profile.about.quote }}</blockquote>

          <div class="about__sign">
            <span class="about__sign-name">{{ profile.name }}</span>
            <span class="about__sign-role">{{ profile.roleEn }} · {{ profile.location }}</span>
          </div>

          <div class="about__card-foot">
            <span>2023 — 2027</span>
            <span>B.S. / 2027</span>
          </div>
        </aside>
      </div>

      <div class="about__principles">
        <article
          v-for="(principle, index) in profile.about.principles"
          :key="principle.title"
          class="principle"
          v-reveal="index * 70"
        >
          <span class="principle__num">0{{ index + 1 }}</span>
          <h3 class="principle__title">{{ principle.title }}</h3>
          <p class="principle__text">{{ principle.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
}

.about__stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: clamp(42px, 6vw, 76px);
  padding-block: clamp(24px, 3vw, 34px);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.stat {
  min-width: 0;
  padding: 0 clamp(16px, 2.4vw, 30px);
  border-left: 1px solid var(--line);
}

.stat:first-child {
  padding-left: 0;
  border-left: 0;
}

.stat__label {
  margin-top: 12px;
  color: var(--ink);
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.45;
}

.stat__note {
  margin-top: 4px;
  color: var(--muted);
  font-size: 0.72rem;
  line-height: 1.55;
}

.about__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.24fr) minmax(0, 0.76fr);
  gap: clamp(36px, 5vw, 76px);
  align-items: start;
  margin-bottom: clamp(48px, 7vw, 86px);
}

.about__story {
  max-width: 43em;
}

.about__story p {
  color: var(--ink-soft);
  font-size: 0.98rem;
  line-height: 2;
}

.about__story p + p {
  margin-top: 1.25em;
}

.about__story .about__lead {
  color: var(--ink);
  font-size: 1.06rem;
  font-weight: 500;
  line-height: 1.9;
}

.about__interests {
  margin-top: 34px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.about__interests-label {
  display: block;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.59rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.about__interests-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 13px;
}

.about__interests-list li {
  padding: 5px 12px;
  color: var(--ink-soft);
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1.4;
  border: 1px solid var(--line);
  border-radius: 999px;
}

.about__card {
  position: relative;
  padding: clamp(24px, 2.6vw, 32px) clamp(22px, 2.6vw, 32px) 22px;
  overflow: hidden;
  color: var(--contact-ink);
  background: var(--contact-bg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.about__card::before {
  position: absolute;
  top: -110px;
  right: -90px;
  width: 280px;
  height: 280px;
  content: '';
  background: radial-gradient(circle, rgba(154, 168, 255, 0.32), transparent 66%);
  pointer-events: none;
}

.about__card::after {
  position: absolute;
  top: 30px;
  right: 20px;
  color: rgba(244, 239, 229, 0.09);
  font-family: var(--font-display);
  font-size: 10rem;
  line-height: 1;
  content: '“';
  pointer-events: none;
}

.about__card-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 26px;
}

.about__card-mark {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  color: var(--contact-ink);
  --brand-mark-ink: var(--accent-solid);
}

.about__card-label {
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.about__quote {
  position: relative;
  z-index: 1;
  color: var(--contact-ink);
  font-size: clamp(1.25rem, 1.75vw, 1.55rem);
  font-weight: 500;
  line-height: 1.68;
  letter-spacing: -0.02em;
  text-wrap: pretty;
}

.about__sign {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid var(--contact-line);
}

.about__sign-name {
  color: var(--contact-ink);
  font-size: 0.94rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.about__sign-role {
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.about__card-foot {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 24px;
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.53rem;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.about__principles {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(22px, 2.6vw, 36px);
}

.principle {
  padding-top: 20px;
  border-top: 1px solid var(--line-strong);
}

.principle__num {
  display: block;
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 1rem;
  font-style: italic;
  line-height: 1;
}

.principle__title {
  margin-top: 12px;
  color: var(--ink);
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.principle__text {
  margin-top: 9px;
  color: var(--muted);
  font-size: 0.83rem;
  line-height: 1.8;
}

@media (max-width: 1050px) {
  .about__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.82fr);
    gap: 40px;
  }
}

@media (max-width: 900px) {
  .about__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 0;
  }

  .stat {
    padding: 0 24px;
  }

  .stat:nth-child(odd) {
    padding-left: 0;
    border-left: 0;
  }

  .stat:nth-child(n + 3) {
    margin-top: 26px;
    padding-top: 26px;
    border-top: 1px solid var(--line);
  }

  .about__grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }

  .about__card {
    max-width: 560px;
  }

  .about__principles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px 32px;
  }
}

@media (max-width: 560px) {
  .about__stats {
    padding-block: 22px;
  }

  .stat {
    padding: 0 16px;
  }

  .stat:nth-child(odd) {
    padding-left: 0;
  }

  .stat:nth-child(even) {
    padding-left: 18px;
  }

  .stat:nth-child(n + 3) {
    margin-top: 22px;
    padding-top: 22px;
  }

  .stat__label {
    font-size: 0.8rem;
  }

  .stat__note {
    font-size: 0.68rem;
  }

  .about__story p {
    font-size: 0.94rem;
    line-height: 1.95;
  }

  .about__story .about__lead {
    font-size: 1rem;
  }

  .about__card {
    border-radius: 24px;
  }

  .about__card::after {
    font-size: 7rem;
  }

  .about__quote {
    font-size: 1.2rem;
    line-height: 1.7;
  }

  .about__principles {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .principle {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    column-gap: 8px;
    padding-top: 18px;
  }

  .principle__num {
    grid-row: 1 / span 2;
    padding-top: 3px;
  }

  .principle__title {
    margin-top: 0;
  }

  .principle__text {
    margin-top: 7px;
  }
}
</style>
