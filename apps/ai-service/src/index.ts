import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { aiRouter } from './routes/ai.js'

const app = express()
const PORT = Number(process.env.PORT) || 4001

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'taskforge-ai-service' })
})

app.use('/', aiRouter)

app.listen(PORT, () => {
  console.log(`TaskForge AI Service running on http://localhost:${PORT}`)
})
