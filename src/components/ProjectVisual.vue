<script setup>
import { computed } from 'vue'

import websiteCover from '../assets/project-website.jpg'
import contestCover from '../assets/project-contest.jpg'

const props = defineProps({
  variant: {
    type: String,
    default: 'website',
  },
})

const covers = {
  website: websiteCover,
  contest: contestCover,
}

const cover = computed(() => covers[props.variant] || covers.website)
</script>

<template>
  <div class="visual" :class="`visual--${variant}`" aria-hidden="true">
    <template v-if="variant === 'club'">
      <div class="club">
        <span class="club__glow"></span>
        <span class="club__ring"></span>
        <span class="club__dots"></span>

        <div class="club__copy">
          <p class="club__eyebrow">Campus Club / 校图书馆创客社</p>
          <p class="club__title">Host<span>.</span></p>
          <p class="club__tagline">主持 · 策划 · 对接</p>
          <p class="club__sub">Make it heard.</p>
          <span class="club__pill"><i></i>主持部部长</span>
        </div>

        <div class="club__tickets">
          <div class="club-ticket club-ticket--one">
            <span class="club-ticket__num">01 / EVENT</span>
            <strong>读书分享会</strong>
            <small>Read · Share · Connect</small>
          </div>
          <div class="club-ticket club-ticket--two">
            <span class="club-ticket__num">02 / EVENT</span>
            <strong>新生入馆教育</strong>
            <small>Welcome to the library</small>
          </div>
          <div class="club-ticket club-ticket--three">
            <span class="club-ticket__num">03 / TEAM</span>
            <strong>主持培训与排班</strong>
            <small>Host team / since 2023</small>
          </div>
        </div>

        <div class="club__foot">
          <span>2023 — 2025</span>
          <span>Library Makers</span>
        </div>
      </div>
    </template>

    <template v-else>
      <img class="visual__image" :src="cover" alt="" loading="lazy" decoding="async" />
      <span class="visual__edge"></span>
    </template>
  </div>
</template>

<style scoped>
.visual {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9.6;
  overflow: hidden;
  background: var(--panel);
  border-radius: 18px;
  container-type: inline-size;
  isolation: isolate;
}

.visual__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.75s var(--ease-out);
}

.visual--website .visual__image {
  object-position: center top;
}

.visual__edge {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: inherit;
  box-shadow: inset 0 -34px 50px -38px rgba(0, 0, 0, 0.45);
}

/* ================================================================
   Club · 校园活动策划
================================================================ */

.visual--club {
  color: #241e18;
  background: #e9ddca;
}

.club {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.club__glow {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(50% 62% at 84% 26%, rgba(196, 91, 54, 0.34), transparent 68%),
    radial-gradient(46% 60% at 0% 100%, rgba(42, 67, 228, 0.1), transparent 72%);
}

.club__ring {
  position: absolute;
  top: 7.4cqw;
  right: 7cqw;
  width: 38cqw;
  height: 38cqw;
  border: 1px solid rgba(36, 30, 24, 0.2);
  border-radius: 50%;
}

.club__ring::after {
  position: absolute;
  inset: 20%;
  content: '';
  border: 1px dashed rgba(36, 30, 24, 0.22);
  border-radius: 50%;
}

.club__dots {
  position: absolute;
  top: 4.4cqw;
  left: 4.6cqw;
  width: 11cqw;
  height: 11cqw;
  background-image: radial-gradient(rgba(36, 30, 24, 0.32) 1.1px, transparent 1.1px);
  background-size: 1.7cqw 1.7cqw;
  opacity: 0.7;
}

.club__copy {
  position: absolute;
  top: 8.2cqw;
  left: 6.2cqw;
  z-index: 2;
  max-width: 48cqw;
}

.club__eyebrow {
  color: rgba(36, 30, 24, 0.66);
  font-family: var(--font-mono);
  font-size: 0.76cqw;
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-transform: uppercase;
}

.club__title {
  margin-top: 1.2cqw;
  color: #211b15;
  font-family: var(--font-display);
  font-size: 11.6cqw;
  font-style: italic;
  line-height: 0.78;
  letter-spacing: -0.04em;
}

.club__title span {
  color: #c25b36;
}

.club__tagline {
  margin-top: 1.5cqw;
  color: #382f25;
  font-size: 1.65cqw;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.club__sub {
  margin-top: 0.8cqw;
  color: #815d44;
  font-family: var(--font-display);
  font-size: 1.75cqw;
  font-style: italic;
  line-height: 1.2;
}

.club__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55cqw;
  margin-top: 2.1cqw;
  padding: 0.55cqw 1cqw;
  color: #f8f3e8;
  font-size: 0.82cqw;
  font-weight: 600;
  line-height: 1.35;
  background: #211b15;
  border-radius: 999px;
}

.club__pill i {
  width: 0.5cqw;
  height: 0.5cqw;
  background: #e1b57c;
  border-radius: 50%;
}

.club__tickets {
  position: absolute;
  top: 8.4cqw;
  right: 5.2cqw;
  z-index: 3;
  width: 34cqw;
  height: 44cqw;
}

.club-ticket {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 0.32cqw;
  width: 100%;
  padding: 1.05cqw 1.25cqw 1.15cqw;
  border: 1px solid rgba(36, 30, 24, 0.12);
  border-radius: 1.3cqw;
  box-shadow: 0 1.4cqw 3cqw rgba(48, 34, 20, 0.18);
}

.club-ticket__num {
  font-family: var(--font-mono);
  font-size: 0.54cqw;
  letter-spacing: 0.11em;
  line-height: 1.4;
  opacity: 0.62;
}

.club-ticket strong {
  font-size: 1.5cqw;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

.club-ticket small {
  font-family: var(--font-display);
  font-size: 0.9cqw;
  font-style: italic;
  line-height: 1.2;
  opacity: 0.68;
}

.club-ticket--one {
  top: 0;
  left: 1.5cqw;
  width: 88%;
  color: #fbf6ec;
  background: #c25b36;
  transform: rotate(-5deg);
}

.club-ticket--two {
  top: 13.4cqw;
  left: 0;
  width: 93%;
  color: #241e18;
  background: #fbf6ec;
  transform: rotate(3.2deg);
}

.club-ticket--three {
  top: 26.8cqw;
  left: 2.4cqw;
  width: 90%;
  color: #f8f3e8;
  background: #1f1c17;
  transform: rotate(-2deg);
}

.club-ticket--three small {
  color: #c8beb1;
  opacity: 1;
}

.club__foot {
  position: absolute;
  bottom: 4.4cqw;
  left: 6.2cqw;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 1.1cqw;
  color: rgba(36, 30, 24, 0.6);
  font-family: var(--font-mono);
  font-size: 0.55cqw;
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-transform: uppercase;
}

.club__foot span + span::before {
  margin-right: 1.1cqw;
  color: rgba(36, 30, 24, 0.32);
  content: '/';
}

@container (max-width: 340px) {
  .club__tickets {
    right: 4.2cqw;
    width: 35cqw;
  }

  .club-ticket small,
  .club__sub {
    display: none;
  }

  .club-ticket strong {
    font-size: 1.8cqw;
  }

  .club-ticket {
    padding: 1.2cqw 1.3cqw;
  }

  .club-ticket--two {
    top: 13.8cqw;
  }

  .club-ticket--three {
    top: 27.6cqw;
  }
}
</style>
