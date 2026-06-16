'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Dialog, Text, TextField } from 'frosted-ui'
import {
  Briefcase,
  LayoutDashboard,
  PlusCircle,
  Search,
  Store,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type CommandItem = {
  id: string
  label: string
  description: string
  href: string
  icon: React.ReactNode
  keywords?: string[]
}

type CommandPaletteProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const defaultItems: CommandItem[] = [
  {
    id: 'marketplace',
    label: 'Marketplace',
    description: 'Browse open tasks',
    href: '/marketplace',
    icon: <Store className="size-4" aria-hidden />,
    keywords: ['browse', 'tasks', 'jobs'],
  },
  {
    id: 'create-task',
    label: 'Create Task',
    description: 'Post a new task with AI assistance',
    href: '/tasks/create',
    icon: <PlusCircle className="size-4" aria-hidden />,
    keywords: ['post', 'new', 'ai'],
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'View your analytics and tasks',
    href: '/dashboard',
    icon: <LayoutDashboard className="size-4" aria-hidden />,
    keywords: ['analytics', 'overview'],
  },
  {
    id: 'worker-dashboard',
    label: 'Worker Dashboard',
    description: 'Earnings and accepted tasks',
    href: '/dashboard/worker',
    icon: <Briefcase className="size-4" aria-hidden />,
    keywords: ['earnings', 'worker'],
  },
  {
    id: 'business-dashboard',
    label: 'Business Dashboard',
    description: 'Posted tasks and escrow',
    href: '/dashboard/business',
    icon: <Briefcase className="size-4" aria-hidden />,
    keywords: ['business', 'posted'],
  },
]

export const CommandPalette = ({ open: controlledOpen, onOpenChange }: CommandPaletteProps) => {
  const router = useRouter()
  const [internalOpen, setInternalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const open = controlledOpen ?? internalOpen
  const setOpen = onOpenChange ?? setInternalOpen

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return defaultItems
    return defaultItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.keywords?.some((k) => k.includes(q)),
    )
  }, [query])

  const handleSelect = useCallback(
    (item: CommandItem) => {
      setOpen(false)
      setQuery('')
      router.push(item.href)
    },
    [router, setOpen],
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(!open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, setOpen])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, filteredItems.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
      e.preventDefault()
      handleSelect(filteredItems[activeIndex])
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content size="3" className="max-w-lg border border-white/10 bg-[#12121a] p-0">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="size-4 text-white/40" aria-hidden />
          <TextField.Root className="flex-1">
            <TextField.Input
              placeholder="Search commands…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Command search"
              className="border-0 bg-transparent shadow-none focus:ring-0"
            />
          </TextField.Root>
          <kbd className="hidden rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-white/40 sm:inline">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-2" role="listbox" aria-label="Commands">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <Text size="2" color="gray">No commands found</Text>
            </div>
          ) : (
            filteredItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                  index === activeIndex ? 'bg-white/10' : 'hover:bg-white/5',
                )}
              >
                <div className="flex size-8 items-center justify-center rounded-lg bg-white/5 text-white/70">
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <Text size="2" weight="medium" className="text-white">
                    {item.label}
                  </Text>
                  <Text size="1" color="gray" className="truncate">
                    {item.description}
                  </Text>
                </div>
              </button>
            ))
          )}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  )
}

export const useCommandPalette = () => {
  const [open, setOpen] = useState(false)
  return { open, setOpen, toggle: () => setOpen((v) => !v) }
}
