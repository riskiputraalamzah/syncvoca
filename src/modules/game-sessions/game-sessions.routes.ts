import { Router } from 'express'

import { getAuthContext } from '../auth/auth.middleware.js'
import { asyncHandler } from '../../utils/async-handler.js'
import {
  createGameSession,
  listGameSessions,
} from './game-sessions.service.js'
import {
  createGameSessionSchema,
  listGameSessionsQuerySchema,
} from './game-sessions.validation.js'

export const gameSessionsRouter = Router()

gameSessionsRouter.get(
  '/',
  asyncHandler(async (request, response) => {
    const auth = getAuthContext(request)
    const query = listGameSessionsQuerySchema.parse(request.query)
    const sessions = await listGameSessions(auth, query)

    response.json({ data: sessions })
  }),
)

gameSessionsRouter.post(
  '/',
  asyncHandler(async (request, response) => {
    const auth = getAuthContext(request)
    const payload = createGameSessionSchema.parse(request.body)
    const session = await createGameSession(auth, payload)

    response.status(201).json({ data: session })
  }),
)
