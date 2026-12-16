<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import {
  ArrowLeft,
  Check,
  Delete,
  Hide,
  Lock,
  Refresh,
  SwitchButton,
} from '@element-plus/icons-vue'

import BrandMark from '../components/BrandMark.vue'
import { profile } from '../data/profile'
import {
  deleteMessage,
  fetchAdminMessages,
  fetchCurrentUser,
  loginAdmin,
  logoutAdmin,
  updateMessageStatus,
} from '../api/guestbook'

const user = ref(null)
const checking = ref(true)
const loginFormRef = ref(null)
const loginLoading = ref(false)
const loginError = ref('')

const loginForm = reactive({
  username: '',
  password: '',
})

const loginRules = {
  username: [{ required: true, message: '请输入管理员账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const filter = ref('all')
const messages = ref([])
const loadingMessages = ref(false)
const loadError = ref('')
const actionId = ref(null)

const counts = reactive({
  all: 0,
  pending: 0,
  approved: 0,
  hidden: 0,
})

const stats = [
  { key: 'all', label: '全部留言', note: '含待审核与已隐藏' },
  { key: 'pending', label: '待审核', note: '等待处理' },
  { key: 'approved', label: '已展示', note: '首页可见' },
  { key: 'hidden', label: '已隐藏', note: '首页不显示' },
]

const filterOptions = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待审核' },
  { value: 'approved', label: '已展示' },
  { value: 'hidden', label: '已隐藏' },
]

const statusMeta = {
  pending: { label: '待审核' },
  approved: { label: '已展示' },
  hidden: { label: '已隐藏' },
}

const emptyMessage = computed(() => {
  if (filter.value === 'pending') return '没有待审核的留言。'
  if (filter.value === 'approved') return '还没有已展示的留言。'
  if (filter.value === 'hidden') return '没有已隐藏的留言。'
  return '还没有收到留言。'
})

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
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
}

function initialOf(name) {
  return Array.from((name || '').trim())[0] || '访'
}

function resetCounts() {
  counts.all = 0
  counts.pending = 0
  counts.approved = 0
  counts.hidden = 0
}

function handleSessionExpired() {
  messageRequestSeq += 1
  user.value = null
  messages.value = []
  resetCounts()
  filter.value = 'all'
  actionId.value = null
  loadError.value = ''
  loadingMessages.value = false
  ElMessage.warning('登录已过期，请重新登录')
}

let messageRequestSeq = 0

async function refreshMessages() {
  if (!user.value) return

  const seq = ++messageRequestSeq
  loadingMessages.value = true
  loadError.value = ''

  try {
    const data = await fetchAdminMessages(filter.value)
    if (seq !== messageRequestSeq) return
    messages.value = data.messages
    Object.assign(counts, data.counts)
  } catch (error) {
    if (seq !== messageRequestSeq) return
    if (error.status === 401) {
      handleSessionExpired()
      return
    }
    loadError.value = error.message || '留言加载失败，请稍后再试'
  } finally {
    if (seq === messageRequestSeq) {
      loadingMessages.value = false
    }
  }
}

async function handleLogin() {
  if (loginLoading.value || !loginFormRef.value) return

  const valid = await loginFormRef.value.validate().catch(() => false)
  if (!valid) return

  loginLoading.value = true
  loginError.value = ''

  try {
    user.value = await loginAdmin({
      username: loginForm.username.trim(),
      password: loginForm.password,
    })
    loginForm.password = ''
    filter.value = 'all'
    await refreshMessages()
  } catch (error) {
    loginError.value = error.message || '登录失败，请稍后再试'
  } finally {
    loginLoading.value = false
  }
}

async function handleLogout() {
  try {
    await logoutAdmin()
  } catch {
    // 无论请求是否成功，前端的登录态都要清掉
  }

  messageRequestSeq += 1
  user.value = null
  messages.value = []
  resetCounts()
  filter.value = 'all'
  loginError.value = ''
  loginForm.password = ''
  actionId.value = null
  loadError.value = ''
  loadingMessages.value = false
  ElMessage.success('已退出登录')
}

function setFilter(value) {
  if (filter.value === value) return
  filter.value = value
  refreshMessages()
}

async function changeStatus(message, status) {
  if (actionId.value !== null) return

  actionId.value = message.id
  try {
    await updateMessageStatus(message.id, status)
    const tips = {
      approved: '留言已通过，会展示在首页留言板',
      hidden: '留言已隐藏',
      pending: '留言已移回待审核',
    }
    ElMessage.success(tips[status] || '状态已更新')
    await refreshMessages()
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired()
    } else {
      ElMessage.error(error.message || '操作失败，请稍后再试')
    }
  } finally {
    actionId.value = null
  }
}

async function confirmDelete(message) {
  if (actionId.value !== null) return

  try {
    await ElMessageBox.confirm(
      `确定删除「${message.authorName}」的这条留言吗？删除后无法恢复。`,
      '删除留言',
      {
        type: 'warning',
        confirmButtonText: '删除',
        cancelButtonText: '取消',
        distinguishCancelAndClose: true,
      },
    )
  } catch {
    return
  }

  actionId.value = message.id
  try {
    await deleteMessage(message.id)
    ElMessage.success('留言已删除')
    await refreshMessages()
  } catch (error) {
    if (error.status === 401) {
      handleSessionExpired()
    } else {
      ElMessage.error(error.message || '删除失败，请稍后再试')
    }
  } finally {
    actionId.value = null
  }
}

onMounted(async () => {
  try {
    user.value = await fetchCurrentUser()
  } catch (error) {
    if (error.status !== 401) {
      loginError.value = error.message || '无法连接后端服务，请稍后再试'
    }
  } finally {
    checking.value = false
  }

  if (user.value) {
    await refreshMessages()
  }
})
</script>

<template>
  <div class="admin-page">
    <a class="skip-link" href="#admin-main">跳到主要内容</a>

    <header class="admin-topbar">
      <div class="admin-topbar__inner">
        <RouterLink to="/" class="admin-brand" :aria-label="`${profile.name} · 返回网站`">
          <span class="admin-brand__mark"><BrandMark /></span>
          <span class="admin-brand__text">
            <strong>{{ profile.name }}</strong>
            <small>Guestbook admin</small>
          </span>
        </RouterLink>

        <div class="admin-topbar__right">
          <RouterLink to="/" class="admin-topbar__back">
            <ArrowLeft />
            返回网站
          </RouterLink>

          <template v-if="user">
            <span class="admin-user">
              <strong>{{ user.displayName || user.username }}</strong>
              <small>{{ user.roleName }}</small>
            </span>
            <ElButton class="btn-outline admin-logout" @click="handleLogout">
              <SwitchButton />
              退出
            </ElButton>
          </template>
        </div>
      </div>
    </header>

    <main id="admin-main" class="admin-main" tabindex="-1">
      <div v-if="checking" class="admin-checking" role="status">正在检查登录状态…</div>

      <section v-else-if="!user" class="admin-login" aria-label="管理员登录">
        <div class="admin-login__intro">
          <p class="admin-eyebrow">Admin / 管理后台</p>
          <h1>留言管理</h1>
          <p class="admin-login__lead">
            这里是简历网站的留言管理后台。审核通过的留言会展示在首页留言板里。
          </p>

          <ul class="admin-login__points">
            <li>
              <span>01</span>
              游客无需登录，可以直接在首页留下称呼和留言
            </li>
            <li>
              <span>02</span>
              新留言默认是「待审核」，不会立即公开
            </li>
            <li>
              <span>03</span>
              管理员可以审核、隐藏或删除；游客邮箱不会公开
            </li>
          </ul>

          <RouterLink to="/" class="admin-back-link">
            <ArrowLeft />
            返回个人网站
          </RouterLink>
        </div>

        <div class="admin-login__card">
          <div class="admin-login__card-head">
            <span class="admin-login__lock" aria-hidden="true"><Lock /></span>
            <div>
              <p class="admin-eyebrow">Sign in</p>
              <h2>管理员登录</h2>
            </div>
          </div>

          <ElForm
            ref="loginFormRef"
            :model="loginForm"
            :rules="loginRules"
            label-position="top"
            hide-required-asterisk
            class="admin-login__form"
            @submit.prevent="handleLogin"
          >
            <ElFormItem label="账号" prop="username">
              <ElInput
                v-model="loginForm.username"
                size="large"
                autocomplete="username"
                placeholder="请输入管理员账号"
                aria-label="管理员账号"
              />
            </ElFormItem>

            <ElFormItem label="密码" prop="password">
              <ElInput
                v-model="loginForm.password"
                size="large"
                type="password"
                show-password
                autocomplete="current-password"
                placeholder="请输入密码"
                aria-label="管理员密码"
              />
            </ElFormItem>

            <p v-if="loginError" class="admin-login__error" role="alert">{{ loginError }}</p>

            <ElButton
              native-type="submit"
              class="btn-main admin-login__submit"
              :loading="loginLoading"
            >
              登录
            </ElButton>
          </ElForm>

          <p class="admin-login__hint">
            仅管理员可进入。游客无需登录，可以直接在首页的留言板留言。
          </p>
        </div>
      </section>

      <div v-else class="admin-dashboard">
        <div class="admin-head">
          <div>
            <p class="admin-eyebrow">Guestbook moderation</p>
            <h1 class="admin-title">留言管理</h1>
            <p class="admin-head__lead">
              游客留言默认待审核，审核通过后才会出现在首页留言板；邮箱只在后台可见。
            </p>
          </div>

          <ElButton
            class="btn-outline admin-refresh"
            :loading="loadingMessages"
            @click="refreshMessages"
          >
            <Refresh />
            刷新
          </ElButton>
        </div>

        <div class="admin-stats" aria-label="留言统计">
          <div v-for="stat in stats" :key="stat.key" class="admin-stat">
            <span class="admin-stat__label">{{ stat.label }}</span>
            <strong>{{ counts[stat.key] }}</strong>
            <small>{{ stat.note }}</small>
          </div>
        </div>

        <p class="admin-role-note">
          <span class="admin-role-chip admin-role-chip--admin">管理员</span>
          审核、隐藏、删除留言；
          <span class="admin-role-chip admin-role-chip--guest">游客</span>
          无需登录，浏览已公开留言并提交新留言。
        </p>

        <div class="admin-toolbar">
          <div class="admin-filters" role="group" aria-label="按状态筛选留言">
            <button
              v-for="option in filterOptions"
              :key="option.value"
              type="button"
              class="admin-filter"
              :class="{ 'is-active': filter === option.value }"
              :aria-pressed="filter === option.value"
              @click="setFilter(option.value)"
            >
              {{ option.label }}
              <span class="admin-filter__count">{{ counts[option.value] }}</span>
            </button>
          </div>
        </div>

        <div
          class="admin-list"
          aria-live="polite"
          :aria-busy="loadingMessages ? 'true' : 'false'"
        >
          <div v-if="loadingMessages" class="admin-loading" role="status">
            <span aria-hidden="true" class="admin-spinner"></span>
            正在加载留言…
          </div>

          <div v-else-if="loadError" class="admin-load-error" role="alert">
            <p>{{ loadError }}</p>
            <ElButton class="btn-outline" @click="refreshMessages">
              <Refresh />
              重试
            </ElButton>
          </div>

          <div v-else-if="!messages.length" class="admin-empty">
            <span class="admin-empty__mark" aria-hidden="true">“</span>
            <p>{{ emptyMessage }}</p>
            <small>游客在首页提交的留言会出现在这里，等待审核。</small>
          </div>

          <div v-else class="admin-messages">
            <article
              v-for="message in messages"
              :key="message.id"
              class="admin-message"
              :class="`admin-message--${message.status}`"
            >
              <header class="admin-message__head">
                <div class="admin-message__who">
                  <span class="admin-message__avatar" aria-hidden="true">
                    {{ initialOf(message.authorName) }}
                  </span>
                  <div class="admin-message__meta">
                    <div class="admin-message__name-row">
                      <strong>{{ message.authorName }}</strong>
                      <span
                        class="admin-role-chip"
                        :class="
                          message.roleCode === 'admin'
                            ? 'admin-role-chip--admin'
                            : 'admin-role-chip--guest'
                        "
                      >
                        {{ message.roleName }}
                      </span>
                      <span class="admin-message__id">#{{ message.id }}</span>
                    </div>
                    <div class="admin-message__sub">
                      <time :datetime="message.createdAt">{{ formatDate(message.createdAt) }}</time>
                      <template v-if="message.authorEmail">
                        <span aria-hidden="true">·</span>
                        <a :href="`mailto:${message.authorEmail}`">{{ message.authorEmail }}</a>
                      </template>
                      <template v-else>
                        <span aria-hidden="true">·</span>
                        <span>未留邮箱</span>
                      </template>
                    </div>
                  </div>
                </div>

                <span class="admin-status" :class="`admin-status--${message.status}`">
                  {{ statusMeta[message.status]?.label || message.status }}
                </span>
              </header>

              <p class="admin-message__content">{{ message.content }}</p>

              <footer class="admin-message__actions">
                <ElButton
                  v-if="message.status !== 'approved'"
                  class="btn-main admin-action"
                  :loading="actionId === message.id"
                  :disabled="actionId !== null && actionId !== message.id"
                  @click="changeStatus(message, 'approved')"
                >
                  <Check />
                  {{ message.status === 'hidden' ? '重新展示' : '通过并展示' }}
                </ElButton>

                <ElButton
                  v-if="message.status !== 'hidden'"
                  class="btn-outline admin-action"
                  :loading="actionId === message.id"
                  :disabled="actionId !== null && actionId !== message.id"
                  @click="changeStatus(message, 'hidden')"
                >
                  <Hide />
                  隐藏
                </ElButton>

                <ElButton
                  v-if="message.status !== 'pending'"
                  class="btn-outline admin-action"
                  :loading="actionId === message.id"
                  :disabled="actionId !== null && actionId !== message.id"
                  @click="changeStatus(message, 'pending')"
                >
                  移回待审核
                </ElButton>

                <ElButton
                  class="btn-outline admin-action admin-action--danger"
                  :loading="actionId === message.id"
                  :disabled="actionId !== null && actionId !== message.id"
                  @click="confirmDelete(message)"
                >
                  <Delete />
                  删除
                </ElButton>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-page {
  --admin-warning-bg: #f6ead5;
  --admin-warning-ink: #7a4b0f;
  --admin-error: #b42318;
  --admin-danger: #b42318;
  min-height: 100vh;
  color: var(--ink);
  background: var(--bg);
}

:global(html.dark) .admin-page {
  --admin-warning-bg: rgba(232, 177, 131, 0.16);
  --admin-warning-ink: #f0c48f;
  --admin-error: #ff9b8f;
  --admin-danger: #ff9b8f;
}

.admin-topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--header-bg-scrolled);
  border-bottom: 1px solid var(--header-border);
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
}

.admin-topbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  width: 100%;
  max-width: 1120px;
  height: 72px;
  padding-inline: var(--gutter);
  margin: 0 auto;
}

.admin-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  border-radius: 10px;
}

.admin-brand__mark {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  color: var(--accent-solid);
}

.admin-brand__text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 1;
}

.admin-brand__text strong {
  color: var(--ink);
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.admin-brand__text small {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.54rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.admin-topbar__right {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.admin-topbar__back,
.admin-back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink-soft);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
  transition: color 0.2s ease;
}

.admin-topbar__back:hover,
.admin-back-link:hover {
  color: var(--accent);
}

.admin-topbar__back svg,
.admin-back-link svg {
  width: 0.85rem;
  height: 0.85rem;
}

.admin-user {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  padding-left: 6px;
  line-height: 1.15;
}

.admin-user strong {
  color: var(--ink);
  font-size: 0.78rem;
  font-weight: 700;
}

.admin-user small {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.06em;
}

.admin-page .admin-logout.el-button {
  height: 38px;
  padding-inline: 14px;
  font-size: 0.76rem;
}

.admin-main {
  width: 100%;
  max-width: 1120px;
  padding: clamp(32px, 5vw, 56px) var(--gutter) 72px;
  margin: 0 auto;
}

.admin-main:focus {
  outline: none;
}

.admin-checking {
  padding: 120px 0;
  color: var(--muted);
  font-size: 0.88rem;
  text-align: center;
}

.admin-eyebrow {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  line-height: 1.5;
  text-transform: uppercase;
}

/* ---------- login ---------- */

.admin-login {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(340px, 410px);
  gap: clamp(40px, 7vw, 96px);
  align-items: center;
  min-height: calc(100vh - 72px - 128px);
}

.admin-login__intro h1 {
  margin-top: 14px;
  color: var(--ink);
  font-size: clamp(2.8rem, 5vw, 4.6rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.admin-login__lead {
  max-width: 31em;
  margin-top: 20px;
  color: var(--ink-soft);
  font-size: 0.95rem;
  line-height: 1.9;
}

.admin-login__points {
  max-width: 31em;
  margin-top: 28px;
  border-top: 1px solid var(--line);
}

.admin-login__points li {
  display: flex;
  gap: 12px;
  padding: 13px 0;
  color: var(--ink-soft);
  font-size: 0.83rem;
  line-height: 1.7;
  border-bottom: 1px solid var(--line);
}

.admin-login__points span {
  flex-shrink: 0;
  padding-top: 2px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
}

.admin-back-link {
  margin-top: 28px;
}

.admin-login__card {
  padding: clamp(26px, 3.4vw, 36px);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.admin-login__card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.admin-login__lock {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 42px;
  height: 42px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 13px;
}

.admin-login__lock svg {
  width: 1.1rem;
  height: 1.1rem;
}

.admin-login__card h2 {
  margin-top: 3px;
  color: var(--ink);
  font-size: 1.36rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.03em;
}

.admin-login__form :deep(.el-form-item) {
  margin-bottom: 16px;
}

.admin-login__form :deep(.el-form-item__label) {
  height: auto;
  padding: 0;
  margin-bottom: 5px;
  color: var(--ink-soft);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.6;
}

.admin-login__form :deep(.el-input__wrapper) {
  min-height: 46px;
  background: var(--surface-strong);
  border-radius: 12px;
  box-shadow: 0 0 0 1px var(--line) inset;
}

.admin-login__form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--accent) inset;
}

.admin-login__form :deep(.el-input__inner) {
  color: var(--ink);
  font-size: 0.9rem;
}

.admin-login__form :deep(.el-input__inner::placeholder) {
  color: var(--faint);
}

.admin-login__form :deep(.el-form-item__error) {
  padding-top: 3px;
  color: var(--admin-error);
  font-size: 0.7rem;
}

.admin-login__error {
  padding: 10px 12px;
  margin-bottom: 12px;
  color: var(--admin-error);
  font-size: 0.77rem;
  line-height: 1.6;
  background: color-mix(in srgb, var(--admin-error) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--admin-error) 22%, transparent);
  border-radius: 10px;
}

.admin-login__submit {
  width: 100%;
  height: 48px;
  margin-top: 4px;
}

.admin-login__hint {
  padding-top: 16px;
  margin-top: 20px;
  color: var(--muted);
  font-size: 0.71rem;
  line-height: 1.7;
  border-top: 1px solid var(--line);
}

/* ---------- dashboard ---------- */

.admin-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px 24px;
  margin-bottom: 24px;
}

.admin-title {
  margin-top: 10px;
  color: var(--ink);
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.045em;
}

.admin-head__lead {
  max-width: 44em;
  margin-top: 12px;
  color: var(--ink-soft);
  font-size: 0.88rem;
  line-height: 1.8;
}

.admin-page .admin-refresh.el-button {
  flex-shrink: 0;
  height: 40px;
  padding-inline: 16px;
  font-size: 0.78rem;
}

.admin-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.admin-stat {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding: 18px 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 20px;
}

.admin-stat__label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1.5;
}

.admin-stat strong {
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 2.45rem;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.02em;
}

.admin-stat small {
  color: var(--muted);
  font-size: 0.65rem;
  line-height: 1.5;
}

.admin-role-note {
  padding: 13px 17px;
  margin-top: 14px;
  color: var(--ink-soft);
  font-size: 0.76rem;
  line-height: 1.9;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
}

.admin-role-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-size: 0.6rem;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
  border-radius: 999px;
}

.admin-role-chip--admin {
  color: var(--bg);
  background: var(--ink);
}

.admin-role-chip--guest {
  color: var(--accent-ink);
  background: var(--accent-soft);
}

.admin-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 26px 0 14px;
}

.admin-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 16px;
}

.admin-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  color: var(--ink-soft);
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1;
  background: transparent;
  border-radius: 12px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.admin-filter:hover {
  color: var(--ink);
  background: var(--bg-soft);
}

.admin-filter:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.admin-filter.is-active {
  color: var(--bg);
  background: var(--ink);
}

.admin-filter__count {
  color: inherit;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  opacity: 0.65;
}

.admin-list {
  min-height: 200px;
}

.admin-loading,
.admin-load-error,
.admin-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 240px;
  padding: 32px 20px;
  color: var(--muted);
  font-size: 0.83rem;
  line-height: 1.8;
  text-align: center;
  background: var(--surface);
  border: 1px dashed var(--line-strong);
  border-radius: 22px;
}

.admin-loading {
  flex-direction: row;
  gap: 10px;
}

.admin-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid var(--line);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: admin-spin 0.8s linear infinite;
}

@keyframes admin-spin {
  to {
    transform: rotate(360deg);
  }
}

.admin-load-error {
  gap: 14px;
}

.admin-load-error p {
  color: var(--admin-error);
}

.admin-empty__mark {
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 3.4rem;
  font-style: italic;
  line-height: 0.7;
}

.admin-empty p {
  margin-top: 8px;
  color: var(--ink);
  font-weight: 600;
}

.admin-empty small {
  margin-top: 4px;
  color: var(--muted);
  font-size: 0.74rem;
}

.admin-messages {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.admin-message {
  padding: 20px 22px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-left-width: 3px;
  border-radius: 20px;
}

.admin-message--pending {
  border-left-color: #d99852;
}

.admin-message--approved {
  border-left-color: var(--accent);
}

.admin-message--hidden {
  border-left-color: var(--line-strong);
}

.admin-message__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px 16px;
}

.admin-message__who {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  min-width: 0;
}

.admin-message__avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  color: var(--accent-ink);
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-style: italic;
  line-height: 1;
  background: var(--accent-soft);
  border-radius: 50%;
}

.admin-message__meta {
  min-width: 0;
}

.admin-message__name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 8px;
}

.admin-message__name-row strong {
  color: var(--ink);
  font-size: 0.93rem;
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.admin-message__id {
  color: var(--faint);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.04em;
}

.admin-message__sub {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 7px;
  margin-top: 4px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  line-height: 1.7;
}

.admin-message__sub a {
  color: var(--ink-soft);
  overflow-wrap: anywhere;
  transition: color 0.2s ease;
}

.admin-message__sub a:hover {
  color: var(--accent);
}

.admin-status {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  padding: 4px 10px;
  font-size: 0.64rem;
  font-weight: 600;
  line-height: 1.6;
  white-space: nowrap;
  border-radius: 999px;
}

.admin-status--pending {
  color: var(--admin-warning-ink);
  background: var(--admin-warning-bg);
}

.admin-status--approved {
  color: var(--accent-ink);
  background: var(--accent-soft);
}

.admin-status--hidden {
  color: var(--muted);
  background: var(--bg-soft);
}

.admin-message__content {
  margin: 14px 0 16px;
  color: var(--ink-soft);
  font-size: 0.9rem;
  line-height: 1.9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.admin-message__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--line);
}

.admin-page .admin-action.el-button {
  height: 38px;
  padding-inline: 14px;
  font-size: 0.76rem;
}

.admin-page .admin-action.el-button.admin-action--danger {
  --el-button-text-color: var(--admin-danger);
  --el-button-border-color: color-mix(in srgb, var(--admin-danger) 32%, transparent);
  --el-button-hover-bg-color: var(--admin-danger);
  --el-button-hover-border-color: var(--admin-danger);
  --el-button-hover-text-color: #fff;
  --el-button-active-bg-color: var(--admin-danger);
  --el-button-active-border-color: var(--admin-danger);
  --el-button-active-text-color: #fff;
}

@media (max-width: 960px) {
  .admin-login {
    grid-template-columns: 1fr;
    gap: 36px;
    align-items: start;
    min-height: 0;
  }

  .admin-login__intro h1 {
    font-size: clamp(2.5rem, 7vw, 4rem);
  }
}

@media (max-width: 820px) {
  .admin-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .admin-topbar__inner {
    height: 64px;
  }

  .admin-page .admin-logout.el-button {
    padding-inline: 11px;
    font-size: 0.72rem;
  }

  .admin-user {
    display: none;
  }

  .admin-topbar__back {
    display: none;
  }

  .admin-main {
    padding-top: 26px;
    padding-bottom: 48px;
  }

  .admin-login__intro h1 {
    font-size: clamp(2.3rem, 10vw, 3rem);
  }

  .admin-login__card {
    padding: 22px;
    border-radius: 22px;
  }

  .admin-head {
    align-items: flex-start;
  }

  .admin-title {
    font-size: 2.2rem;
  }

  .admin-message {
    padding: 16px;
    border-radius: 18px;
  }

  .admin-message__head {
    gap: 8px 12px;
  }

  .admin-status {
    margin-left: 51px;
  }

  .admin-message__content {
    margin: 12px 0 14px;
    font-size: 0.88rem;
  }

  .admin-page .admin-action.el-button {
    height: 36px;
    padding-inline: 12px;
    font-size: 0.72rem;
  }
}

@media (max-width: 360px) {
  .admin-filters {
    border-radius: 14px;
  }

  .admin-filter {
    padding: 0 9px;
    font-size: 0.72rem;
  }

  .admin-stats {
    gap: 8px;
  }

  .admin-stat {
    padding: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .admin-spinner {
    animation: none;
  }
}
</style>
