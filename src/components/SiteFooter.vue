<script setup>
import { ArrowUp, TopRight } from '@element-plus/icons-vue'

import BrandMark from './BrandMark.vue'
import { navItems, profile } from '../data/profile'
import { scrollToTop } from '../utils/scroll'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner container">
      <div class="site-footer__top">
        <div class="site-footer__brand-col">
          <a
            class="footer-brand"
            href="#top"
            :aria-label="`${profile.name} · 返回顶部`"
            @click.prevent="scrollToTop"
          >
            <span class="footer-brand__mark"><BrandMark /></span>
            <span class="footer-brand__text">
              <strong>{{ profile.name }}</strong>
              <small>{{ profile.nameEn }}</small>
            </span>
          </a>

          <p class="site-footer__note">
            {{ profile.footerNote }}<br />
            {{ profile.role }} · {{ profile.location }}
          </p>

          <span class="site-footer__status">
            <span class="site-footer__status-dot" aria-hidden="true"></span>
            {{ profile.availability }}
          </span>
        </div>

        <nav class="site-footer__nav" aria-label="页脚导航">
          <span class="site-footer__col-title">Explore</span>
          <div class="site-footer__nav-list">
            <a
              v-for="item in navItems"
              :key="item.id"
              class="site-footer__nav-link"
              :href="`#${item.id}`"
            >
              {{ item.label }}
              <small>{{ item.en }}</small>
            </a>
          </div>
        </nav>

        <div class="site-footer__contact">
          <span class="site-footer__col-title">Get in touch</span>
          <a class="site-footer__mail" :href="`mailto:${profile.email}`">
            {{ profile.email }}
          </a>

          <div class="site-footer__socials">
            <a
              v-for="social in profile.socials"
              :key="social.label"
              class="site-footer__social"
              :href="social.href"
              :target="social.external ? '_blank' : undefined"
              :rel="social.external ? 'noopener noreferrer' : undefined"
            >
              {{ social.label }}
              <TopRight v-if="social.external" class="site-footer__social-icon" />
            </a>
          </div>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© {{ currentYear }} {{ profile.name }}. All rights reserved.</p>
        <p class="site-footer__built">Designed & built with Vue 3 + Element Plus</p>
        <button type="button" class="site-footer__top-link" @click="scrollToTop">
          回到顶部
          <ArrowUp />
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  overflow: hidden;
  color: var(--contact-ink);
  background: var(--contact-bg);
  border-top: 1px solid var(--contact-line);
}

.site-footer__inner {
  padding-top: clamp(48px, 6vw, 76px);
  padding-bottom: 24px;
}

.site-footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr) minmax(0, 1fr);
  gap: clamp(30px, 5vw, 80px);
  padding-bottom: clamp(34px, 4vw, 48px);
  border-bottom: 1px solid var(--contact-line);
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  border-radius: 10px;
}

.footer-brand__mark {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  color: var(--contact-ink);
  --brand-mark-ink: var(--accent-solid);
}

.footer-brand__text {
  display: flex;
  flex-direction: column;
  gap: 6px;
  line-height: 1;
}

.footer-brand__text strong {
  color: var(--contact-ink);
  font-size: 1.12rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.footer-brand__text small {
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.site-footer__note {
  max-width: 23em;
  margin-top: 22px;
  color: var(--contact-muted);
  font-size: 0.87rem;
  line-height: 1.9;
}

.site-footer__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--contact-ink);
  font-size: 0.76rem;
  font-weight: 600;
}

.site-footer__status-dot {
  width: 6px;
  height: 6px;
  background: #9ed5ad;
  border-radius: 50%;
  box-shadow: 0 0 0 4px rgba(158, 213, 173, 0.14);
}

.site-footer__col-title {
  display: block;
  margin-bottom: 16px;
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.14em;
  line-height: 1.5;
  text-transform: uppercase;
}

.site-footer__nav-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.site-footer__nav-link {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  width: fit-content;
  color: var(--contact-ink);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.45;
  transition:
    color 0.2s ease,
    padding-left 0.25s var(--ease-out);
}

.site-footer__nav-link:hover {
  padding-left: 4px;
  color: var(--contact-accent);
}

.site-footer__nav-link small {
  color: var(--contact-muted);
  font-family: var(--font-display);
  font-size: 0.84rem;
  font-style: italic;
  font-weight: 400;
}

.site-footer__mail {
  display: inline-block;
  max-width: 100%;
  padding-bottom: 4px;
  color: var(--contact-ink);
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1.6vw, 1.35rem);
  font-style: italic;
  line-height: 1.25;
  word-break: break-word;
  border-bottom: 1px solid var(--contact-line);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.site-footer__mail:hover {
  color: var(--contact-accent);
  border-color: var(--contact-accent);
}

.site-footer__socials {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin-top: 20px;
}

.site-footer__social {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--contact-muted);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.4;
  transition: color 0.2s ease;
}

.site-footer__social:hover {
  color: var(--contact-ink);
}

.site-footer__social-icon {
  width: 0.7rem;
  height: 0.7rem;
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 24px;
  padding-top: 22px;
}

.site-footer__bottom p {
  margin: 0;
  color: var(--contact-muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  line-height: 1.7;
  text-transform: uppercase;
}

.site-footer__built {
  opacity: 0.88;
}

.site-footer__top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--contact-ink);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
  border-radius: 4px;
  transition: color 0.2s ease;
}

.site-footer__top-link:hover {
  color: var(--contact-accent);
}

.site-footer__top-link svg {
  width: 0.8rem;
  height: 0.8rem;
}

@media (max-width: 880px) {
  .site-footer__top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 36px 48px;
  }

  .site-footer__brand-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .site-footer__top {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }

  .site-footer__bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .site-footer__top-link {
    margin-top: 2px;
  }
}
</style>
