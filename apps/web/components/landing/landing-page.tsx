'use client'

import { Theme } from 'frosted-ui'
import { ScrollHero } from '@/components/landing/ScrollHero'
import { HowItWorksSection } from '@/components/landing/sections/HowItWorksSection'
import { AiReviewSection } from '@/components/landing/sections/AiReviewSection'
import { CryptoPaymentsSection } from '@/components/landing/sections/CryptoPaymentsSection'
import { SkillDnaSection } from '@/components/landing/sections/SkillDnaSection'
import { LiveMarketplaceSection } from '@/components/landing/sections/LiveMarketplaceSection'
import { FinalCtaSection } from '@/components/landing/FinalCtaSection'
import { useLenis } from '@/hooks/use-lenis'

export const LandingPage = () => {
  useLenis()

  return (
    <Theme appearance="dark" accentColor="orange" grayColor="gray">
      <div className="bg-[#0a0a0a] text-[#eeeeee]">
        <main>
          <ScrollHero />
          <HowItWorksSection />
          <AiReviewSection />
          <CryptoPaymentsSection />
          <SkillDnaSection />
          <LiveMarketplaceSection />
          <FinalCtaSection />
        </main>
      </div>
    </Theme>
  )
}
