<script setup>
import { ArrowLeft, Printer } from '@element-plus/icons-vue'

import BrandMark from '../components/BrandMark.vue'
import { profile } from '../data/profile'

const currentYear = new Date().getFullYear()
const mailtoHref = `mailto:${profile.email}`
const telHref = `tel:${profile.phone}`
const externalSocials = profile.socials.filter((social) => social.external)

function printResume() {
  window.print()
}
</script>

<template>
  <div class="resume-page">
    <div class="resume-toolbar">
      <RouterLink :to="{ name: 'home' }" class="resume-toolbar__back">
        <ArrowLeft />
        返回主页
      </RouterLink>

      <div class="resume-toolbar__actions">
        <span class="resume-toolbar__hint">A4 单页 · 可另存为 PDF</span>
        <button type="button" class="resume-toolbar__print" @click="printResume">
          <Printer />
          打印 / 保存 PDF
        </button>
      </div>
    </div>

    <main class="resume-main">
      <article class="resume-sheet" aria-label="个人简历">
        <header class="resume-head">
          <div class="resume-head__id">
            <span class="resume-head__mark"><BrandMark /></span>
            <div>
              <p class="resume-head__eyebrow">Curriculum Vitae · {{ currentYear }}</p>
              <h1 class="resume-name">
                {{ profile.name }}
                <em>{{ profile.nameEn }}</em>
              </h1>
              <p class="resume-role">{{ profile.role }} / {{ profile.roleEn }}</p>
            </div>
          </div>

          <address class="resume-contact">
            <a :href="mailtoHref">{{ profile.email }}</a>
            <span class="resume-contact__row">
              <a :href="telHref">{{ profile.phone }}</a>
              <span>·</span>
              <span>{{ profile.location }}</span>
            </span>
            <span class="resume-contact__links">
              <a
                v-for="social in externalSocials"
                :key="social.label"
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ social.label }}
              </a>
              <span>{{ profile.availability }}</span>
            </span>
          </address>
        </header>

        <p class="resume-summary">{{ profile.resumeSummary }}</p>

        <section class="resume-section">
          <div class="resume-section__head">
            <span class="resume-section__num">01</span>
            <h2>在校经历</h2>
            <span class="resume-section__en">Campus</span>
            <i aria-hidden="true"></i>
          </div>

          <article
            v-for="job in profile.experience"
            :key="job.organization"
            class="resume-entry"
          >
            <div class="resume-entry__head">
              <div class="resume-entry__identity">
                <h3>{{ job.organization }}</h3>
                <span class="resume-entry__role">{{ job.role }}</span>
              </div>
              <div class="resume-entry__meta">
                <span>{{ job.period }}</span>
                <span>{{ job.location }}</span>
              </div>
            </div>

            <p class="resume-entry__summary">{{ job.summary }}</p>

            <ul class="resume-bullets">
              <li v-for="highlight in job.highlights" :key="highlight">
                {{ highlight }}
              </li>
            </ul>

            <p class="resume-tech">
              <span>关键词</span>
              {{ job.keywords.join(' · ') }}
            </p>
          </article>
        </section>

        <section class="resume-section">
          <div class="resume-section__head">
            <span class="resume-section__num">02</span>
            <h2>项目经历</h2>
            <span class="resume-section__en">Selected work</span>
            <i aria-hidden="true"></i>
          </div>

          <div class="resume-projects">
            <article
              v-for="project in profile.projects.slice(0, 3)"
              :key="project.id"
              class="resume-project"
            >
              <div class="resume-project__head">
                <h3>{{ project.name }}</h3>
                <span>{{ project.role }} · {{ project.year }}</span>
              </div>
              <p class="resume-project__summary">{{ project.summary }}</p>
              <p class="resume-project__result">
                <span>成果</span>
                {{ project.results[0] }}
              </p>
              <p class="resume-project__tech">
                {{ project.tech.slice(0, 5).join(' / ') }}
              </p>
            </article>
          </div>
        </section>

        <section class="resume-section">
          <div class="resume-section__head">
            <span class="resume-section__num">03</span>
            <h2>专业技能</h2>
            <span class="resume-section__en">Toolkit</span>
            <i aria-hidden="true"></i>
          </div>

          <div class="resume-skills">
            <div
              v-for="group in profile.skillGroups"
              :key="group.id"
              class="resume-skill-group"
            >
              <h3>{{ group.name }}</h3>
              <p>{{ group.items.map((item) => item.name).join(' / ') }}</p>
            </div>
          </div>
        </section>

        <section class="resume-section">
          <div class="resume-section__head">
            <span class="resume-section__num">04</span>
            <h2>教育与证书</h2>
            <span class="resume-section__en">Education</span>
            <i aria-hidden="true"></i>
          </div>

          <div class="resume-edu-grid">
            <div class="resume-edu">
              <div
                v-for="edu in profile.education"
                :key="edu.school"
                class="resume-edu__item"
              >
                <div class="resume-edu__head">
                  <h3>{{ edu.school }}</h3>
                  <span>{{ edu.period }}</span>
                </div>
                <p>{{ edu.degree }} · {{ edu.location }}</p>
                <p class="resume-edu__note">{{ edu.note }}</p>
                <p v-if="edu.courses?.length" class="resume-edu__note resume-edu__courses">
                  主修：{{ edu.courses.join('、') }}
                </p>
              </div>
            </div>

            <div class="resume-certs">
              <ul>
                <li
                  v-for="cert in profile.certifications"
                  :key="cert.name"
                >
                  <span>{{ cert.name }}</span>
                  <span>{{ cert.year }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </article>
    </main>

    <p class="resume-page__note">
      提示：打印时选择 A4、缩放 100%，并关闭浏览器自带的页眉页脚效果更好。
    </p>
  </div>
</template>

<style>
.resume-page {
  --resume-bg: #e9e3d8;
  --resume-paper: #fffdf8;
  --resume-ink: #181611;
  --resume-ink-soft: #423e35;
  --resume-muted: #6d675a;
  --resume-line: rgba(24, 22, 17, 0.16);
  --resume-line-strong: rgba(24, 22, 17, 0.42);
  --resume-accent: #2a43e4;
  --resume-accent-soft: #eceeff;

  min-height: 100vh;
  padding: 28px 20px 56px;
  color: var(--resume-ink);
  font-family: var(--font-sans);
  background: var(--resume-bg);
}

.resume-toolbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: min(210mm, 100%);
  margin: 0 auto 20px;
  padding: 12px 14px;
  background: rgba(255, 253, 248, 0.9);
  border: 1px solid rgba(24, 22, 17, 0.12);
  border-radius: 999px;
  box-shadow: 0 16px 40px -30px rgba(24, 22, 17, 0.4);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.resume-toolbar__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  color: var(--resume-ink-soft);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.4;
  border-radius: 999px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.resume-toolbar__back:hover {
  color: var(--resume-ink);
  background: rgba(24, 22, 17, 0.05);
}

.resume-toolbar__back svg {
  width: 0.85rem;
  height: 0.85rem;
}

.resume-toolbar__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.resume-toolbar__hint {
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.resume-toolbar__print {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 16px;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1;
  background: var(--resume-accent);
  border-radius: 999px;
  transition:
    transform 0.25s cubic-bezier(0.22, 0.61, 0.36, 1),
    background-color 0.2s ease;
}

.resume-toolbar__print:hover {
  background: #1e33c2;
  transform: translateY(-1px);
}

.resume-toolbar__print svg {
  width: 0.9rem;
  height: 0.9rem;
}

.resume-main {
  width: 100%;
}

.resume-sheet {
  width: min(210mm, 100%);
  min-height: 297mm;
  margin: 0 auto;
  padding: 15mm 16mm 16mm;
  overflow: hidden;
  color: var(--resume-ink);
  background: var(--resume-paper);
  border-radius: 3px;
  box-shadow:
    0 40px 80px -48px rgba(24, 22, 17, 0.55),
    0 4px 14px rgba(24, 22, 17, 0.1);
}

.resume-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 18px;
  border-bottom: 2px solid var(--resume-ink);
}

.resume-head__id {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.resume-head__mark {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  color: var(--resume-accent);
  --brand-mark-ink: var(--resume-paper);
}

.resume-head__eyebrow {
  margin-bottom: 4px;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8px;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-transform: uppercase;
}

.resume-name {
  color: var(--resume-ink);
  font-size: clamp(28px, 3.4vw, 36px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.045em;
}

.resume-name em {
  margin-left: 6px;
  color: var(--resume-muted);
  font-family: var(--font-display);
  font-size: 0.58em;
  font-style: italic;
  font-weight: 400;
  letter-spacing: 0;
}

.resume-role {
  margin-top: 3px;
  color: var(--resume-ink-soft);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.02em;
}

.resume-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  flex-shrink: 0;
  padding-top: 4px;
  color: var(--resume-ink-soft);
  font-size: 10.5px;
  font-style: normal;
  line-height: 1.8;
  text-align: right;
}

.resume-contact__row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.resume-contact a {
  color: var(--resume-ink);
  font-weight: 600;
}

.resume-contact a:hover {
  color: var(--resume-accent);
}

.resume-contact__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 8px;
}

.resume-contact__links a {
  color: var(--resume-ink-soft);
  font-weight: 500;
}

.resume-contact__links a + a::before {
  margin-right: 8px;
  color: var(--resume-muted);
  content: '/';
}

.resume-contact__links > span::before {
  margin-right: 8px;
  color: var(--resume-muted);
  content: '/';
}

.resume-summary {
  margin-top: 14px;
  padding-left: 12px;
  color: var(--resume-ink-soft);
  font-size: 11.5px;
  line-height: 1.8;
  border-left: 2px solid var(--resume-accent);
}

.resume-section {
  margin-top: 20px;
}

.resume-section__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 11px;
}

.resume-section__num {
  color: var(--resume-accent);
  font-family: var(--font-display);
  font-size: 13px;
  font-style: italic;
  line-height: 1;
}

.resume-section__head h2 {
  color: var(--resume-ink);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.resume-section__en {
  color: var(--resume-muted);
  font-family: var(--font-display);
  font-size: 12.5px;
  font-style: italic;
  line-height: 1;
}

.resume-section__head i {
  flex: 1;
  height: 1px;
  margin-left: 3px;
  background: rgba(24, 22, 17, 0.25);
}

.resume-entry {
  margin-top: 13px;
}

.resume-entry:first-of-type {
  margin-top: 0;
}

.resume-entry__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.resume-entry__identity {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 10px;
}

.resume-entry__identity h3 {
  color: var(--resume-ink);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -0.005em;
}

.resume-entry__role {
  color: var(--resume-ink-soft);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
}

.resume-entry__meta {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.02em;
  line-height: 1.7;
}

.resume-entry__summary {
  margin-top: 3px;
  color: var(--resume-ink-soft);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.7;
}

.resume-bullets {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 5px;
}

.resume-bullets li {
  position: relative;
  padding-left: 12px;
  color: var(--resume-ink-soft);
  font-size: 10.8px;
  line-height: 1.72;
}

.resume-bullets li::before {
  position: absolute;
  top: 0.76em;
  left: 0;
  width: 4px;
  height: 4px;
  content: '';
  background: var(--resume-accent);
  border-radius: 50%;
}

.resume-tech {
  margin-top: 6px;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.02em;
  line-height: 1.6;
}

.resume-tech span {
  margin-right: 6px;
  color: var(--resume-ink-soft);
  font-family: var(--font-sans);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0;
}

.resume-project {
  padding: 10px 0;
  border-bottom: 1px solid var(--resume-line);
}

.resume-project:first-child {
  padding-top: 0;
}

.resume-project:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.resume-project__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.resume-project__head h3 {
  color: var(--resume-ink);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.5;
}

.resume-project__head > span {
  flex-shrink: 0;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.02em;
  line-height: 1.6;
}

.resume-project__summary {
  margin-top: 3px;
  color: var(--resume-ink-soft);
  font-size: 10.8px;
  line-height: 1.7;
}

.resume-project__result {
  display: flex;
  gap: 7px;
  margin-top: 3px;
  color: var(--resume-ink-soft);
  font-size: 10.8px;
  line-height: 1.7;
}

.resume-project__result > span {
  flex-shrink: 0;
  color: var(--resume-accent);
  font-weight: 700;
}

.resume-project__tech {
  margin-top: 4px;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8.5px;
  letter-spacing: 0.01em;
  line-height: 1.6;
}

.resume-skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px 24px;
}

.resume-skill-group h3 {
  color: var(--resume-ink);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.5;
}

.resume-skill-group p {
  margin-top: 2px;
  color: var(--resume-ink-soft);
  font-size: 10.4px;
  line-height: 1.7;
}

.resume-edu-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 22px;
}

.resume-edu__item + .resume-edu__item {
  margin-top: 10px;
}

.resume-edu__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.resume-edu__head h3 {
  color: var(--resume-ink);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.5;
}

.resume-edu__head span {
  flex-shrink: 0;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8.5px;
  line-height: 1.6;
}

.resume-edu p {
  margin-top: 2px;
  color: var(--resume-ink-soft);
  font-size: 10.5px;
  line-height: 1.65;
}

.resume-edu .resume-edu__note {
  color: var(--resume-muted);
  font-size: 10px;
}

.resume-certs ul {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.resume-certs li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  color: var(--resume-ink-soft);
  font-size: 10.4px;
  line-height: 1.55;
}

.resume-certs li > span:last-child {
  flex-shrink: 0;
  color: var(--resume-muted);
  font-family: var(--font-mono);
  font-size: 8.5px;
}

.resume-page__note {
  width: min(210mm, 100%);
  margin: 18px auto 0;
  color: rgba(24, 22, 17, 0.68);
  font-size: 0.72rem;
  line-height: 1.7;
  text-align: center;
}

@media (max-width: 700px) {
  .resume-page {
    padding: 14px 12px 36px;
  }

  .resume-toolbar {
    position: static;
    padding: 8px 10px;
    margin-bottom: 12px;
  }

  .resume-toolbar__hint {
    display: none;
  }

  .resume-toolbar__print {
    height: 36px;
    padding: 0 13px;
    font-size: 0.75rem;
  }

  .resume-sheet {
    min-height: 0;
    padding: 28px 22px 30px;
    border-radius: 2px;
  }

  .resume-head {
    flex-direction: column;
    gap: 14px;
    padding-bottom: 15px;
  }

  .resume-head__mark {
    width: 38px;
    height: 38px;
  }

  .resume-name {
    font-size: 28px;
  }

  .resume-contact {
    align-items: flex-start;
    padding-top: 0;
    font-size: 10.5px;
    text-align: left;
  }

  .resume-contact__links {
    justify-content: flex-start;
  }

  .resume-summary {
    font-size: 11px;
  }

  .resume-section {
    margin-top: 20px;
  }

  .resume-entry__head {
    flex-direction: column;
    gap: 3px;
  }

  .resume-entry__meta {
    flex-direction: row;
    gap: 10px;
    align-items: baseline;
  }

  .resume-bullets li,
  .resume-project__summary,
  .resume-project__result {
    font-size: 10.5px;
  }

  .resume-skills {
    grid-template-columns: minmax(0, 1fr);
    gap: 9px;
  }

  .resume-edu-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 15px;
  }

  .resume-project__head {
    flex-direction: column;
    gap: 2px;
  }

  .resume-project__head > span {
    white-space: normal;
  }
}

@page {
  size: A4;
  margin: 11mm 14mm 11mm;
}

@media print {
  html,
  body,
  #app {
    min-height: 0 !important;
    background: #fff !important;
  }

  html {
    scroll-behavior: auto;
  }

  body {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .resume-page {
    min-height: 0;
    padding: 0 !important;
    color: #181611;
    background: #fff !important;
  }

  .resume-toolbar,
  .resume-page__note {
    display: none !important;
  }

  .resume-main {
    width: auto;
  }

  .resume-sheet {
    width: auto;
    min-height: 0;
    margin: 0;
    padding: 0;
    overflow: visible;
    background: transparent;
    border-radius: 0;
    box-shadow: none;
  }

  .resume-section {
    margin-top: 9px;
  }

  .resume-section__head {
    margin-bottom: 5px;
  }

  .resume-head {
    padding-bottom: 10px;
  }

  .resume-summary {
    margin-top: 8px;
  }

  .resume-entry {
    margin-top: 6px;
  }

  .resume-entry__summary {
    margin-top: 2px;
    line-height: 1.6;
  }

  .resume-bullets {
    margin-top: 3px;
  }

  .resume-bullets li {
    line-height: 1.62;
  }

  .resume-project {
    padding: 4px 0;
  }

  .resume-project__summary,
  .resume-project__result {
    line-height: 1.6;
  }

  .resume-project__tech {
    display: block;
    margin-top: 2px;
  }

  .resume-tech {
    margin-top: 4px;
  }

  .resume-skills {
    gap: 4px 24px;
  }

  .resume-skill-group p {
    line-height: 1.6;
  }

  .resume-certs ul {
    gap: 3px;
  }

  .resume-edu p {
    line-height: 1.55;
  }

  .resume-entry,
  .resume-project,
  .resume-edu__item,
  .resume-certs li {
    break-inside: avoid;
  }

  .resume-section__head {
    break-after: avoid;
  }

  .resume-head__mark {
    width: 40px;
    height: 40px;
  }

  .resume-name {
    font-size: 32px;
  }

  .resume-contact a,
  .resume-contact a:hover {
    color: var(--resume-ink);
  }

  .resume-toolbar__print {
    display: none;
  }
}
</style>
