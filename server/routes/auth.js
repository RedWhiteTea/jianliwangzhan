import { Router } from 'express'
import { compare } from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { rateLimit } from 'express-rate-limit'

import { config } from '../config.js'
import { query } from '../db.js'
import { ROLE_CODES } from '../constants.js'
import { optionalAuth, setSessionCookie, clearSessionCookie } from '../middleware/auth.js'
import { serializeUser } from '../utils/serializers.js'
import { validateLoginPayload } from '../utils/validation.js'

const router = Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({ error: '登录尝试有点频繁，请过几分钟再试。' })
  },
})

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const validation = validateLoginPayload(req.body)
    if (validation.error) {
      return res.status(400).json({ error: validation.error })
    }

    const { username, password } = validation.value
    const rows = await query(
      `SELECT u.id, u.username, u.password_hash, u.display_name, u.role_code, r.name AS role_name
       FROM gb_users u
       JOIN gb_roles r ON r.code = u.role_code
       WHERE u.username = ?
       LIMIT 1`,
      [username],
    )

    const user = rows[0]
    const passwordMatches = user ? await compare(password, user.password_hash) : false

    if (!user || !passwordMatches) {
      return res.status(401).json({ error: '账号或密码不正确' })
    }

    if (user.role_code !== ROLE_CODES.admin) {
      return res.status(403).json({ error: '该账号没有管理后台权限' })
    }

    const token = jwt.sign(
      { sub: String(user.id), role: user.role_code },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn },
    )
    setSessionCookie(res, token)

    return res.json({ user: serializeUser(user) })
  } catch (error) {
    return next(error)
  }
})

router.post('/logout', (req, res) => {
  clearSessionCookie(res)
  res.json({ success: true })
})

router.get('/me', optionalAuth, (req, res) => {
  res.json({ user: req.user || null })
})

export default router
