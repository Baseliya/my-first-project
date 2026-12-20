/**
 * Демонстраційні розділи (CRM, ART ADMIN, оплата, кабінет батьків).
 * У робочій збірці (`npm run build`) вимкнені: маршрути не існують, код цих сторінок у збірку не потрапляє
 * (прапорець підставляється Vite на етапі збірки, тому його не можна обійти в браузері).
 * Увімкнути для показу: `npm run build:demo` (VITE_DEMO_SECTIONS=1) або `npm run dev`.
 * Не імпортуйте цей файл зі скриптів перевірки (там немає import.meta.env).
 */
export const DEMO_SECTIONS: boolean = import.meta.env.DEV || import.meta.env.VITE_DEMO_SECTIONS === '1';
