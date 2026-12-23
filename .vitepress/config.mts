import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig, type HeadConfig } from 'vitepress';
import { createRatConfig, type RatThemeConfig } from '@rat.md/vitepress-theme/config';
import composer from '../composer.json' with { type: 'json' };
import { installReference } from './reference.mjs';
import { loadVersions } from './versions.ts';

const project = 'newshub-theme';
const title = 'NewsHub';
const description = 'Build an October CMS magazine with NewsHub, RainLab.Blog and BlogHub.';
const siteUrl = process.env.DOCS_SITE_URL;
const hosted = siteUrl?.startsWith('https://docs.rat.md/');
const base = (process.env.DOCS_BASE || '/').replace(/\/*$/, '/');
const canonical = new URL(process.env.DOCS_CANONICAL || siteUrl || base, 'https://docs.rat.md');

// GitHub Pages mirrors the canonical documentation host.
if (canonical.hostname === 'ratmd.github.io') {
    canonical.hostname = 'docs.rat.md';
}
if (!canonical.pathname.endsWith('/')) {
    canonical.pathname += '/';
}

const analytics: HeadConfig[] = process.env.NODE_ENV === 'production' ? [
    ['script', {
        defer: 'defer',
        src: 'https://sys.pytes.net/script.js',
        'data-website-id': '4919e1a6-ff21-4f34-b878-014aa91fad01',
        'data-domains': 'docs.rat.md,ratmd.github.io',
    }],
] : [];

const preview = base.endsWith('/~next/');
const imageBase = new URL(
    'social/' + project + '-',
    siteUrl || new URL('/' + project + '/', canonical),
);
const imageAlt = 'NewsHub for October CMS — php artisan theme:install RatMD.NewsHub';

/**
 * Build a sidebar group from page slugs and menu labels.
 * @param text Group heading.
 * @param dir Directory relative to the documentation root.
 * @param pages
 * @returns A VitePress sidebar group.
 */
function group(text: string, dir: string, pages: Record<string, string>) {
    return {
        text,
        items: Object.entries(pages).map(([slug, title]) => ({
            text: title,
            link: `/${dir}/${slug}.html`,
        })),
    };
}

const guide = [
    group('Guide', 'guide', {
        start: 'Getting Started',
        installation: 'Installation',
        usage: 'Usage',
        upgrade: 'Upgrading to 1.3',
        troubleshooting: 'Troubleshooting',
    }),
    group('Cookbook', 'guide', {
        edition: 'Your first issue',
        posts: 'Publishing articles',
        archives: 'Archives, search and RSS',
        localisation: 'Languages and multisite',
        plugins: 'Optional plugins',
    }),
    group('Customisation', 'guide', {
        'child-themes': 'Parent and child themes',
        development: 'Theme development',
    }),
];

const builder = [
    group('Page Builder', 'builder', { overview: 'Getting Started', recipes: 'Page recipes' }),
    group('Components', 'builder', {
        accordion: 'Accordion',
        alert: 'Alert and callout',
        carousel: 'Bootstrap carousel',
        card: 'Card',
        cardgroup: 'Card group',
        content: 'Content',
        doubleclick: 'Double click',
        slider: 'Embla slider',
        flexbox: 'Flexbox container',
        gallery: 'Gallery',
        header: 'Heading',
        image: 'Image',
        list: 'List',
        quote: 'Quotation',
        section: 'Section',
        separator: 'Separator',
        tabs: 'Tabs',
        teaser: 'Text with teaser',
    }),
];

const references = [
    group('NewsHub', 'reference', { overview: 'Overview' }),
    group('Theme settings', 'reference', {
        settings: 'Site and language',
        metadata: 'Metadata and snippets',
        design: 'Colours and navigation',
        homepage: 'Homepage and articles',
        sidebars: 'Sidebar positions',
        widgets: 'Widget catalogue',
    }),
    group('Releases', 'changelog', { overview: 'Changelog' }),
];

const sidebar = {
    '/guide/': guide,
    '/builder/': builder,
    '/reference/': references,
    '/changelog/': references,
};

const config = createRatConfig({
    project,
    base,
    title,
    packageName: composer.name,
    version: composer.version,
    description,
    versions: loadVersions,
    selector: {
        label: title,
        mark: '/',
        footerLinks: [
            { label: 'All documentation', href: 'https://docs.rat.md/' },
            { label: 'All projects', href: 'https://rat.md/projects' },
        ],
    },
    projects: [
        {
            id: project,
            label: title,
            href: '/',
            description,
            icon: 'book',
        },
        {
            id: 'bloghub-plugin',
            label: 'BlogHub Plugin',
            description: 'Extend RainLab.Blog with custom fields, comments, tags and archives.',
            href: 'https://docs.rat.md/bloghub-plugin/',
            icon: 'writing',
        },
    ],
    navigation: [
        {
            id: 'guide',
            label: 'Guide',
            href: guide[0].items[0].link,
            activeMatch: '/guide/',
        },
        {
            id: 'page-builder',
            label: 'Page Builder',
            href: builder[0].items[0].link,
            activeMatch: '/builder/',
        },
        {
            id: 'references',
            label: 'References',
            href: references[0].items[0].link,
            activeMatch: '/(reference|changelog)/',
        },
    ],
    sidebar,
    socials: [
        {
            label: 'October CMS Marketplace',
            href: composer.homepage,
            image: '/october-leaf.svg',
            colour: '#f28b34',
        },
        {
            label: 'GitHub',
            href: 'https://github.com/RatMD/newshub-theme',
            icon: 'github',
            colour: '#0969da',
        },
    ],
});

const rat = config.themeConfig?.rat;
if (!rat?.footer) {
    throw new Error('The rat.md theme must provide a footer configuration.');
}

rat.footer.socials = rat.socials ?? [];
rat.footer.note =
    'Written for the people who publish the posts and the people who build the templates.';
// Keep the two October CMS projects together on every host.
rat.projectCatalog = false;

// docs.rat.md replaces root icons after the build. Keep the project's linked set intact.
if (hosted) {
    for (const [tag, attrs] of config.head ?? []) {
        if (tag === 'link' && ['icon', 'apple-touch-icon', 'manifest'].includes(attrs.rel)) {
            attrs.href = base + 'brand/' + attrs.href.slice(base.length);
        }
    }
}

export default defineConfig<RatThemeConfig>({
    ...config,
    head: [...(config.head ?? []), ...analytics],

    /**
     * Preserve project icons when the documentation host replaces the root icons.
     * @param site
     */
    async buildEnd(site) {
        if (!hosted) {
            return;
        }

        const brand = join(site.outDir, 'brand');
        await mkdir(brand, { recursive: true });
        const files = [
            'favicon.ico',
            'icon.svg',
            'apple-touch-icon.png',
            'manifest.webmanifest',
            'icon-192.png',
            'icon-512.png',
            'icon-mask.png',
        ];
        await Promise.all(files.map((file) => copyFile(join(site.outDir, file), join(brand, file))));
    },
    markdown: {
        ...config.markdown,
        /**
         * Expand NewsHub field tables after registering the theme plugins.
         * @param md
         */
        config(md) {
            config.markdown?.config?.(md);
            installReference(md);
        },
    },
    srcDir: 'docs',
    cleanUrls: false,
    lastUpdated: true,
    sitemap: preview
        ? undefined
        : {
              hostname: canonical.origin,
              /**
               * Map sitemap entries to their public URLs.
               * @param items
               * @returns Entries for the current documentation version.
               */
              transformItems(items) {
                  return items.map((item) => ({ ...item, url: new URL(item.url, canonical).href }));
              },
          },

    /**
     * Use the active navigation section as the default page eyebrow.
     * @param page
     */
    transformPageData(page) {
        const current = rat.navigation?.find(
            (item) => item.activeMatch && new RegExp(item.activeMatch).test('/' + page.relativePath),
        );
        if (current) {
            page.frontmatter.pageHeader ??= { eyebrow: current.label };
        }
    },

    /**
     * Set canonical links and social previews for published pages.
     * @param context
     * @returns Head tags, or a noindex directive for previews and error pages.
     */
    transformHead(context) {
        const { pageData: page, siteData } = context;
        if (preview || page.isNotFound || page.relativePath === '404.md') {
            return [['meta', { name: 'robots', content: 'noindex' }]];
        }
        const path = page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html');
        const url = new URL(path, canonical).href;
        const pageTitle = page.title || title;
        const summary = page.description || siteData.description;

        return [
            ['link', { rel: 'canonical', href: url }],
            ['meta', { property: 'og:site_name', content: title }],
            ['meta', { property: 'og:title', content: pageTitle }],
            ['meta', { property: 'og:description', content: summary }],
            ['meta', { property: 'og:url', content: url }],
            ['meta', { property: 'og:image', content: imageBase.href + 'og-1200x630.jpg' }],
            ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
            ['meta', { property: 'og:image:width', content: '1200' }],
            ['meta', { property: 'og:image:height', content: '630' }],
            ['meta', { property: 'og:image:alt', content: imageAlt }],
            ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
            ['meta', { name: 'twitter:title', content: pageTitle }],
            ['meta', { name: 'twitter:description', content: summary }],
            ['meta', { name: 'twitter:image', content: imageBase.href + 'twitter-1200x600.jpg' }],
            ['meta', { name: 'twitter:image:alt', content: imageAlt }],
        ];
    },
});
