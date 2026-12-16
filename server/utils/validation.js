import { MESSAGE_LIMITS, MESSAGE_STATUSES } from '../constants.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function cleanLine(value) {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim()
}

function cleanMultiline(value) {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
}

function pickString(value) {
  return typeof value === 'string' ? value : ''
}

/**
 * 校验游客提交的留言。
 * 返回 { value } 或 { error }。
 */
export function validateMessagePayload(body) {
  const input = body && typeof body === 'object' ? body : {}

  if (input.name !== undefined && typeof input.name !== 'string') {
    return { error: '称呼格式不正确' }
  }
  if (input.email !== undefined && input.email !== null && typeof input.email !== 'string') {
    return { error: '邮箱格式不正确' }
  }
  if (input.content !== undefined && typeof input.content !== 'string') {
    return { error: '留言内容格式不正确' }
  }

  const name = cleanLine(pickString(input.name)).normalize('NFC')
  const email = cleanLine(pickString(input.email)).toLowerCase()
  const content = cleanMultiline(pickString(input.content)).normalize('NFC')

  if (!name) return { error: '请填写称呼' }
  if (name.length > MESSAGE_LIMITS.name) {
    return { error: `称呼最多 ${MESSAGE_LIMITS.name} 个字` }
  }

  if (email) {
    if (email.length > MESSAGE_LIMITS.email) {
      return { error: `邮箱最多 ${MESSAGE_LIMITS.email} 个字符` }
    }
    if (!EMAIL_PATTERN.test(email)) return { error: '邮箱格式不正确' }
  }

  if (!content) return { error: '请填写留言内容' }
  if (content.length < 2) return { error: '留言至少写 2 个字' }
  if (content.length > MESSAGE_LIMITS.content) {
    return { error: `留言最多 ${MESSAGE_LIMITS.content} 个字` }
  }

  return {
    value: {
      name,
      email: email || null,
      content,
    },
  }
}

export function validateLoginPayload(body) {
  const input = body && typeof body === 'object' ? body : {}
  const username = pickString(input.username).trim()
  const password = pickString(input.password)

  if (!username || !password) return { error: '请输入账号和密码' }
  if (username.length > 50 || password.length > 200) {
    return { error: '账号或密码格式不正确' }
  }

  return { value: { username, password } }
}

export function isValidStatus(value) {
  return MESSAGE_STATUSES.includes(value)
}

export function parseMessageId(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null
  const id = Number(value)
  if (!Number.isInteger(id) || id < 1) return null
  return id
}
