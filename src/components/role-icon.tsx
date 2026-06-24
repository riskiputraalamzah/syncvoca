import {
  Building2,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  UserRound,
} from 'lucide-react'

import type { RoleId } from '@/types/roles'

type RoleIconProps = {
  role: RoleId
  className?: string
}

const roleIconMap = {
  siswa: GraduationCap,
  guru: UserRound,
  'orang-tua': HeartHandshake,
  dudi: Building2,
  admin: ShieldCheck,
} satisfies Record<RoleId, typeof GraduationCap>

export function RoleIcon({ role, className }: RoleIconProps) {
  const Icon = roleIconMap[role]

  return <Icon className={className} aria-hidden="true" />
}
