import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BrandMarkProps = {
  className?: string
  compact?: boolean
}

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex items-center gap-3 rounded-lg text-left text-foreground',
        className,
      )}
      aria-label="SyncVoca Journey beranda"
    >
      <span className="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <GraduationCap aria-hidden="true" className="size-5" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block text-sm font-semibold">SyncVoca Journey</span>
          <span className="block text-xs text-muted-foreground">
            Vokasi inklusif berbasis data
          </span>
        </span>
      )}
    </Link>
  )
}
