import express from 'express'
import cors from 'cors'
import jdRouter from './routes/jd.route.js'
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js'

const app = express()


app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({ ok: true })
})

app.use('/api/jd', jdRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app