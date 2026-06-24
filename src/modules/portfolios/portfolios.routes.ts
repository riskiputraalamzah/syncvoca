import { Router } from 'express'
import { z } from 'zod'

import { getAuthContext } from '../auth/auth.middleware.js'
import { asyncHandler } from '../../utils/async-handler.js'
import { getPortfolioReadModel } from './portfolios.service.js'

const paramsSchema = z.object({
  studentProfileId: z.string().trim().min(1),
})

export const portfoliosRouter = Router()

portfoliosRouter.get(
  '/:studentProfileId',
  asyncHandler(async (request, response) => {
    const auth = getAuthContext(request)
    const { studentProfileId } = paramsSchema.parse(request.params)
    const portfolio = await getPortfolioReadModel(auth, studentProfileId)

    response.json({ data: portfolio })
  }),
)
