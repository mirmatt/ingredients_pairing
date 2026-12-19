import { useId, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface PanelProps {
  title: string
  /** Shown next to the title, e.g. a count */
  titleAside?: ReactNode
  /** Controls aligned to the right of the title */
  actions?: ReactNode
  /** Extra content under the title, still part of the fixed header */
  headerContent?: ReactNode
  children: ReactNode
  className?: string
}

/**
 * A column with a fixed header and its own scrolling body,
 * so headers and controls always stay in view.
 */
export function Panel({ title, titleAside, actions, headerContent, children, className }: PanelProps) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={cn('flex min-h-0 flex-col', className)}>
      <div className="grid shrink-0 gap-2 border-b bg-card px-4 py-3">
        <div className="flex min-h-8 items-center gap-2">
          <h2 id={titleId} title={title} className="truncate font-semibold">{title}</h2>
          {titleAside}
          {actions && <div className="ml-auto shrink-0">{actions}</div>}
        </div>
        {headerContent}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
    </section>
  )
}

interface EmptyStateProps {
  icon: ReactNode
  title: string
  children: ReactNode
}

export function EmptyState({ icon, title, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <div aria-hidden="true" className="mb-2 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-6">
        {icon}
      </div>
      <p className="font-medium">{title}</p>
      <div className="max-w-xs text-sm text-muted-foreground">{children}</div>
    </div>
  )
}
