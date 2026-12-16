import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
export const rootDir = path.resolve(currentDir, '..')

dotenv.config({ path: path.join(rootDir, '.env'), quiet: true })

function requiredEnv(name) {
  const value = process.env[name]
  if (!value || !value.trim()) {
    throw new Error(`缺少环境变量 ${name}，请检查 .env 或部署平台的环境变量配置`)
  }
  return value.trim()
}

function parsePort(value, fallback) {
  const port = Number(value || fallback)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`端口配置无效：${value}`)
  }
  return port
}

function parseBoolean(value, fallback) {
  if (value === undefined || value === '') return fallback
  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase())
}

const nodeEnv = process.env.NODE_ENV || 'development'
const isProduction = nodeEnv === 'production'

const jwtSecret = requiredEnv('JWT_SECRET')
if (jwtSecret.length < 32) {
  throw new Error('JWT_SECRET 至少要 32 个字符，请重新生成一个更长的随机串')
}

export const config = {
  nodeEnv,
  isProduction,
  host: process.env.HOST || '0.0.0.0',
  port: parsePort(process.env.PORT, 3001),

  // 生产环境一般位于反向代理后面
  trustProxy: parseBoolean(process.env.TRUST_PROXY, isProduction) ? 1 : false,
  cookieSecure: parseBoolean(process.env.COOKIE_SECURE, isProduction),
  sessionMaxAgeMs: 7 * 24 * 60 * 60 * 1000,

  jwtSecret,
  jwtExpiresIn: '7d',
  sessionCookieName: 'gb_admin_session',

  db: {
    host: requiredEnv('DB_HOST'),
    port: parsePort(process.env.DB_PORT, 3306),
    user: requiredEnv('DB_USER'),
    password: requiredEnv('DB_PASSWORD'),
    database: requiredEnv('DB_NAME'),
  },

  distDir: path.join(rootDir, 'dist'),
}

// 仅初始化脚本会用到；服务器运行时不必保留明文管理员密码在环境里
export const adminSeed = {
  username: process.env.ADMIN_USERNAME?.trim() || '',
  password: process.env.ADMIN_PASSWORD || '',
  displayName: process.env.ADMIN_DISPLAY_NAME?.trim() || '管理员',
}
