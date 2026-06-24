import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { Prisma } from '@prisma/client'
import { ZodError } from 'zod'

import { corsOrigins, env } from './config/env.js'
import { prisma } from './db/prisma.js'
import { adminRouter } from './modules/admin/admin.routes.js'
import {
  authenticateRequest,
  getAuthContext,
  requireRole,
} from './modules/auth/auth.middleware.js'
import { gameSessionsRouter } from './modules/game-sessions/game-sessions.routes.js'
import { portfoliosRouter } from './modules/portfolios/portfolios.routes.js'
import { HttpError } from './utils/http-error.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(helmet())
  app.use(
    cors({
      origin: corsOrigins,
      credentials: true,
      allowedHeaders: ['Content-Type', 'x-syncvoca-user-id'],
    }),
  )
  app.use(express.json({ limit: '1mb' }))

  app.get('/healthz', (_request, response) => {
    response.json({
      status: 'ok',
      service: 'syncvoca-api',
      environment: env.NODE_ENV,
    })
  })

  app.get('/readyz', async (_request, response, next) => {
    try {
      await prisma.$queryRawUnsafe('SELECT 1')
      response.json({
        status: 'ready',
        databaseProvider: env.DATABASE_PROVIDER,
      })
    } catch (error) {
      next(error)
    }
  })

  app.get('/api/v1/meta', (_request, response) => {
    response.json({
      service: 'syncvoca-api',
      version: '0.1.0',
      databaseProvider: env.DATABASE_PROVIDER,
      authMode: env.AUTH_MODE,
      productionDatabase: 'Supabase PostgreSQL',
      localDatabase: 'SQLite',
    })
  })

  app.get('/api/v1/me', authenticateRequest, (request, response) => {
    response.json({ data: getAuthContext(request) })
  })

  app.use('/api/v1/game-sessions', authenticateRequest, gameSessionsRouter)
  app.use('/api/v1/portfolios', authenticateRequest, portfoliosRouter)
  app.use('/api/v1/admin', authenticateRequest, requireRole('admin'), adminRouter)

  app.use((_request, response) => {
    response.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Route tidak ditemukan.',
      },
    })
  })

  app.use(
    (
      error: unknown,
      _request: express.Request,
      response: express.Response,
      _next: express.NextFunction,
    ) => {
      if (error instanceof HttpError) {
        response.status(error.statusCode).json({
          error: {
            code: error.code,
            message: error.message,
          },
        })
        return
      }

      if (error instanceof ZodError) {
        response.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Payload tidak valid.',
            issues: error.issues,
          },
        })
        return
      }

      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          response.status(409).json({
            error: {
              code: 'UNIQUE_CONSTRAINT_FAILED',
              message: 'Data dengan nilai unik tersebut sudah ada.',
            },
          })
          return
        }

        if (error.code === 'P2025') {
          response.status(404).json({
            error: {
              code: 'NOT_FOUND',
              message: 'Data tidak ditemukan.',
            },
          })
          return
        }

        if (error.code === 'P2003') {
          response.status(400).json({
            error: {
              code: 'FOREIGN_KEY_CONSTRAINT_FAILED',
              message: 'Relasi data tidak valid atau belum tersedia.',
            },
          })
          return
        }
      }

      console.error(error)
      response.status(500).json({
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'Terjadi kesalahan pada server.',
        },
      })
    },
  )

  return app
}
