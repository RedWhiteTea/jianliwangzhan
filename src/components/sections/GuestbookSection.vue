<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ChatDotRound, Lock, Promotion, Refresh } from '@element-plus/icons-vue'

import SectionHeading from '../SectionHeading.vue'
import { sections } from '../../data/profile'
import { createMessage, fetchPublicMessages } from '../../api/guestbook'

const messages = ref([])
const loading = ref(true)
const loadError = ref('')
const submitting = ref(false)
const feedback = ref('')
const feedbackType = ref('success')
const formRef = ref(null)

const form = reactive({
  name: '',
  email: '',
  content: '',
  website: '',
})

function validateName(rule, value, callback) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  if (!trimmed) return callback(new Error('请填写称呼'))
  if (trimmed.length > 30) return callback(new Error('称呼最多 30 个字'))
  return callback()
}

function validateEmail(rule, value, callback) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  if (!trimmed) return callback()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return callback(new Error('邮箱格式不正确'))
  }
  return callback()
}

function validateContent(rule, value, callback) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  if (!trimmed) return callback(new Error('写点内容再提交吧'))
  if (trimmed.length < 2) return callback(new Error('留言至少写 2 个字'))
  if (trimmed.length > 800) return callback(new Error('留言最多 800 个字'))
  return callback()
}

const rules = {
  name: [{ validator: validateName, trigger: 'blur' }],
  email: [{ validator: validateEmail, trigger: 'blur' }],
  content: [{ validator: validateContent, trigger: 'blur' }],
}

const dateFormatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

function formatDate(value) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date)
}

function initialOf(name) {
  return Array.from((name || '').trim())[0] || '访'
}

async function loadMessages() {
  loading.value = true
  loadError.value = ''
  try {
    messages.value = await fetchPublicMessages()
  } catch (error) {
    loadError.value = error.message || '留言暂时加载失败，请稍后再试'
  } finally {
    loading.value = false
  }
}

async function submitMessage() {
  if (submitting.value || !formRef.value) return

  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  feedback.value = ''
  feedbackType.value = 'success'

  try {
    await createMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      content: form.content.trim(),
      website: form.website,
    })
    feedbackType.value = 'success'
    feedback.value = '留言已提交，审核通过后会显示在留言板里。'
    formRef.value.resetFields()
    form.website = ''
  } catch (error) {
    feedbackType.value = 'error'
    feedback.value = error.message || '提交失败，请稍后再试'
  } finally {
    submitting.value = false
  }
}

onMounted(loadMessages)
</script>

<template>
  <section id="guestbook" class="guestbook section section--soft" aria-label="留言板">
    <div class="guestbook__glow" aria-hidden="true"></div>

    <div class="guestbook__inner container">
      <SectionHeading
        v-reveal
        :index="sections.guestbook.index"
        :eyebrow="sections.guestbook.eyebrow"
        :title="sections.guestbook.title"
        :lead="sections.guestbook.lead"
      />

      <div class="guestbook__layout">
        <div class="guestbook-form-card" v-reveal="60">
          <div class="guestbook-card-head">
            <div>
              <p class="guestbook-eyebrow">Leave a note</p>
              <h3 class="guestbook-heading">写一条留言</h3>
            </div>
            <span class="guestbook-role-pill">
              <span class="guestbook-role-pill__dot" aria-hidden="true"></span>
              游客身份
            </span>
          </div>

          <p class="guestbook-hint">
            不需要登录。提交后由管理员审核，通过后会展示在右边的留言板里。
          </p>

          <ElForm
            ref="formRef"
            :model="form"
            :rules="rules"
            label-position="top"
            hide-required-asterisk
            class="guestbook-form"
            @submit.prevent="submitMessage"
          >
            <ElFormItem label="称呼" prop="name">
              <ElInput
                v-model="form.name"
                maxlength="30"
                placeholder="怎么称呼你？"
                autocomplete="name"
                aria-label="称呼"
              />
            </ElFormItem>

            <ElFormItem label="邮箱（选填，不会公开）" prop="email">
              <ElInput
                v-model="form.email"
                type="email"
                maxlength="120"
                placeholder="希望我回复时可以留一个"
                autocomplete="email"
                aria-label="邮箱，选填，不会公开"
              />
            </ElFormItem>

            <ElFormItem label="留言" prop="content">
              <ElInput
                v-model="form.content"
                type="textarea"
                :rows="4"
                resize="none"
                maxlength="800"
                show-word-limit
                placeholder="想聊项目、招聘，或者只是打个招呼都可以。"
                aria-label="留言内容"
              />
            </ElFormItem>

            <div class="guestbook-form__trap" aria-hidden="true">
              <label for="gb-website-hp">Website</label>
              <input
                id="gb-website-hp"
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              />
            </div>

            <p
              v-if="feedback"
              class="guestbook-feedback"
              :class="`guestbook-feedback--${feedbackType}`"
              role="status"
              aria-live="polite"
            >
              {{ feedback }}
            </p>

            <ElButton
              native-type="submit"
              class="btn-main guestbook-submit"
              :loading="submitting"
            >
              <Promotion />
              提交留言
            </ElButton>
          </ElForm>

          <div class="guestbook-form__foot">
            <p>邮箱只用于回复，不会公开显示。</p>
            <RouterLink to="/admin" class="guestbook-admin-link">
              <Lock />
              管理员登录
            </RouterLink>
          </div>
        </div>

        <div class="guestbook-board" v-reveal="100">
          <div class="guestbook-card-head">
            <div>
              <p class="guestbook-eyebrow">Public messages</p>
              <h3 class="guestbook-heading">留言板</h3>
            </div>
            <span class="guestbook-board__count">{{ messages.length }} 条公开留言</span>
          </div>

          <div
            class="guestbook-board__body"
            aria-live="polite"
            :aria-busy="loading ? 'true' : 'false'"
          >
            <div v-if="loading" class="guestbook-skeleton" aria-hidden="true">
              <span v-for="item in 3" :key="item" class="guestbook-skeleton__item"></span>
            </div>
            <span v-if="loading" class="sr-only">正在加载留言</span>

            <div v-else-if="loadError" class="guestbook-state guestbook-state--error" role="alert">
              <p>{{ loadError }}</p>
              <ElButton class="btn-outline btn-small" @click="loadMessages">
                <Refresh />
                重新加载
              </ElButton>
            </div>

            <div v-else-if="!messages.length" class="guestbook-empty">
              <span class="guestbook-empty__icon" aria-hidden="true"><ChatDotRound /></span>
              <p>这里还没有公开留言。</p>
              <small>写下第一条吧，审核通过后它会出现在这里。</small>
            </div>

            <div v-else class="guestbook-list">
              <article v-for="message in messages" :key="message.id" class="guestbook-message">
                <header class="guestbook-message__head">
                  <div class="guestbook-message__who">
                    <span class="guestbook-message__avatar" aria-hidden="true">
                      {{ initialOf(message.authorName) }}
                    </span>
                    <div class="guestbook-message__identity">
                      <span class="guestbook-message__name">{{ message.authorName }}</span>
                      <span class="guestbook-message__role">{{ message.roleName || '游客' }}</span>
                    </div>
                  </div>
                  <time class="guestbook-message__time" :datetime="message.createdAt">
                    {{ formatDate(message.createdAt) }}
                  </time>
                </header>
                <p class="guestbook-message__content">{{ message.content }}</p>
              </article>
            </div>
          </div>

          <div class="guestbook-board__foot">
            <span>审核通过后展示 · 最新在前</span>
            <span>游客可留言</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.guestbook {
  --gb-error: #b42318;
  position: relative;
  overflow: clip;
  isolation: isolate;
}

:global(html.dark) .guestbook {
  --gb-error: #ff9b8f;
}

.guestbook__glow {
  position: absolute;
  top: -32%;
  right: -10%;
  z-index: 0;
  width: min(54vw, 700px);
  aspect-ratio: 1;
  pointer-events: none;
  background: radial-gradient(circle, var(--accent-glow), transparent 66%);
  border-radius: 50%;
  opacity: 0.55;
}

.guestbook__inner {
  position: relative;
  z-index: 1;
}

.guestbook__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: clamp(20px, 3vw, 36px);
  align-items: start;
}

.guestbook-form-card,
.guestbook-board {
  min-width: 0;
  padding: clamp(22px, 2.8vw, 34px);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.guestbook-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}

.guestbook-eyebrow {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  line-height: 1.5;
  text-transform: uppercase;
}

.guestbook-heading {
  margin-top: 4px;
  color: var(--ink);
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.03em;
}

.guestbook-role-pill {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  color: var(--accent-ink);
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  background: var(--accent-soft);
  border: 1px solid transparent;
  border-radius: 999px;
}

.guestbook-role-pill__dot {
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: 50%;
}

.guestbook-hint {
  max-width: 34em;
  margin-bottom: 18px;
  color: var(--muted);
  font-size: 0.83rem;
  line-height: 1.8;
}

/* ---------- form ---------- */

.guestbook-form :deep(.el-form-item) {
  margin-bottom: 14px;
}

.guestbook-form :deep(.el-form-item__label) {
  height: auto;
  padding: 0;
  margin-bottom: 4px;
  color: var(--ink-soft);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.6;
}

.guestbook-form :deep(.el-input__wrapper) {
  min-height: 42px;
  padding: 1px 13px;
  background: var(--surface-strong);
  border-radius: 12px;
  box-shadow: 0 0 0 1px var(--line) inset;
}

.guestbook-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--line-strong) inset;
}

.guestbook-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--accent) inset;
}

.guestbook-form :deep(.el-input__inner) {
  color: var(--ink);
  font-size: 0.88rem;
}

.guestbook-form :deep(.el-input__inner::placeholder),
.guestbook-form :deep(.el-textarea__inner::placeholder) {
  color: var(--faint);
}

.guestbook-form :deep(.el-textarea__inner) {
  min-height: 118px !important;
  padding: 10px 13px;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.88rem;
  line-height: 1.75;
  background: var(--surface-strong);
  border-radius: 12px;
  box-shadow: 0 0 0 1px var(--line) inset;
}

.guestbook-form :deep(.el-textarea__inner:hover) {
  box-shadow: 0 0 0 1px var(--line-strong) inset;
}

.guestbook-form :deep(.el-textarea__inner:focus) {
  box-shadow: 0 0 0 1px var(--accent) inset;
}

.guestbook-form :deep(.el-input__count) {
  right: 10px;
  bottom: 6px;
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  background: transparent;
}

.guestbook-form :deep(.el-form-item__error) {
  padding-top: 3px;
  color: var(--gb-error);
  font-size: 0.7rem;
  line-height: 1.4;
}

.guestbook-form__trap {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.guestbook-feedback {
  margin: 2px 0 12px;
  font-size: 0.78rem;
  line-height: 1.65;
}

.guestbook-feedback--success {
  color: var(--accent-ink);
}

.guestbook-feedback--error {
  color: var(--gb-error);
}

.guestbook-submit {
  width: 100%;
  height: 48px;
  margin-top: 2px;
}

.guestbook-form__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding-top: 16px;
  margin-top: 18px;
  color: var(--muted);
  font-size: 0.72rem;
  line-height: 1.6;
  border-top: 1px solid var(--line);
}

.guestbook-admin-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-soft);
  font-weight: 600;
  transition: color 0.2s ease;
}

.guestbook-admin-link:hover {
  color: var(--accent);
}

.guestbook-admin-link svg {
  width: 0.8rem;
  height: 0.8rem;
}

/* ---------- board ---------- */

.guestbook-board__count {
  flex-shrink: 0;
  padding-top: 5px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  line-height: 1.6;
  white-space: nowrap;
}

.guestbook-board__body {
  min-height: 260px;
}

.guestbook-skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guestbook-skeleton__item {
  display: block;
  height: 96px;
  background: linear-gradient(90deg, var(--bg) 25%, var(--bg-soft) 37%, var(--bg) 63%);
  background-size: 400% 100%;
  border-radius: 16px;
  animation: guestbook-shimmer 1.4s ease infinite;
}

@keyframes guestbook-shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: 0 0;
  }
}

.guestbook-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 24px 20px;
  color: var(--muted);
  font-size: 0.83rem;
  line-height: 1.7;
  background: var(--bg);
  border: 1px dashed var(--line-strong);
  border-radius: 16px;
}

.guestbook-state--error p {
  color: var(--gb-error);
}

.guestbook-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 260px;
  padding: 28px 20px;
  text-align: center;
  background: var(--bg);
  border: 1px dashed var(--line-strong);
  border-radius: 18px;
}

.guestbook-empty__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 14px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 50%;
}

.guestbook-empty__icon svg {
  width: 1.1rem;
  height: 1.1rem;
}

.guestbook-empty p {
  color: var(--ink);
  font-size: 0.92rem;
  font-weight: 600;
  line-height: 1.6;
}

.guestbook-empty small {
  max-width: 22em;
  margin-top: 4px;
  color: var(--muted);
  font-size: 0.77rem;
  line-height: 1.75;
}

.guestbook-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guestbook-message {
  padding: 16px 18px;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 16px;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.guestbook-message:hover {
  background: var(--surface-strong);
  border-color: var(--line-strong);
}

.guestbook-message__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 14px;
  margin-bottom: 10px;
}

.guestbook-message__who {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.guestbook-message__avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 36px;
  height: 36px;
  color: var(--accent-ink);
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-style: italic;
  line-height: 1;
  background: var(--accent-soft);
  border-radius: 50%;
}

.guestbook-message__identity {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-width: 0;
}

.guestbook-message__name {
  color: var(--ink);
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.guestbook-message__role {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  color: var(--muted);
  font-size: 0.6rem;
  font-weight: 600;
  line-height: 1.6;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
}

.guestbook-message__time {
  padding-top: 3px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  line-height: 1.6;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.guestbook-message__content {
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.85;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.guestbook-board__foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 16px;
  padding-top: 14px;
  margin-top: 18px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.08em;
  line-height: 1.6;
  border-top: 1px solid var(--line);
}

@media (prefers-reduced-motion: reduce) {
  .guestbook-skeleton__item {
    animation: none;
  }
}

@media (max-width: 1040px) {
  .guestbook__layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .guestbook-board__body {
    min-height: 0;
  }
}

@media (max-width: 560px) {
  .guestbook-form-card,
  .guestbook-board {
    padding: 20px;
    border-radius: 22px;
  }

  .guestbook-card-head {
    flex-wrap: wrap;
    gap: 10px;
  }

  .guestbook-heading {
    font-size: 1.36rem;
  }

  .guestbook-board__count {
    padding-top: 0;
  }

  .guestbook-message {
    padding: 14px 14px 15px;
  }

  .guestbook-message__head {
    gap: 6px 10px;
  }

  .guestbook-message__time {
    width: 100%;
  }

  .guestbook-form__foot {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
