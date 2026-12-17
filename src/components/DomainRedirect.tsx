'use client';

import { useEffect } from 'react';
import { AI_NEWS_DOMAIN, MAIN_DOMAIN, isAiNewsDomain } from '@/lib/locales';

interface DomainRedirectProps {
  isAiNews: boolean;
  slug: string;
  locale: 'en' | 'ja';
}

/**
 * Redirects blog posts to their canonical domain (AI news subdomain vs main domain)
 * on the client so the page itself can remain statically generated.
 */
export default function DomainRedirect({ isAiNews, slug, locale }: DomainRedirectProps) {
  useEffect(() => {
    const hostname = window.location.hostname;
    const isProductionDomain =
      hostname === MAIN_DOMAIN ||
      hostname === `www.${MAIN_DOMAIN}` ||
      isAiNewsDomain(hostname);

    if (!isProductionDomain) return;

    const onAiDomain = isAiNewsDomain(hostname);
    const jaPrefix = locale === 'ja' ? '/ja' : '';

    if (isAiNews && !onAiDomain) {
      window.location.replace(`https://${AI_NEWS_DOMAIN}${jaPrefix}/news/${slug}`);
    } else if (!isAiNews && onAiDomain) {
      window.location.replace(`https://${MAIN_DOMAIN}${jaPrefix}/blog/${slug}`);
    }
  }, [isAiNews, slug, locale]);

  return null;
}
