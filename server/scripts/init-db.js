import fs from 'node:fs/promises'
import path from 'node:path'

import mysql from 'mysql2/promise'
import { hash } from 'bcryptjs'

import { adminSeed, config, rootDir } from '../config.js'
import { ROLE_CODES } from '../constants.js'

const schemaPath = path.join(rootDir, 'server', 'db', 'schema.sql')

async function main() {
  if (!adminSeed.username || !adminSeed.password) {
    throw new Error('缺少 ADMIN_USERNAME / ADMIN_PASSWORD；它们用于创建后台管理员账号')
  }

  const schema = await fs.readFile(schemaPath, 'utf8')
  const connection = await mysql.createConnection({
    ...config.db,
    multipleStatements: true,
    charset: 'utf8mb4',
    connectTimeout: 15000,
  })

  try {
    await connection.query(schema)

    const roles = [
      {
        code: ROLE_CODES.admin,
        name: '管理员',
        description: '可登录管理后台，查看、审核、隐藏和删除留言',
      },
      {
        code: ROLE_CODES.guest,
        name: '游客',
        description: '无需登录，可浏览已公开留言并提交新留言',
      },
    ]

    for (const role of roles) {
      const [rows] = await connection.execute(
        'SELECT code FROM gb_roles WHERE code = ? LIMIT 1',
        [role.code],
      )
      if (rows.length) {
        await connection.execute(
          'UPDATE gb_roles SET name = ?, description = ? WHERE code = ?',
          [role.name, role.description, role.code],
        )
      } else {
        await connection.execute(
          'INSERT INTO gb_roles (code, name, description) VALUES (?, ?, ?)',
          [role.code, role.name, role.description],
        )
      }
    }

    const passwordHash = await hash(adminSeed.password, 10)
    const [existingAdmins] = await connection.execute(
      'SELECT id FROM gb_users WHERE username = ? LIMIT 1',
      [adminSeed.username],
    )

    if (existingAdmins.length) {
      await connection.execute(
        'UPDATE gb_users SET password_hash = ?, role_code = ?, display_name = ? WHERE username = ?',
        [passwordHash, ROLE_CODES.admin, adminSeed.displayName, adminSeed.username],
      )
    } else {
      await connection.execute(
        'INSERT INTO gb_users (username, password_hash, role_code, display_name) VALUES (?, ?, ?, ?)',
        [adminSeed.username, passwordHash, ROLE_CODES.admin, adminSeed.displayName],
      )
    }

    console.log('[db:init] 数据表已就绪：gb_roles / gb_users / gb_messages')
    console.log(`[db:init] 已写入角色：管理员（${ROLE_CODES.admin}）、游客（${ROLE_CODES.guest}）`)
    console.log(`[db:init] 已写入后台管理员账号：${adminSeed.username}`)
    console.log('[db:init] 完成。管理员密码以 ADMIN_PASSWORD 为准，重复执行会同步更新。')
  } finally {
    await connection.end()
  }
}

main().catch((error) => {
  console.error('[db:init] 初始化失败：', error.message)
  process.exitCode = 1
})
