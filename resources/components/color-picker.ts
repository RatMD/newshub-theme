import ready from '../utilities/ready';

export default async function invokeColorPicker() {
    await ready();
    const root = document.documentElement;
    const controls = document.querySelectorAll<HTMLInputElement>('[data-handle="color-picker"]');
    const key = 'newshub-color-scheme';
    const settings = window['newshub'];
    if (!settings?.enableDarkScheme) return;

    function apply(mode: string) {
        const prev = root.dataset.bsTheme;
        root.dataset.bsTheme = mode;
        controls.forEach(control => control.checked = mode === 'dark');
        if (prev !== mode) {
            document.dispatchEvent(new CustomEvent('newshub:scheme', { detail: { prev, now: mode } }));
        }
    }

    apply(root.dataset.bsTheme || settings.defaultScheme);
    controls.forEach(control => control.addEventListener('change', () => {
        const mode = control.checked ? 'dark' : 'light';
        apply(mode);
        try {
            localStorage.setItem(key, mode);
        } catch {
            // The switch still works when storage is disabled.
        }
    }));
    window.addEventListener('storage', event => {
        if (event.key !== key && event.key !== null) return;
        const mode = event.newValue;
        apply(mode === 'light' || mode === 'dark' ? mode : settings.defaultScheme);
    });
}
