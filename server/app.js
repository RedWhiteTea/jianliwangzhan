import fs from 'node:fs'
import path from 'node:path'

import express from 'express'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'

import { config } from './config.js'
import { pingDatabase } from './db.js'
import authRouter from './routes/auth.js'
import messagesRouter from './routes/messages.js'
import adminRouter from './routes/admin.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  if (config.trustProxy) {
    app.set('trust proxy', config.trustProxy)
  }

  // 页面里有构建时内联的主题脚本；CSP 先关闭，其余安全响应头保留
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    }),
  )
  app.use(express.json({ limit: '16kb' }))
  app.use(cookieParser())

  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })

  app.get('/api/health', async (req, res) => {
    try {
      await pingDatabase()
      res.json({ status: 'ok' })
    } catch (error) {
      console.error('[api] health check failed:', error.message)
      res.status(503).json({ status: 'degraded' })
    }
  })

  app.use('/api/auth', authRouter)
  app.use('/api/messages', messagesRouter)
  app.use('/api/admin', adminRouter)

  app.use('/api', (req, res) => {
    res.status(404).json({ error: '接口不存在' })
  })

  const indexPath = path.join(config.distDir, 'index.html')
  const hasBuiltFrontend = fs.existsSync(indexPath)

  if (hasBuiltFrontend) {
    app.use(express.static(config.distDir, { index: false }))

    // Vue Router 是 history 模式：/resume、/admin 等前端路由都回退到 index.html
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next()
      if (req.path.startsWith('/api')) return next()
      return res.sendFile(indexPath)
    })
  }

  app.use((req, res) => {
    res.status(404).json({ error: '页面不存在' })
  })

  // eslint-disable-next-line no-unused-vars
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error)

    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: '请求数据格式不正确' })
    }
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: '请求内容太大了' })
    }

    console.error(`[api] ${req.method} ${req.originalUrl} failed:`, error)
    return res.status(500).json({ error: '服务器暂时开小差了，请稍后再试' })
  })

  return app
}
