<script setup>
import { useRouter } from 'vue-router'
import { ArrowDown, Download, TopRight } from '@element-plus/icons-vue'

import { profile } from '../../data/profile'
import { scrollToSection } from '../../utils/scroll'

const router = useRouter()
const heroCode = profile.hero.code

function goToProjects() {
  scrollToSection('projects')
}

function openResume() {
  const { href } = router.resolve({ name: 'resume' })
  window.open(href, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="home" class="hero" aria-labelledby="hero-title">
    <div class="hero__ambient" aria-hidden="true"></div>

    <div class="hero__inner container">
      <div class="hero__copy">
        <div class="hero__eyebrow" v-reveal="40">
          <span class="hero__availability">
            <span class="pulse-dot" aria-hidden="true"></span>
            {{ profile.availability }}
          </span>
          <span class="hero__location">{{ profile.gradLine }}</span>
        </div>

        <p class="hero__kicker" v-reveal="80">
          <span class="hero__kicker-en">{{ profile.hero.kicker }}</span>
          <strong class="hero__kicker-name">{{ profile.name }}</strong>
          <span class="hero__kicker-slash" aria-hidden="true">/</span>
          <span class="hero__kicker-role">{{ profile.role }}</span>
        </p>

        <h1 id="hero-title" class="hero__title" v-reveal="120">
          <span class="hero__line">{{ profile.hero.titleLine1 }}</span>
          <span class="hero__line"
            >{{ profile.hero.titleLine2Before
            }}<span class="hero__highlight"
              >{{ profile.hero.titleHighlight
              }}<svg
                class="hero__underline"
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.2C18 3.4 34 10.8 52 6.1 68 2.1 84 7.7 98 4.6"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                /></svg></span
            >{{ profile.hero.titleAfter }}</span
          >
        </h1>

        <p class="hero__desc" v-reveal="180">{{ profile.hero.description }}</p>

        <div class="hero__actions" v-reveal="240">
          <ElButton class="btn-main" @click="goToProjects">
            {{ profile.hero.primaryCta }}
            <ArrowDown />
          </ElButton>
          <ElButton
            class="btn-outline"
            aria-label="查看简历（在新标签页打开）"
            @click="openResume"
          >
            <Download />
            {{ profile.hero.secondaryCta }}
          </ElButton>
        </div>

        <div class="hero__socials" v-reveal="300">
          <span class="hero__socials-label">Elsewhere</span>
          <a
            v-for="social in profile.socials"
            :key="social.label"
            class="hero__social"
            :href="social.href"
            :target="social.external ? '_blank' : undefined"
            :rel="social.external ? 'noopener noreferrer' : undefined"
          >
            {{ social.label }}
            <TopRight v-if="social.external" class="hero__social-icon" />
          </a>
        </div>
      </div>

      <div class="hero__art" aria-hidden="true" v-reveal="160">
        <div class="hero__dots"></div>
        <div class="hero__backdrop"></div>

        <div class="float-card float-card--status">
          <span class="status-dot"></span>
          <span class="status-copy">
            <strong>{{ profile.availabilityEn }}</strong>
            <small>{{ profile.location }}</small>
          </span>
        </div>

        <figure class="code-card">
          <div class="code-card__bar">
            <span class="code-card__dots"><i></i><i></i><i></i></span>
            <span class="code-card__file">{{ heroCode.file }}</span>
            <span class="code-card__branch"><i></i> main</span>
          </div>

          <code class="code-card__code">
            <span class="code-line"><span class="tok-key">const</span> {{ heroCode.variable }} <span class="tok-punc">=</span> <span class="tok-punc">{</span></span>
            <span class="code-line code-line--indent"><span class="tok-prop">role</span><span class="tok-punc">:</span> <span class="tok-str">'{{ heroCode.role }}'</span><span class="tok-punc">,</span></span>
            <span class="code-line code-line--indent"><span class="tok-prop">stack</span><span class="tok-punc">:</span> <span class="tok-punc">[</span><template v-for="(item, index) in heroCode.stack" :key="item"><span class="tok-str">'{{ item }}'</span><span v-if="index < heroCode.stack.length - 1" class="tok-punc">, </span></template><span class="tok-punc">],</span></span>
            <span class="code-line code-line--indent"><span class="tok-prop">base</span><span class="tok-punc">:</span> <span class="tok-str">'{{ heroCode.base }}'</span><span class="tok-punc">,</span></span>
            <span class="code-line code-line--indent"><span class="tok-prop">belief</span><span class="tok-punc">:</span> <span class="tok-str">'{{ heroCode.belief }}'</span><span class="tok-punc">,</span></span>
            <span class="code-line code-line--indent"><span class="tok-prop">openTo</span><span class="tok-punc">:</span> <span class="tok-str">'{{ heroCode.openTo }}'</span><span class="tok-punc">,</span></span>
            <span class="code-line"><span class="tok-punc">}</span> <span class="tok-key">as const</span></span>
          </code>

          <figcaption class="code-card__foot">
            <span>TypeScript</span>
            <span>UTF-8</span>
            <span class="code-card__signal"><i></i> build passing</span>
          </figcaption>
        </figure>

        <div class="float-card float-card--profile">
          <span class="float-card__monogram" aria-hidden="true">{{ profile.initials }}</span>
          <span class="float-card__label">
            <strong>{{ profile.name }}</strong>
            <small>{{ profile.chipLine }}</small>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: calc(100vh - var(--header-height));
  padding-block: clamp(46px, 6.2vh, 82px) clamp(70px, 8.6vh, 108px);
  overflow: hidden;
  isolation: isolate;
}

.hero__ambient {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(48% 56% at 79% 36%, var(--accent-glow), transparent 68%),
    radial-gradient(40% 46% at 2% 94%, rgba(232, 177, 131, 0.16), transparent 72%);
}

.hero__ambient::before {
  position: absolute;
  top: -34%;
  right: -15%;
  width: min(74vw, 880px);
  aspect-ratio: 1;
  content: '';
  border: 1px solid var(--line);
  border-radius: 50%;
  opacity: 0.9;
}

.hero__ambient::after {
  position: absolute;
  bottom: 4%;
  left: -8%;
  width: min(32vw, 360px);
  aspect-ratio: 1;
  content: '';
  border: 1px dashed var(--line);
  border-radius: 50%;
  opacity: 0.75;
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  align-items: center;
  gap: clamp(36px, 5vw, 76px);
}

.hero__copy {
  min-width: 0;
}

.hero__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
}

.hero__availability {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 13px;
  color: var(--ink);
  font-size: 0.77rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.015em;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  box-shadow: var(--shadow-sm);
}

.pulse-dot {
  position: relative;
  width: 7px;
  height: 7px;
  background: #4f8a6b;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(79, 138, 107, 0.15);
}

.pulse-dot::after {
  position: absolute;
  inset: -4px;
  content: '';
  border: 1px solid rgba(79, 138, 107, 0.4);
  border-radius: inherit;
  animation: pulse 2.8s ease-out infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.8;
    transform: scale(0.7);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(1.9);
  }
}

.hero__location {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: var(--muted);
  font-size: 0.79rem;
  letter-spacing: 0.01em;
}

.hero__location::before {
  width: 3px;
  height: 3px;
  content: '';
  background: var(--faint);
  border-radius: 50%;
}

.hero__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin-bottom: 18px;
  color: var(--ink-soft);
  font-size: 0.8rem;
  line-height: 1.5;
}

.hero__kicker-en {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.63rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hero__kicker strong {
  color: var(--ink);
  font-size: 0.94rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.hero__kicker-slash {
  color: var(--faint);
}

.hero__title {
  color: var(--ink);
  font-size: clamp(2.25rem, 4.35vw, 4.05rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.055em;
}

.hero__line {
  display: block;
}

.hero__highlight {
  position: relative;
  display: inline-block;
  color: var(--accent);
}

.hero__underline {
  position: absolute;
  bottom: -0.13em;
  left: -2%;
  width: 104%;
  height: 0.18em;
  overflow: visible;
  color: currentColor;
  opacity: 0.82;
}

.hero__desc {
  max-width: 33em;
  margin-top: 26px;
  color: var(--ink-soft);
  font-size: 1rem;
  line-height: 1.95;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 34px;
}

.hero__socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  margin-top: 30px;
}

.hero__socials-label {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.59rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero__social {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--ink-soft);
  font-size: 0.8rem;
  font-weight: 600;
  transition: color 0.2s ease;
}

.hero__social:hover {
  color: var(--accent);
}

.hero__social-icon {
  width: 0.7rem;
  height: 0.7rem;
}

/* ---------- Visual composition ---------- */

.hero__art {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 510px;
  padding: 26px 0 38px;
}

.hero__dots {
  position: absolute;
  top: 0;
  left: -14px;
  z-index: 0;
  width: 126px;
  height: 126px;
  background-image: radial-gradient(var(--line-strong) 1.15px, transparent 1.15px);
  background-size: 14px 14px;
  opacity: 0.75;
}

.hero__backdrop {
  position: absolute;
  top: 12px;
  right: 0;
  z-index: 0;
  width: 55%;
  height: 64%;
  overflow: hidden;
  background: linear-gradient(145deg, var(--accent-solid), #1b2fb8);
  border-radius: 30px;
  box-shadow: 0 34px 64px -32px var(--accent-glow);
  transform: rotate(5deg);
}

.hero__backdrop::after {
  position: absolute;
  inset: 0;
  content: '';
  background: radial-gradient(circle at 76% 18%, rgba(255, 255, 255, 0.28), transparent 48%);
}

.code-card {
  position: relative;
  z-index: 2;
  width: 89%;
  margin: 0;
  overflow: hidden;
  color: #eae4d9;
  background: #14130f;
  border: 1px solid rgba(244, 239, 229, 0.14);
  border-radius: 20px;
  box-shadow:
    0 52px 84px -46px rgba(0, 0, 0, 0.76),
    0 18px 36px -26px rgba(0, 0, 0, 0.5);
  transform: rotate(-1.6deg);
  transition:
    transform 0.65s var(--ease-out),
    box-shadow 0.65s var(--ease-out);
}

.hero__art:hover .code-card {
  box-shadow:
    0 62px 92px -46px rgba(0, 0, 0, 0.8),
    0 22px 42px -26px rgba(0, 0, 0, 0.55);
  transform: rotate(0deg) translateY(-4px);
}

.code-card__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.025);
  border-bottom: 1px solid rgba(244, 239, 229, 0.08);
}

.code-card__dots {
  display: flex;
  gap: 6px;
}

.code-card__dots i {
  width: 7px;
  height: 7px;
  background: #3c3a34;
  border-radius: 50%;
}

.code-card__dots i:nth-child(1) {
  background: #e57a64;
}

.code-card__dots i:nth-child(2) {
  background: #e8bc61;
}

.code-card__dots i:nth-child(3) {
  background: #68bf7f;
}

.code-card__file {
  color: rgba(244, 239, 229, 0.56);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.02em;
}

.code-card__branch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  color: rgba(244, 239, 229, 0.42);
  font-family: var(--font-mono);
  font-size: 0.57rem;
  letter-spacing: 0.06em;
}

.code-card__branch i {
  width: 5px;
  height: 5px;
  background: #8fcf9b;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(143, 207, 155, 0.13);
}

.code-card__code {
  display: block;
  padding: 22px 20px 20px;
  overflow-x: auto;
  color: #eae4d9;
  font-family: var(--font-mono);
  font-size: clamp(8px, 2.55vw, 12.5px);
  line-height: 1.95;
  scrollbar-width: none;
}

.code-card__code::-webkit-scrollbar {
  display: none;
}

.code-line {
  display: block;
  white-space: pre;
}

.code-line--indent {
  padding-left: 1.6em;
}

.tok-key {
  color: #99a8ff;
}

.tok-prop {
  color: #efc58e;
}

.tok-str {
  color: #d5ef82;
}

.tok-punc {
  color: #aaa397;
}

.code-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 18px;
  color: rgba(244, 239, 229, 0.36);
  font-family: var(--font-mono);
  font-size: 0.55rem;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  border-top: 1px solid rgba(244, 239, 229, 0.08);
}

.code-card__signal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(213, 239, 130, 0.8);
}

.code-card__signal i {
  width: 5px;
  height: 5px;
  background: #d5ef82;
  border-radius: 50%;
}

.float-card {
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-md);
}

.float-card--status {
  top: 2px;
  right: 0;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 16px;
  animation: floatY 7s ease-in-out infinite;
}

.status-dot {
  width: 7px;
  height: 7px;
  background: #4f8a6b;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(79, 138, 107, 0.15);
}

.status-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.status-copy strong {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.status-copy small {
  margin-top: 3px;
  color: var(--muted);
  font-size: 0.6rem;
}

.float-card--profile {
  bottom: 0;
  left: -8px;
  gap: 10px;
  padding: 9px 15px 9px 9px;
  border-radius: 999px;
  animation: floatY 7s ease-in-out -3s infinite;
}

.float-card__monogram {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 46px;
  height: 46px;
  color: #f8f3ea;
  font-family: var(--font-display);
  font-size: 0.98rem;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.02em;
  background: linear-gradient(145deg, var(--accent-solid), #1b2fb8);
  border: 2px solid var(--surface);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--line);
}

.float-card__label {
  display: flex;
  flex-direction: column;
  color: var(--ink-soft);
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.35;
}

.float-card__label strong {
  color: var(--ink);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.float-card__label small {
  margin-top: 3px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

@keyframes floatY {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

/* ---------- Responsive ---------- */

@media (max-width: 980px) {
  .hero {
    min-height: auto;
    padding-block: clamp(38px, 6vw, 58px) clamp(64px, 9vw, 92px);
  }

  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(44px, 7vw, 64px);
  }

  .hero__copy {
    max-width: 660px;
  }

  .hero__title {
    font-size: clamp(2.3rem, 6.4vw, 3.4rem);
  }

  .hero__desc {
    max-width: 38em;
  }

  .hero__art {
    justify-self: center;
    max-width: 480px;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: 28px;
  }

  .hero__eyebrow {
    margin-bottom: 22px;
  }

  .hero__desc {
    margin-top: 22px;
    font-size: 0.94rem;
    line-height: 1.9;
  }

  .hero__actions {
    gap: 10px;
    margin-top: 28px;
  }

  .hero__actions .el-button {
    height: 48px;
    padding-inline: 18px;
    font-size: 0.85rem;
  }

  .hero__socials {
    gap: 14px;
    margin-top: 26px;
  }

  .hero__art {
    max-width: 420px;
    padding-top: 18px;
    padding-bottom: 34px;
  }

  .code-card {
    width: 94%;
    border-radius: 18px;
  }

  .code-card__bar {
    padding: 12px 14px;
  }

  .code-card__code {
    padding: 18px 15px 16px;
  }

  .code-card__foot {
    padding: 9px 14px;
  }

  .hero__backdrop {
    top: 18px;
    width: 52%;
    height: 58%;
    border-radius: 24px;
  }

  .hero__dots {
    left: -8px;
    width: 100px;
    height: 100px;
    background-size: 12px 12px;
  }

  .float-card--status {
    right: -2px;
    padding: 8px 11px;
  }

  .float-card--profile {
    bottom: -2px;
    left: -4px;
    gap: 8px;
    padding: 7px 13px 7px 7px;
  }

  .float-card__monogram {
    width: 40px;
    height: 40px;
    font-size: 0.86rem;
  }
}

@media (max-width: 360px) {
  .hero__title {
    font-size: 2rem;
  }

  .status-copy small {
    display: none;
  }

  .float-card--status {
    padding: 8px 11px;
  }
}
</style>
