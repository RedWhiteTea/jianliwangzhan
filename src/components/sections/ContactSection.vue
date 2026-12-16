<script setup>
import { CopyDocument, Message, TopRight } from '@element-plus/icons-vue'

import BrandMark from '../BrandMark.vue'
import { profile, sections } from '../../data/profile'
import { copyToClipboard } from '../../utils/clipboard'

const mailtoHref = `mailto:${profile.email}`
const telHref = `tel:${profile.phone}`

async function copyEmail() {
  const success = await copyToClipboard(profile.email)

  if (success) {
    ElMessage({
      message: '邮箱已复制到剪贴板',
      type: 'success',
      grouping: true,
      duration: 2200,
    })
  } else {
    ElMessage({
      message: '复制失败，请手动选择邮箱地址',
      type: 'warning',
      grouping: true,
      duration: 2600,
    })
  }
}
</script>

<template>
  <section id="contact" class="contact section" aria-labelledby="contact-title">
    <div class="contact__orb" aria-hidden="true"></div>
    <div class="contact__ring" aria-hidden="true"></div>
    <span class="contact__watermark" aria-hidden="true">Say hello.</span>

    <div class="contact__inner container">
      <div class="contact__copy">
        <p class="contact__meta" v-reveal>
          <span class="contact__index">{{ sections.contact.index }}</span>
          <span class="contact__line" aria-hidden="true"></span>
          <span class="contact__eyebrow">{{ sections.contact.eyebrow }}</span>
        </p>

        <h2 id="contact-title" class="contact__title" v-reveal="60">
          {{ sections.contact.title }}
        </h2>

        <p class="contact__subline" v-reveal="110">Let's make something good.</p>

        <p class="contact__lead" v-reveal="150">{{ sections.contact.lead }}</p>

        <div class="contact__status" v-reveal="190">
          <span class="contact__status-pill">
            <span class="contact__status-dot" aria-hidden="true"></span>
            {{ profile.availability }}
          </span>
          <span class="contact__status-text">{{ profile.responseTime }}</span>
        </div>
      </div>

      <aside class="contact-card" v-reveal="160">
        <div class="contact-card__top">
          <span class="contact-card__label">Start a conversation</span>
          <span class="contact-card__mark"><BrandMark /></span>
        </div>

        <a class="contact-card__email" :href="mailtoHref">{{ profile.email }}</a>

        <div class="contact-card__actions">
          <ElButton tag="a" :href="mailtoHref" class="btn-main contact-card__mail">
            <Message />
            写封邮件
          </ElButton>

          <ElTooltip content="复制邮箱地址" placement="top" :show-after="300">
            <ElButton
              circle
              class="btn-round-icon btn-on-dark contact-card__copy"
              aria-label="复制邮箱地址"
              @click="copyEmail"
            >
              <CopyDocument />
            </ElButton>
          </ElTooltip>
        </div>

        <dl class="contact-card__meta">
          <div>
            <dt>Job city</dt>
            <dd>{{ profile.location }}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a class="contact-card__phone" :href="telHref">{{ profile.phone }}</a></dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <span class="contact-card__dot" aria-hidden="true"></span>
              {{ profile.availability }}
            </dd>
          </div>
          <div>
            <dt>Internship</dt>
            <dd>{{ profile.internshipLine }}</dd>
          </div>
          <div>
            <dt>Reply</dt>
            <dd>{{ profile.responseTime }}</dd>
          </div>
        </dl>

        <div class="contact-card__socials">
          <span class="contact-card__socials-label">Elsewhere</span>
          <a
            v-for="social in profile.socials"
            :key="social.label"
            class="contact-card__social"
            :href="social.href"
            :target="social.external ? '_blank' : undefined"
            :rel="social.external ? 'noopener noreferrer' : undefined"
          >
            {{ social.label }}
            <TopRight v-if="social.external" class="contact-card__social-icon" />
          </a>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.contact {
  position: relative;
  overflow: hidden;
  color: var(--contact-ink);
  background: var(--contact-bg);
  isolation: isolate;
}

.contact__orb {
  position: absolute;
  top: -32%;
  right: -14%;
  z-index: 0;
  width: min(62vw, 800px);
  aspect-ratio: 1;
  pointer-events: none;
  background: radial-gradient(circle at center, rgba(94, 113, 255, 0.34), transparent 62%);
}

.contact__ring {
  position: absolute;
  top: -25%;
  right: -13%;
  z-index: 1;
  width: min(58vw, 740px);
  aspect-ratio: 1;
  pointer-events: none;
  border: 1px solid var(--contact-line);
  border-radius: 50%;
  opacity: 0.7;
}

.contact__watermark {
  position: absolute;
  bottom: -8%;
  left: -2%;
  z-index: 1;
  color: rgba(244, 239, 229, 0.035);
  font-family: var(--font-display);
  font-size: clamp(8rem, 22vw, 20rem);
  font-style: italic;
  line-height: 0.8;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}

.contact__inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(36px, 6vw, 90px);
  align-items: center;
}

.contact__meta {
  display: flex;
  align-items: center;
  gap: 14px;
}

.contact__index {
  color: var(--contact-accent);
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-style: italic;
  line-height: 1;
}

.contact__line {
  width: 44px;
  height: 1px;
  background: var(--contact-line);
}

.contact__eyebrow {
  color: var(--contact-muted);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  line-height: 1;
}

.contact__title {
  margin-top: clamp(22px, 3vw, 34px);
  color: var(--contact-ink);
  font-size: clamp(2.7rem, 5.4vw, 4.6rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.055em;
  white-space: pre-line;
  text-wrap: balance;
}

.contact__subline {
  margin-top: clamp(16px, 2vw, 22px);
  color: var(--contact-accent);
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.2vw, 1.9rem);
  font-style: italic;
  line-height: 1.2;
}

.contact__lead {
  max-width: 31em;
  margin-top: 22px;
  color: var(--contact-muted);
  font-size: 0.97rem;
  line-height: 1.95;
}

.contact__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
  margin-top: 30px;
}

.contact__status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  color: var(--contact-ink);
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1.4;
  background: rgba(244, 239, 229, 0.05);
  border: 1px solid var(--contact-line);
  border-radius: 999px;
}

.contact__status-dot {
  width: 6px;
  height: 6px;
  background: #9ed5ad;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(158, 213, 173, 0.14);
}

.contact__status-text {
  color: var(--contact-muted);
  font-size: 0.78rem;
}

.contact-card {
  position: relative;
  padding: clamp(24px, 3vw, 34px);
  overflow: hidden;
  background: var(--contact-bg-soft);
  border: 1px solid var(--contact-line);
  border-radius: var(--radius-lg);
  box-shadow: 0 34px 74px -42px rgba(0, 0, 0, 0.65);
}

.contact-card::before {
  position: absolute;
  inset: 0;
  content: '';
  pointer-events: none;
  background: radial-gradient(90% 60% at 100% 0%, rgba(170, 182, 255, 0.14), transparent 65%);
}

.contact-card > * {
  position: relative;
  z-index: 1;
}

.contact-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.contact-card__label {
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.contact-card__mark {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  color: var(--contact-ink);
  --brand-mark-ink: var(--accent-solid);
}

.contact-card__email {
  display: inline-block;
  max-width: 100%;
  margin-top: 26px;
  padding-bottom: 6px;
  color: var(--contact-ink);
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 2.4vw, 2.05rem);
  font-style: italic;
  line-height: 1.15;
  word-break: break-word;
  border-bottom: 1px solid var(--contact-line);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.contact-card__email:hover {
  color: var(--contact-accent);
  border-color: var(--contact-accent);
}

.contact-card__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
}

.el-button.contact-card__mail {
  height: 48px;
  padding-inline: 22px;
  font-size: 0.87rem;
}

.contact-card__copy.el-button {
  width: 40px;
  height: 40px;
}

.contact-card__meta {
  margin-top: 26px;
  border-top: 1px solid var(--contact-line);
}

.contact-card__meta > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid var(--contact-line);
}

.contact-card__meta dt {
  flex-shrink: 0;
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-transform: uppercase;
}

.contact-card__meta dd {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--contact-ink);
  font-size: 0.81rem;
  font-weight: 600;
  line-height: 1.5;
  text-align: right;
}

.contact-card__dot {
  width: 5px;
  height: 5px;
  flex-shrink: 0;
  background: #9ed5ad;
  border-radius: 50%;
}

.contact-card__phone {
  color: var(--contact-ink);
  transition: color 0.2s ease;
}

.contact-card__phone:hover {
  color: var(--contact-accent);
}

.contact-card__socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  padding-top: 20px;
}

.contact-card__socials-label {
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.contact-card__social {
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  color: var(--contact-ink);
  font-size: 0.81rem;
  font-weight: 600;
  line-height: 1.4;
  border-bottom: 1px solid transparent;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.contact-card__social:hover {
  color: var(--contact-accent);
  border-bottom-color: var(--contact-accent);
}

.contact-card__social-icon {
  width: 0.7rem;
  height: 0.7rem;
}

@media (max-width: 980px) {
  .contact__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 42px;
  }

  .contact__copy {
    max-width: 640px;
  }

  .contact-card {
    width: 100%;
    max-width: 620px;
  }

  .contact__watermark {
    bottom: -3%;
  }
}

@media (max-width: 560px) {
  .contact__title {
    font-size: clamp(2.3rem, 11vw, 3rem);
  }

  .contact__lead {
    font-size: 0.92rem;
    line-height: 1.88;
  }

  .contact__status {
    margin-top: 24px;
  }

  .contact-card {
    padding: 22px 20px 22px;
    border-radius: 24px;
  }

  .contact-card__email {
    margin-top: 22px;
    font-size: clamp(1.35rem, 7vw, 1.7rem);
  }

  .contact-card__actions {
    margin-top: 20px;
  }

  .contact-card__meta {
    margin-top: 22px;
  }

  .contact-card__meta > div {
    align-items: flex-start;
    flex-direction: column;
    gap: 3px;
    padding: 10px 0;
  }

  .contact-card__meta dd {
    text-align: left;
  }

  .contact-card__socials {
    padding-top: 16px;
  }
}
</style>
