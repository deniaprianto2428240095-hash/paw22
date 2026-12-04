import os from 'node:os'

import app from './app.js'
import { connectDB } from './config/database.js'
import { APP_PORT } from './config/env.js'

await connectDB()

app.listen(APP_PORT, '0.0.0.0', () => {
  console.log(`Server running:`)
  console.log(`Local:   http://localhost:${APP_PORT}`)

  const interfaces = os.networkInterfaces()

  Object.values(interfaces)
    .flat()
    .filter((iface) => iface.family === 'IPv4' && !iface.internal)
    .forEach((iface) => {
      console.log(`Network: http://${iface.address}:${APP_PORT}`)
    })
})
