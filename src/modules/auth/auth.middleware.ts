import type { NextFunction, Request, Response } from 'express'

import { prisma } from '../../db/prisma.js'
import { HttpError } from '../../utils/http-error.js'

export type AuthContext = {
  userId: string
  email: string
  name: string
  status: string
  schoolId: string | null
  companyId: string | null
  roles: string[]
}

type RequestWithAuth = Request & {
  auth?: AuthContext
}

function getDemoUserId(request: Request) {
  const raw = request.get('x-syncvoca-user-id')

  return typeof raw === 'string' ? raw.trim() : ''
}

export function authenticateRequest(
  request: Request,
  _response: Response,
  next: NextFunction,
) {
  const userId = getDemoUserId(request)

  if (!userId) {
    next(
      new HttpError(
        401,
        'UNAUTHENTICATED',
        'Autentikasi diperlukan untuk mengakses resource ini.',
      ),
    )
    return
  }

  void prisma.user
    .findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        status: true,
        schoolId: true,
        companyId: true,
        roles: {
          select: {
            role: {
              select: {
                code: true,
              },
            },
          },
        },
      },
    })
    .then((user) => {
      if (!user) {
        throw new HttpError(401, 'UNAUTHENTICATED', 'User tidak ditemukan.')
      }

      if (user.status !== 'active') {
        throw new HttpError(403, 'ACCOUNT_INACTIVE', 'Akun tidak aktif.')
      }

      const auth: AuthContext = {
        userId: user.id,
        email: user.email,
        name: user.name,
        status: user.status,
        schoolId: user.schoolId,
        companyId: user.companyId,
        roles: user.roles.map((item) => item.role.code),
      }

      ;(request as RequestWithAuth).auth = auth
      next()
    })
    .catch(next)
}

export function requireRole(...allowedRoles: string[]) {
  return (request: Request, _response: Response, next: NextFunction) => {
    const auth = (request as RequestWithAuth).auth

    if (!auth) {
      next(
        new HttpError(
          401,
          'UNAUTHENTICATED',
          'Autentikasi diperlukan untuk mengakses resource ini.',
        ),
      )
      return
    }

    const allowed = allowedRoles.some((role) => auth.roles.includes(role))

    if (!allowed) {
      next(
        new HttpError(
          403,
          'FORBIDDEN',
          'Role akun tidak memiliki akses ke resource ini.',
        ),
      )
      return
    }

    next()
  }
}

export function getAuthContext(request: Request) {
  const auth = (request as RequestWithAuth).auth

  if (!auth) {
    throw new HttpError(
      401,
      'UNAUTHENTICATED',
      'Autentikasi diperlukan untuk mengakses resource ini.',
    )
  }

  return auth
}
