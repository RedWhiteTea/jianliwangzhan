async function request(path, { method = 'GET', body } = {}) {
  const options = {
    method,
    credentials: 'include',
    cache: 'no-store',
    headers: {},
  }

  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json'
    options.body = JSON.stringify(body)
  }

  let response
  try {
    response = await fetch(`/api${path}`, options)
  } catch {
    const error = new Error('网络好像开小差了，请稍后再试')
    error.status = 0
    throw error
  }

  let data = null
  const text = await response.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    const error = new Error(
      data && typeof data.error === 'string' ? data.error : '请求失败，请稍后再试',
    )
    error.status = response.status
    throw error
  }

  return data
}

export async function fetchPublicMessages() {
  const data = await request('/messages')
  return data?.messages ?? []
}

export async function createMessage(payload) {
  return request('/messages', { method: 'POST', body: payload })
}

export async function loginAdmin(payload) {
  const data = await request('/auth/login', { method: 'POST', body: payload })
  return data?.user
}

export async function logoutAdmin() {
  return request('/auth/logout', { method: 'POST' })
}

export async function fetchCurrentUser() {
  const data = await request('/auth/me')
  return data?.user
}

export async function fetchAdminMessages(status = 'all') {
  const data = await request(`/admin/messages?status=${encodeURIComponent(status)}`)
  return {
    messages: data?.messages ?? [],
    counts: data?.counts ?? { all: 0, pending: 0, approved: 0, hidden: 0 },
  }
}

export async function updateMessageStatus(id, status) {
  const data = await request(`/admin/messages/${id}`, {
    method: 'PATCH',
    body: { status },
  })
  return data?.message
}

export async function deleteMessage(id) {
  return request(`/admin/messages/${id}`, { method: 'DELETE' })
}
