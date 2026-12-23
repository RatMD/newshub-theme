import type { DocsVersion, DocsVersionContext } from '@rat.md/vitepress-theme/config';

interface PublicationIndex {
    latest?: string;
    next?: string;
    versions: { major: number; version: string; path: string }[];
}

/**
 * Read the rat.md publication index from the documentation host.
 * @param context Build metadata supplied by the version picker.
 * @returns Published channels and pinned major releases in menu order.
 */
export async function loadVersions(context: DocsVersionContext): Promise<DocsVersion[]> {
    const { base, version } = context;
    const root = base.replace(/~(?:next|v[0-9]+)\/$/, '');
    if (root === '/') {
        return [];
    }

    const origin = location.hostname === 'ratmd.github.io' ? 'https://docs.rat.md' : '';
    const response = await fetch(origin + root + 'versions.json');
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
        return [];
    }

    const index: PublicationIndex = await response.json();
    const links: DocsVersion[] = [];

    if (index.latest) {
        links.push({
            label: 'latest',
            href: origin + root,
            version: index.latest,
            current: base === root,
        });
    }

    if (index.next === root + '~next/') {
        links.push({
            label: 'next',
            href: origin + index.next,
            current: base === index.next,
            version: base === index.next ? 'next · v' + version.replace(/^v/, '') : undefined,
        });
    }

    for (const { major, version, path } of index.versions ?? []) {
        if (Number.isSafeInteger(major) && major >= 0 && path === root + '~v' + major + '/') {
            links.push({
                label: 'v' + major + '.x',
                href: origin + path,
                version,
                current: base === path,
            });
        }
    }

    return links.map((link) => ({ ...link, preservePath: true }));
}
