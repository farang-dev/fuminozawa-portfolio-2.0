import * as prismic from '@prismicio/client';
import * as prismicNext from '@prismicio/next';
import config from './slicemachine.config.json';

/**
 * The project's Prismic repository name.
 */
export const repositoryName =
    process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || config.repositoryName;

console.log(`[Prismic] Initializing client for repository: ${repositoryName}`);

/**
 * A list of Route Resolver objects that define how a document's `url` field is resolved.
 *
 * {@link https://prismic.io/docs/route-resolver#route-resolver}
 */
const routes: prismic.ClientConfig['routes'] = [
    {
        type: 'blog_post',
        path: '/:lang/blog/:uid',
    },
    {
        type: 'blog_post',
        lang: 'en-us',
        path: '/blog/:uid',
    },
    {
        type: 'blog_post',
        lang: 'ja-jp',
        path: '/ja/blog/:uid',
    },
];

/**
 * Creates a Prismic client for the project's repository. The client is used to
 * query content from the Prismic API.
 *
 * @param config - Configuration for the Prismic client.
 */
export const createClient = (config: prismicNext.CreateClientConfig = {}) => {
    const client = prismic.createClient(repositoryName, {
        routes,
        fetchOptions: (
            process.env.NODE_ENV === 'production'
                ? { cache: 'force-cache', next: { revalidate: false, tags: ['prismic'] } }
                : { next: { revalidate: 5 } }
        ) as unknown as prismic.RequestInitLike,
        ...config,
    });

    prismicNext.enableAutoPreviews({
        client,
    });

    return client;
};
