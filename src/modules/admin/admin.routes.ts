import { Router } from 'express'

import {
  archiveAdminUser,
  archiveCompany,
  archiveGame,
  archiveIndicator,
  archiveSchool,
  createAdminUser,
  createCompany,
  createGame,
  createIndicator,
  createSchool,
  getAdminDataMaster,
  getAdminMasterSummary,
  updateAdminUser,
  updateCompany,
  updateGame,
  updateIndicator,
  updateSchool,
} from './admin.service.js'
import {
  createCompanySchema,
  createGameSchema,
  createIndicatorSchema,
  createSchoolSchema,
  createUserSchema,
  idParamsSchema,
  updateCompanySchema,
  updateGameSchema,
  updateIndicatorSchema,
  updateSchoolSchema,
  updateUserSchema,
} from './admin.validation.js'
import { asyncHandler } from '../../utils/async-handler.js'

export const adminRouter = Router()

adminRouter.get(
  '/master-summary',
  asyncHandler(async (_request, response) => {
    const summary = await getAdminMasterSummary()

    response.json({ data: summary })
  }),
)

adminRouter.get(
  '/data-master',
  asyncHandler(async (_request, response) => {
    const master = await getAdminDataMaster()

    response.json({ data: master })
  }),
)

adminRouter.post(
  '/users',
  asyncHandler(async (request, response) => {
    const payload = createUserSchema.parse(request.body)
    const user = await createAdminUser(payload)

    response.status(201).json({ data: user })
  }),
)

adminRouter.patch(
  '/users/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const payload = updateUserSchema.parse(request.body)
    const user = await updateAdminUser(id, payload)

    response.json({ data: user })
  }),
)

adminRouter.delete(
  '/users/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const user = await archiveAdminUser(id)

    response.json({ data: user })
  }),
)

adminRouter.post(
  '/schools',
  asyncHandler(async (request, response) => {
    const payload = createSchoolSchema.parse(request.body)
    const school = await createSchool(payload)

    response.status(201).json({ data: school })
  }),
)

adminRouter.patch(
  '/schools/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const payload = updateSchoolSchema.parse(request.body)
    const school = await updateSchool(id, payload)

    response.json({ data: school })
  }),
)

adminRouter.delete(
  '/schools/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const school = await archiveSchool(id)

    response.json({ data: school })
  }),
)

adminRouter.post(
  '/companies',
  asyncHandler(async (request, response) => {
    const payload = createCompanySchema.parse(request.body)
    const company = await createCompany(payload)

    response.status(201).json({ data: company })
  }),
)

adminRouter.patch(
  '/companies/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const payload = updateCompanySchema.parse(request.body)
    const company = await updateCompany(id, payload)

    response.json({ data: company })
  }),
)

adminRouter.delete(
  '/companies/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const company = await archiveCompany(id)

    response.json({ data: company })
  }),
)

adminRouter.post(
  '/games',
  asyncHandler(async (request, response) => {
    const payload = createGameSchema.parse(request.body)
    const game = await createGame(payload)

    response.status(201).json({ data: game })
  }),
)

adminRouter.patch(
  '/games/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const payload = updateGameSchema.parse(request.body)
    const game = await updateGame(id, payload)

    response.json({ data: game })
  }),
)

adminRouter.delete(
  '/games/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const game = await archiveGame(id)

    response.json({ data: game })
  }),
)

adminRouter.post(
  '/indicators',
  asyncHandler(async (request, response) => {
    const payload = createIndicatorSchema.parse(request.body)
    const indicator = await createIndicator(payload)

    response.status(201).json({ data: indicator })
  }),
)

adminRouter.patch(
  '/indicators/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const payload = updateIndicatorSchema.parse(request.body)
    const indicator = await updateIndicator(id, payload)

    response.json({ data: indicator })
  }),
)

adminRouter.delete(
  '/indicators/:id',
  asyncHandler(async (request, response) => {
    const { id } = idParamsSchema.parse(request.params)
    const indicator = await archiveIndicator(id)

    response.json({ data: indicator })
  }),
)
