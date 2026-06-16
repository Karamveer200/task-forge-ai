'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from 'frosted-ui'
import { Command } from 'lucide-react'
import type { UserRole } from '@taskforge/shared'
import { AppLogo } from '@/components/brand/app-logo'
import { WalletConnectButton } from '@/components/wallet/wallet-connect-button'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'

type NavbarProps = {
  role?: UserRole | null
  onOpenCommandPalette?: () => void
}

const navLinks = [
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/dashboard', label: 'Dashboard' },
]

export const Navbar = ({ role, onOpenCommandPalette }: NavbarProps) => {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08080c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center" aria-label={`${APP_NAME} home`}>
            <AppLogo wordmarkClassName="text-base font-semibold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = pathname?.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white',
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {role && (
            <Badge
              variant="soft"
              color={role === 'business' ? 'orange' : 'cyan'}
              size="2"
              className="hidden sm:inline-flex capitalize"
            >
              {role}
            </Badge>
          )}

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/50 transition-colors hover:bg-white/10 hover:text-white/80 sm:flex"
            aria-label="Open command palette"
          >
            <Command className="size-3.5" aria-hidden />
            <span>Search</span>
            <kbd className="rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white/40">
              ⌘K
            </kbd>
          </button>

          <WalletConnectButton />
        </div>
      </div>
    </header>
  )
}
