import mysql from 'mysql2/promise'

import { config } from './config.js'

let pool

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      ...config.db,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      charset: 'utf8mb4',
      timezone: 'Z',
      supportBigNumbers: true,
      bigNumberStrings: false,
      connectTimeout: 15000,
    })
  }
  return pool
}

export async function query(sql, params = []) {
  const [rows] = await getPool().execute(sql, params)
  return rows
}

export async function pingDatabase() {
  await getPool().query('SELECT 1')
}

export async function closePool() {
  if (!pool) return
  const current = pool
  pool = null
  await current.end()
}
