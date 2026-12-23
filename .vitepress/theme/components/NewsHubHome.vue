<template>
    <div class="newshub-home overflow-clip">
        <Section variant="ink" class="hero bg-[#202628] text-[#faf8f4]">
            <div
                class="
                    intro grid grid-cols-1 items-start gap-[24px] pt-[27px] pb-[36px]
                    min-[768px]:pt-[60px] min-[901px]:grid-cols-[1.15fr_1fr] min-[901px]:gap-[5%]
                    min-[901px]:pb-[140px] min-[1151px]:pt-[70px] min-[1600px]:pt-[100px]
                "
            >
                <div>
                    <Eyebrow>Turn your blog into a magazine</Eyebrow>
                    <h1
                        class="
                            mt-[26px] mb-[20px] text-[clamp(48px,6vw,92px)] leading-[1.02] font-[850]
                            tracking-[-0.05em] text-balance min-[768px]:mt-[20px]
                        "
                    >
                        Make the
                        <br />
                        <span class="text-[#ff994f]">front page.</span>
                    </h1>

                    <p class="lead max-w-[46ch] text-[19px] leading-[1.55]">
                        Build a magazine in October CMS. Choose the lead story, design your pages and
                        help readers find their next article.
                    </p>

                    <div class="actions mt-[30px] flex flex-wrap gap-[14px]">
                        <Button :href="withBase('/guide/start.html')">
                            Get started
                            <IconArrowRight :size="19" />
                        </Button>
                        <Button variant="outline" :href="withBase('/reference/overview.html')">
                            Theme settings
                        </Button>
                    </div>
                    <InstallCommand command="php artisan theme:install RatMD.NewsHub" />
                </div>
                <svg
                    class="art m-auto w-full max-w-[380px] min-[901px]:max-w-[520px]"
                    viewBox="0 0 510 405"
                    aria-hidden="true"
                >
                    <g stroke="#101416" stroke-width="5" stroke-linejoin="round">
                        <rect
                            x="76"
                            y="46"
                            width="374"
                            height="319"
                            rx="9"
                            fill="#ff994f"
                            transform="rotate(8 263 205)"
                        />
                        <g transform="rotate(-6 246 201)">
                            <rect x="53" y="38" width="380" height="320" rx="9" fill="#faf8f4" />
                            <text
                                x="79"
                                y="113"
                                font-family="Georgia, serif"
                                font-size="66"
                                font-weight="bold"
                                stroke="none"
                            >
                                NewsHub
                            </text>
                            <path d="M78 132H408M78 142H408" />
                            <path fill="#ff994f" d="M79 164H279V281H79Z" />
                            <circle cx="221" cy="199" r="20" fill="#f9e520" />
                            <path d="M79 254L143 193L209 254L249 226L279 256V281H79Z" fill="#202628" />
                            <path d="M300 170H406M300 185H386" stroke-width="10" />
                            <path
                                d="M300 209H406M300 225H406M300 241H405M300 257H373M79 305H406M79 321H338"
                            />
                        </g>
                        <path
                            d="M426 226l14 41 45 4-36 27 10 43-36-26-38 24 13-43-34-29 44-1Z"
                            fill="#f9e520"
                        />
                    </g>
                </svg>
            </div>
        </Section>

        <Section edge-top class="paths pt-[60px] pb-[84px]">
            <Eyebrow>Practical guides</Eyebrow>
            <h2
                class="
                    my-[20px] text-[clamp(36px,4vw,62px)] leading-[1.02] font-[850] tracking-[-0.05em]
                    text-balance
                "
            >
                What would you like to build?
            </h2>

            <div
                class="
                    cards mt-[36px] grid grid-cols-1 gap-[24px] min-[901px]:grid-cols-3
                    min-[901px]:gap-[26px]
                "
            >
                <Card v-for="item in guides" :key="item.slug" shadow="hover">
                    <CardIcon><component :is="item.icon" :size="32" aria-hidden="true" /></CardIcon>

                    <CardHeader>
                        <CardTitle as="h3">{{ item.title }}</CardTitle>
                        <CardDescription>{{ item.text }}</CardDescription>
                    </CardHeader>

                    <CardFooter>
                        <Button :href="withBase('/' + item.slug + '.html')" size="sm" soft>
                            {{ item.action }}
                            <IconArrowRight :size="16" />
                        </Button>
                    </CardFooter>
                </Card>
            </div>
            <div
                class="
                    features mt-[36px] grid grid-cols-1 gap-[24px] min-[901px]:grid-cols-3
                    min-[901px]:gap-[26px]
                "
            >
                <section
                    v-for="group in features"
                    :key="group.title"
                    class="border-t border-solid border-(--vp-c-divider) pt-[24px]"
                >
                    <h3 class="text-[21px] font-extrabold tracking-[-0.03em]">{{ group.title }}</h3>
                    <ul class="mt-[16px] list-none p-0">
                        <li
                            v-for="item in group.items"
                            :key="item.href"
                            class="my-[10px] flex gap-[10px] text-[15px] leading-[1.5]"
                        >
                            <IconCheck
                                class="mt-[2px] flex-none text-(--vp-c-brand-1)"
                                :size="19"
                                aria-hidden="true"
                            />
                            <a
                                class="
                                    hover:text-(--vp-c-brand-1) hover:underline
                                    focus-visible:text-(--vp-c-brand-1) focus-visible:underline
                                "
                                :href="withBase(item.href)"
                            >
                                {{ item.label }}
                            </a>
                        </li>
                    </ul>
                </section>
            </div>
        </Section>
    </div>
</template>

<script lang="ts">
import type { Component } from 'vue';

interface GuideCard {
    icon: Component;
    title: string;
    slug: string;
    action: string;
    text: string;
}

interface FeatureGroup {
    title: string;
    items: { label: string; href: string }[];
}
</script>

<script lang="ts" setup>
import { withBase } from 'vitepress';
import InstallCommand from './InstallCommand.vue';
import { Button, Eyebrow, Section } from '@rat.md/fur';
import { Card, CardIcon, CardHeader, CardTitle, CardDescription, CardFooter } from '@rat.md/fur/card';
import { IconArrowRight, IconCheck, IconNews, IconLayoutGrid, IconPalette } from '@tabler/icons-vue';

const guides: GuideCard[] = [
    {
        icon: IconNews,
        title: 'The front page',
        slug: 'guide/edition',
        action: 'Plan an issue',
        text: 'Lead with a story, add a notice and give readers somewhere to go next.',
    },
    {
        icon: IconLayoutGrid,
        title: 'Page Builder',
        slug: 'builder/overview',
        action: 'Explore the elements',
        text: 'Combine columns, galleries and text to build a landing page without editing Twig.',
    },
    {
        icon: IconPalette,
        title: 'The house style',
        slug: 'reference/design',
        action: 'Choose your colours',
        text: 'Set the palette, arrange the menus and make the night shift easier on the eyes.',
    },
];

const features: FeatureGroup[] = [
    {
        title: 'For editors',
        items: [
            { label: 'Choose a lead story', href: '/guide/edition.html#give-the-lead-story-a-home' },
            { label: 'Add a temporary notice', href: '/guide/edition.html#add-a-temporary-notice' },
            { label: 'Translate a page', href: '/reference/settings.html#translating-a-page' },
        ],
    },
    {
        title: 'For page builders',
        items: [
            { label: 'Arrange content in columns', href: '/builder/flexbox.html' },
            { label: 'Create a photo gallery', href: '/builder/gallery.html' },
            { label: 'Group related content in tabs', href: '/builder/tabs.html' },
        ],
    },
    {
        title: 'For designers',
        items: [
            { label: 'Set the colour palette', href: '/reference/design.html#appearance' },
            { label: 'Position navigation menus', href: '/reference/design.html#menu-positions' },
            {
                label: 'Choose where sidebars appear',
                href: '/reference/sidebars.html#choose-a-position',
            },
        ],
    },
];
</script>
