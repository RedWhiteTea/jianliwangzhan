function isoFromEpochMs(value) {
  const ms = Number(value)
  if (!Number.isFinite(ms)) return null
  return new Date(ms).toISOString()
}

export function serializeUser(row) {
  return {
    id: Number(row.id),
    username: row.username,
    displayName: row.display_name || row.username,
    roleCode: row.role_code,
    roleName: row.role_name || row.role_code,
  }
}

export function serializePublicMessage(row) {
  return {
    id: Number(row.id),
    authorName: row.author_name,
    content: row.content,
    roleCode: row.role_code,
    roleName: row.role_name || row.role_code,
    createdAt: isoFromEpochMs(row.created_at_ms),
  }
}

export function serializeAdminMessage(row) {
  return {
    ...serializePublicMessage(row),
    authorEmail: row.author_email || null,
    status: row.status,
    updatedAt: isoFromEpochMs(row.updated_at_ms),
  }
}
