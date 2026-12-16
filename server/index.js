import { createApp } from './app.js'
import { config } from './config.js'
import { closePool } from './db.js'

const app = createApp()
const server = app.listen(config.port, config.host, () => {
  console.log(
    `[server] 网站已启动：http://localhost:${config.port}（${config.nodeEnv}）`,
  )
  console.log(
    `[server] 数据库：${config.db.host}:${config.db.port}/${config.db.database}`,
  )
})

server.on('error', (error) => {
  console.error('[server] 启动失败：', error.message)
  process.exitCode = 1
})

let shuttingDown = false

async function shutdown(signal) {
  if (shuttingDown) return
  shuttingDown = true
  console.log(`\n[server] 收到 ${signal}，正在关闭服务...`)
  server.close(async () => {
    try {
      await closePool()
    } finally {
      process.exit(0)
    }
  })
  setTimeout(() => process.exit(1), 8000).unref()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
