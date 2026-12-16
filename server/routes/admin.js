import { Router } from 'express'

import { query } from '../db.js'
import { MESSAGE_STATUSES, ROLE_CODES } from '../constants.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { serializeAdminMessage } from '../utils/serializers.js'
import { isValidStatus, parseMessageId } from '../utils/validation.js'

const router = Router()

router.use(requireAuth)
router.use(requireRole(ROLE_CODES.admin))

const adminMessageSelect = `
  SELECT m.id, m.author_name, m.author_email, m.content, m.role_code, m.status,
         r.name AS role_name,
         UNIX_TIMESTAMP(m.created_at) * 1000 AS created_at_ms,
         UNIX_TIMESTAMP(m.updated_at) * 1000 AS updated_at_ms
  FROM gb_messages m
  JOIN gb_roles r ON r.code = m.role_code
`

router.get('/messages', async (req, res, next) => {
  try {
    const requestedStatus = req.query.status ?? 'all'
    if (requestedStatus !== 'all' && !isValidStatus(requestedStatus)) {
      return res.status(400).json({ error: '筛选状态不正确' })
    }

    const countRows = await query(
      'SELECT status, COUNT(*) AS total FROM gb_messages GROUP BY status',
    )
    const counts = { all: 0, pending: 0, approved: 0, hidden: 0 }
    for (const row of countRows) {
      const total = Number(row.total) || 0
      if (MESSAGE_STATUSES.includes(row.status)) {
        counts[row.status] = total
        counts.all += total
      }
    }

    const params = []
    let whereClause = ''
    if (requestedStatus !== 'all') {
      whereClause = 'WHERE m.status = ?'
      params.push(requestedStatus)
    }

    const rows = await query(
      `${adminMessageSelect}
       ${whereClause}
       ORDER BY m.created_at DESC, m.id DESC
       LIMIT 200`,
      params,
    )

    return res.json({
      messages: rows.map(serializeAdminMessage),
      counts,
    })
  } catch (error) {
    return next(error)
  }
})

router.patch('/messages/:id', async (req, res, next) => {
  try {
    const id = parseMessageId(req.params.id)
    if (!id) {
      return res.status(400).json({ error: '留言 ID 不正确' })
    }

    const status = req.body?.status
    if (!isValidStatus(status)) {
      return res.status(400).json({ error: '状态只能是 pending、approved 或 hidden' })
    }

    const result = await query('UPDATE gb_messages SET status = ? WHERE id = ?', [status, id])
    if (!result.affectedRows) {
      return res.status(404).json({ error: '留言不存在' })
    }

    const rows = await query(`${adminMessageSelect} WHERE m.id = ? LIMIT 1`, [id])
    if (!rows.length) {
      return res.status(404).json({ error: '留言不存在' })
    }

    return res.json({ message: serializeAdminMessage(rows[0]) })
  } catch (error) {
    return next(error)
  }
})

router.delete('/messages/:id', async (req, res, next) => {
  try {
    const id = parseMessageId(req.params.id)
    if (!id) {
      return res.status(400).json({ error: '留言 ID 不正确' })
    }

    const result = await query('DELETE FROM gb_messages WHERE id = ?', [id])
    if (!result.affectedRows) {
      return res.status(404).json({ error: '留言不存在' })
    }

    return res.json({ success: true })
  } catch (error) {
    return next(error)
  }
})

export default router
