'use client'

import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { Button } from 'frosted-ui'
import { cn } from '@/lib/utils'

export const LandingNav = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#111111]/70 backdrop-blur-xl">
    <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30A46C]"
        aria-label="TaskForge AI home"
      >
        <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#30A46C] to-emerald-700">
          <Sparkles className="size-4 text-white" aria-hidden />
        </div>
        <span className="text-sm font-semibold text-[#eeeeee] sm:text-base">
          TaskForge AI
        </span>
      </Link>

      <nav className="hidden items-center gap-1 md:flex" aria-label="Landing navigation">
        {['How it works', 'Marketplace', 'Earn'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
            className="rounded-lg px-3 py-2 text-sm text-[#b4b4b4] transition-colors hover:bg-white/[0.03] hover:text-[#eeeeee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#30A46C]"
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Button
          asChild
          variant="ghost"
          size="2"
          className={cn('hidden text-[#b4b4b4] sm:inline-flex')}
        >
          <Link href="/marketplace">Sign in</Link>
        </Button>
        <Button asChild variant="solid" size="2" color="green">
          <Link href="/marketplace">Start Earning</Link>
        </Button>
      </div>
    </div>
  </header>
)
