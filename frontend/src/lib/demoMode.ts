/** Demo controls are for the local development frontend, never public builds. */
export const demoEnabled = import.meta.env.DEV && import.meta.env.VITE_ENABLE_DEMO_MODE === 'true';
