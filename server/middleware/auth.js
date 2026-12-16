import jwt from 'jsonwebtoken'

import { config } from '../config.js'
import { query } from '../db.js'
import { SESSION_COOKIE_NAME } from '../constants.js'
import { serializeUser } from '../utils/serializers.js'

const baseCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: config.cookieSecure,
  path: '/',
}

export function setSessionCookie(res, token) {
  res.cookie(SESSION_COOKIE_NAME, token, {
    ...baseCookieOptions,
    maxAge: config.sessionMaxAgeMs,
  })
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE_NAME, baseCookieOptions)
}

async function loadSessionUser(req, res) {
  const token = req.cookies?.[SESSION_COOKIE_NAME]
  if (!token) return null

  let payload
  try {
    payload = jwt.verify(token, config.jwtSecret)
  } catch {
    clearSessionCookie(res)
    return null
  }

  const rows = await query(
    `SELECT u.id, u.username, u.display_name, u.role_code, r.name AS role_name
     FROM gb_users u
     JOIN gb_roles r ON r.code = u.role_code
     WHERE u.id = ?
     LIMIT 1`,
    [payload.sub],
  )

  if (!rows.length) {
    clearSessionCookie(res)
    return null
  }

  return serializeUser(rows[0])
}

export async function optionalAuth(req, res, next) {
  try {
    req.user = await loadSessionUser(req, res)
    return next()
  } catch (error) {
    return next(error)
  }
}

export async function requireAuth(req, res, next) {
  try {
    const user = await loadSessionUser(req, res)
    if (!user) {
      return res.status(401).json({ error: '请先登录管理后台' })
    }
    req.user = user
    return next()
  } catch (error) {
    return next(error)
  }
}

export function requireRole(roleCode) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: '请先登录' })
    }
    if (req.user.roleCode !== roleCode) {
      return res.status(403).json({ error: '当前账号没有这个权限' })
    }
    return next()
  }
}
