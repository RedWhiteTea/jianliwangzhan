import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'

import { query } from '../db.js'
import { ROLE_CODES } from '../constants.js'
import { serializePublicMessage } from '../utils/serializers.js'
import { validateMessagePayload } from '../utils/validation.js'

const router = Router()

const createMessageLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({ error: '留言提交得有点频繁，请过几分钟再试。' })
  },
})

// 游客可以浏览已经审核通过的留言
router.get('/', async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT m.id, m.author_name, m.content, m.role_code,
              r.name AS role_name,
              UNIX_TIMESTAMP(m.created_at) * 1000 AS created_at_ms
       FROM gb_messages m
       JOIN gb_roles r ON r.code = m.role_code
       WHERE m.status = 'approved'
       ORDER BY m.created_at DESC, m.id DESC
       LIMIT 100`,
    )
    res.json({ messages: rows.map(serializePublicMessage) })
  } catch (error) {
    next(error)
  }
})

// 游客无需登录即可提交留言；新留言默认 pending，等待管理员审核
router.post('/', createMessageLimiter, async (req, res, next) => {
  try {
    // 隐藏的蜜罐字段，正常用户不会填写
    if (typeof req.body?.website === 'string' && req.body.website.trim()) {
      return res.status(201).json({ message: { id: null, status: 'pending' } })
    }

    const validation = validateMessagePayload(req.body)
    if (validation.error) {
      return res.status(400).json({ error: validation.error })
    }

    const { name, email, content } = validation.value
    const result = await query(
      `INSERT INTO gb_messages (author_name, author_email, content, role_code)
       VALUES (?, ?, ?, ?)`,
      [name, email, content, ROLE_CODES.guest],
    )

    return res.status(201).json({
      message: {
        id: Number(result.insertId),
        status: 'pending',
      },
    })
  } catch (error) {
    return next(error)
  }
})

export default router
