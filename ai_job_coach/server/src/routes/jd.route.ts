import { Router } from 'express'

import { parseJDController } from '../controllers/jd.controller.js'

const jdRouter = Router()

jdRouter.post('/parse', parseJDController)

export default jdRouter