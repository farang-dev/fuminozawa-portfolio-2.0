import { getBlogPosts } from '@/lib/prismic-blog';
import HomeClient from '../HomeClient';
import type { Metadata } from 'next';
import { generateWebsiteJSONLD, generateSEOMetadata, generateBreadcrumbJSONLD } from '@/lib/seo';
import { getAlternateUrls } from '@/lib/locales';

export async function generateMetadata(): Promise<Metadata> {
    const alternateUrls = getAlternateUrls('/links');

    return generateSEOMetadata({
        title: "Connect & Links | Fumi Nozawa",
        description: "Connect with Fumi Nozawa on social media or reach out via email for digital marketing and web engineering projects.",
        canonical: 'https://fumi-nozawa.space/links',
        locale: 'en-us',
        alternateUrls,
    });
}

export default async function LinksPage() {
    const posts = await getBlogPosts('en-us', { excludeAiNews: true });
    const websiteJsonLd = generateWebsiteJSONLD({
        name: 'Fumi Nozawa | Links',
        locale: 'en-us'
    });

    const breadcrumbJsonLd = generateBreadcrumbJSONLD([
        { name: "Home", item: "https://fumi-nozawa.space" },
        { name: "Links", item: "https://fumi-nozawa.space/links" }
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />
            <HomeClient initialWritings={posts} initialLocale="en" initialTab="links" />
        </>
    );
}
