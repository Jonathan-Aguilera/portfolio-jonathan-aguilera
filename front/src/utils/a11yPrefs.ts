export type FontSize = 'pequeno' | 'mediano' | 'grande';

export interface A11yPrefs {
    fontSize: FontSize;
    forceDarkMode: boolean;
}

const STORAGE_KEY = 'a11y-prefs';
const CHANGE_EVENT = 'a11y-prefs-change';

const DEFAULT_PREFS: A11yPrefs = {
    fontSize: 'mediano',
    forceDarkMode: false,
};

const FONT_SIZE_PX: Record<Exclude<FontSize, 'mediano'>, string> = {
    pequeno: '14px',
    grande: '18px',
};

export function getA11yPrefs(): A11yPrefs {
    if (typeof window === 'undefined') return { ...DEFAULT_PREFS };
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_PREFS };
        const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
        return {
            fontSize: parsed.fontSize ?? DEFAULT_PREFS.fontSize,
            forceDarkMode: parsed.forceDarkMode ?? DEFAULT_PREFS.forceDarkMode,
        };
    } catch {
        return { ...DEFAULT_PREFS };
    }
}

export function applyA11yPrefs(prefs: A11yPrefs): void {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;

    // Escala toda la UI: Tailwind usa rem, así que esto es lo correcto.
    if (prefs.fontSize === 'mediano') {
        html.style.removeProperty('font-size');
    } else {
        html.style.fontSize = FONT_SIZE_PX[prefs.fontSize];
    }

    // Force dark: sólo añadimos. Cuando se apaga, HeaderActions
    // retoma el control del tema normal.
    if (prefs.forceDarkMode) {
        html.classList.add('dark');
    }
}

export function saveA11yPrefs(prefs: A11yPrefs): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    applyA11yPrefs(prefs);
    window.dispatchEvent(
        new CustomEvent<A11yPrefs>(CHANGE_EVENT, { detail: prefs }),
    );
}

export function onA11yPrefsChange(
    cb: (prefs: A11yPrefs) => void,
): () => void {
    if (typeof window === 'undefined') return () => { };
    const handler = (e: Event) => {
        const detail = (e as CustomEvent<A11yPrefs>).detail;
        cb(detail ?? getA11yPrefs());
    };
    window.addEventListener(CHANGE_EVENT, handler);
    return () => window.removeEventListener(CHANGE_EVENT, handler);
}

// Aplicar inmediatamente al importar el módulo (antes del primer paint),
// así no hay "flash" al cargar la página.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    applyA11yPrefs(getA11yPrefs());
}