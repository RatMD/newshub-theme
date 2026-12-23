import ready from '../utilities/ready';

ready(() => {
    const form = document.querySelector<HTMLFormElement>('[data-archive-picker]');
    if (!form) return;

    const period = form.querySelector<HTMLSelectElement>('[name="period"]')!;
    const year = form.querySelector<HTMLSelectElement>('[data-year]')!;
    const month = form.querySelector<HTMLSelectElement>('[data-month]')!;
    const day = form.querySelector<HTMLInputElement>('[name="pick"]')!;

    // Keep the original date field as the sole date submitted to October.
    function syncPeriod() {
        const value = day.value || day.max;
        day.hidden = period.value !== 'day';
        year.hidden = !day.hidden;
        month.hidden = period.value !== 'month';
        if (day.hidden) {
            year.value = value.slice(0, 4);
            month.value = value.slice(5, 7);
            syncDate();
        }
    }

    function syncDate() {
        const lastMonth = year.value === day.max.slice(0, 4) ? day.max.slice(5, 7) : '12';
        for (const option of Array.from(month.options)) {
            option.disabled = option.value > lastMonth;
        }
        if (month.value > lastMonth) month.value = lastMonth;

        const lastDay = new Date(Date.UTC(Number(year.value), Number(month.value), 0)).getUTCDate();
        const number = Math.min(Number(day.value.slice(8)) || 1, lastDay);
        const value = `${year.value}-${month.value}-${String(number).padStart(2, '0')}`;
        day.value = value > day.max ? day.max : value;
    }

    period.addEventListener('change', syncPeriod);
    year.addEventListener('change', syncDate);
    month.addEventListener('change', syncDate);
    window.addEventListener('pageshow', syncPeriod);
    syncPeriod();
});
