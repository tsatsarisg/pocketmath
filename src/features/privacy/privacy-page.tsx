'use client'

import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { PageHeading } from '@/shared/ui/page-heading'

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold tracking-tight">{heading}</h2>
      {children}
    </section>
  )
}

export function PrivacyPage() {
  const { t } = useTranslation()
  return (
    <article className="mx-auto max-w-2xl">
      <PageHeading title={t('legal.privacy.title')} description={t('legal.lastUpdated')} />
      <div className="space-y-8 rounded-card bg-surface p-5 leading-relaxed text-pretty shadow-card sm:p-8">
        <Section heading={t('legal.privacy.whoWeAre.heading')}>
          <p>{t('legal.privacy.whoWeAre.text')}</p>
        </Section>
        <Section heading={t('legal.privacy.whatData.heading')}>
          <p>{t('legal.privacy.whatData.calculations')}</p>
          <p>{t('legal.privacy.whatData.preferences')}</p>
        </Section>
        <Section heading={t('legal.privacy.hosting.heading')}>
          <p>{t('legal.privacy.hosting.text')}</p>
          <a
            className="text-link"
            href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          >
            {t('legal.privacy.hosting.link')}
          </a>
        </Section>
        <Section heading={t('legal.privacy.email.heading')}>
          <p>{t('legal.privacy.email.text')}</p>
          <p>{t('legal.privacy.email.retention')}</p>
        </Section>
        <Section heading={t('legal.privacy.rights.heading')}>
          <p>{t('legal.privacy.rights.text')}</p>
          <p>{t('legal.privacy.rights.complaint')}</p>
          <a className="text-link" href="https://www.dpa.gr/">
            {t('legal.privacy.rights.hdpa')}
          </a>
        </Section>
      </div>
    </article>
  )
}
