'use client';

import { useState, useEffect } from 'react';
import { HeroSection } from '@/components/landing/hero-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { McpSection } from '@/components/landing/mcp-section';
import { ScaleSection } from '@/components/landing/scale-section';
import { OwnershipSection } from '@/components/landing/ownership-section';
import { LifecycleSection } from '@/components/landing/lifecycle-section';
import { HowItWorksSection } from '@/components/landing/how-it-works-section';
import { ScreenshotsSection } from '@/components/landing/screenshots-section';
import { UseCasesSection } from '@/components/landing/use-cases-section';
import { AllFeaturesSection } from '@/components/landing/all-features-section';
import { TechStackSection } from '@/components/landing/tech-stack-section';
import { FaqSection } from '@/components/landing/faq-section';
import { FinalCtaSection } from '@/components/landing/final-cta-section';
import { FooterSection } from '@/components/landing/footer-section';

export default function HomePage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const isDark = document.documentElement.classList.contains('dark');
          setTheme(isDark ? 'dark' : 'light');
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col bg-neutral-50 dark:bg-background">
      <HeroSection theme={theme} />
      <FeaturesSection />
      <McpSection />
      <ScreenshotsSection />
      <LifecycleSection />
      <OwnershipSection />
      <ScaleSection />
      <HowItWorksSection />
      <UseCasesSection />
      <AllFeaturesSection />
      <TechStackSection theme={theme} />
      <FaqSection />
      <FinalCtaSection />
      <FooterSection theme={theme} />
    </div>
  );
}
