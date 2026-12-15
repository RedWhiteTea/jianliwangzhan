<script setup>
defineProps({
  index: {
    type: String,
    default: '',
  },
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  lead: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <header class="section-heading">
    <div class="section-heading__meta">
      <span class="section-heading__index">{{ index }}</span>
      <span class="section-heading__line" aria-hidden="true"></span>
      <span class="section-heading__eyebrow">{{ eyebrow }}</span>
    </div>

    <div class="section-heading__body">
      <h2 class="section-heading__title">{{ title }}</h2>
      <p v-if="lead" class="section-heading__lead">{{ lead }}</p>
    </div>
  </header>
</template>

<style scoped>
.section-heading {
  display: flex;
  flex-direction: column;
  gap: clamp(20px, 2.4vw, 30px);
  margin-bottom: clamp(36px, 5vw, 64px);
}

.section-heading__meta {
  display: flex;
  align-items: center;
  gap: 14px;
}

.section-heading__index {
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-style: italic;
  line-height: 1;
}

.section-heading__line {
  width: 44px;
  height: 1px;
  background: var(--line-strong);
}

.section-heading__eyebrow {
  color: var(--ink-soft);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.01em;
}

.section-heading__body {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: clamp(20px, 5vw, 72px);
  align-items: end;
}

.section-heading__title {
  color: var(--ink);
  font-size: clamp(2.2rem, 4.4vw, 3.75rem);
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: -0.045em;
  white-space: pre-line;
  text-wrap: balance;
}

.section-heading__lead {
  max-width: 34em;
  padding-bottom: 0.35em;
  color: var(--ink-soft);
  font-size: 0.96rem;
  line-height: 1.9;
}

@media (max-width: 880px) {
  .section-heading__body {
    grid-template-columns: 1fr;
    gap: 16px;
    align-items: start;
  }

  .section-heading__lead {
    max-width: 38em;
    padding-bottom: 0;
  }
}

@media (max-width: 560px) {
  .section-heading__title {
    font-size: clamp(1.9rem, 8.9vw, 2.5rem);
  }

  .section-heading__index,
  .section-heading__eyebrow {
    font-size: 1.02rem;
  }
}
</style>
