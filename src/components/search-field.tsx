import { SearchIcon } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'

import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { cn } from '@/lib/utils'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

function isTypingTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
}

/** Ingredient search. Pressing "/" anywhere on the page focuses it. */
export function SearchField({ value, onChange, className }: SearchFieldProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || isTypingTarget(event.target)) return
      event.preventDefault()
      inputRef.current?.focus()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className={cn('relative', className)}>
      <label htmlFor={inputId} className="sr-only">Search ingredients</label>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        ref={inputRef}
        id={inputId}
        type="search"
        placeholder="Search ingredients"
        value={value}
        onChange={(event) => {
          onChange(event.target.value)
        }}
        className="h-9 bg-background pr-9 pl-9"
      />
      <Kbd className="absolute top-1/2 right-2.5 hidden -translate-y-1/2 lg:inline-flex">/</Kbd>
    </div>
  )
}
