<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <svg
    class="brand-mark"
    viewBox="0 0 40 40"
    role="img"
    :aria-label="title || undefined"
    :aria-hidden="title ? undefined : 'true'"
    focusable="false"
  >
    <rect width="40" height="40" rx="12" fill="currentColor" />
    <path
      d="M20 10.5v19M11.8 15.25l16.4 9.5M28.2 15.25l-16.4 9.5"
      fill="none"
      stroke="var(--brand-mark-ink, #f7f2e8)"
      stroke-width="2.6"
      stroke-linecap="round"
    />
  </svg>
</template>

<style scoped>
.brand-mark {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
