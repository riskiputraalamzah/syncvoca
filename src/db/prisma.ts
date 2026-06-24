import 'dotenv/config'

import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient({
  log:
    process.env.DEBUG_SQL === 'true'
      ? ['query', 'info', 'warn', 'error']
      : ['warn', 'error'],
})
