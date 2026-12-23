<template>
    <div class="install-command relative mt-[24px] w-fit max-w-full">
        <button
            class="
                install group flex max-w-full cursor-pointer items-center gap-[12px] text-left
                [font-family:var(--vp-font-family-mono)] text-[14px] leading-[normal] text-[#e6ece9]
                focus-visible:outline-2 focus-visible:outline-offset-[5px]
                focus-visible:outline-(--color-secondary)
            "
            type="button"
            aria-label="Copy Artisan install command"
            @click="copy"
        >
            <span class="text-(--color-secondary)" aria-hidden="true">$</span>
            <code class="min-w-0 wrap-anywhere select-all">{{ command }}</code>
            <component
                :is="copied ? IconCheck : IconCopy"
                class="shrink-0 text-[#b7c4c0] group-hover:text-(--color-secondary)"
                :size="18"
                aria-hidden="true"
            />
        </button>

        <span role="status">
            <Transition name="copy-tip">
                <span
                    v-if="status"
                    class="
                        copy-tooltip pointer-events-none absolute -right-[4px] bottom-[calc(100%+9px)]
                        z-[1] w-max max-w-full bg-[#101214] px-[10px] py-[6px] text-[13px]
                        leading-[1.4] text-white shadow-[0_2px_8px_#0003]
                    "
                >
                    {{ status }}
                </span>
            </Transition>
        </span>
    </div>
</template>

<script lang="ts">
interface ComponentProps {
    command: string;
}
</script>

<script lang="ts" setup>
import { onUnmounted, ref } from 'vue';
import { IconCheck, IconCopy } from '@tabler/icons-vue';

const { command } = defineProps<ComponentProps>();
const copied = ref(false);
const status = ref('');
let timer: ReturnType<typeof setTimeout>;

/**
 * Copy the Artisan command and briefly show the result.
 * @returns Resolves once clipboard feedback is ready.
 */
async function copy(): Promise<void> {
    try {
        await navigator.clipboard.writeText(command);
        copied.value = true;
        status.value = 'Command copied';
    } catch {
        copied.value = false;
        status.value = 'Select the command to copy it manually.';
    }

    clearTimeout(timer);
    timer = setTimeout(resetFeedback, copied.value ? 2000 : 4000);
}

/**
 * Restore the copy icon and clear the status message.
 */
function resetFeedback(): void {
    copied.value = false;
    status.value = '';
}

onUnmounted(() => clearTimeout(timer));
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
    .copy-tip-enter-active {
        transition:
            opacity 160ms ease-out,
            translate 160ms ease-out;
    }
    .copy-tip-leave-active {
        transition:
            opacity 120ms ease-in,
            translate 120ms ease-in;
    }
    .copy-tip-enter-from,
    .copy-tip-leave-to {
        opacity: 0;
        translate: 0 5px;
    }
}
.copy-tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    right: 8px;
    border: 5px solid transparent;
    border-top-color: #101214;
}
</style>
