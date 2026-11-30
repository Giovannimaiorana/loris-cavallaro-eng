import { useLocale, useTranslations } from 'next-intl';
import React from 'react';

import { commercialLines } from '@/data/lines';
import { PRACTICES_SLUG } from '@/data/practices';
import { organizationGraph } from '@/utils/schema';
import { localizedUrl } from '@/utils/seo';

import JsonLd from './JsonLd';

// Site-wide entity graph (business, founder, website), rendered on the server
// in every page so crawlers that skip JavaScript still see it
export default function StructuredData() {
  const locale = useLocale();
  const t = useTranslations('seo.structuredData');
  const tPages = useTranslations('seo.pages');
  const tLines = useTranslations('lines');
  const tPractices = useTranslations('practices');

  return (
    <JsonLd
      data={organizationGraph({
        locale,
        description: tPages('home.description'),
        founderJobTitle: t('person.jobTitle'),
        founderDescription: t('person.description'),
        knowsAbout: [
          ...commercialLines.map((line) => tLines(`${line.key}.title`)),
          ...(t.raw('knowsAbout') as string[]),
        ],
        // Same order as the site: first line, practices, then the rest
        services: commercialLines.flatMap((line, index) => [
          {
            name: tLines(`${line.key}.title`),
            url: localizedUrl(locale, `/${line.slug}`),
          },
          ...(index === 0
            ? [
                {
                  name: tPractices('title'),
                  url: localizedUrl(locale, `/${PRACTICES_SLUG}`),
                },
              ]
            : []),
        ]),
      })}
    />
  );
}
