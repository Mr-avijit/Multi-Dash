/**
 * userPrefs Utility
 * Manages local user preferences and syncs with the server if available.
 */

import { UserData } from './api';

export const userPrefs = {
    // ── Dark Mode ─────────────────────────────────────────────────────────────
    getDarkMode(): boolean {
        const saved = localStorage.getItem('resourcepen_dark_mode');
        if (saved !== null) return saved === 'true';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    },

    setDarkMode(value: boolean) {
        localStorage.setItem('resourcepen_dark_mode', String(value));
        window.dispatchEvent(new Event('dark-mode-update'));
    },

    // ── Sidebar ──────────────────────────────────────────────────────────────
    getSidebarCollapsed(): boolean {
        return localStorage.getItem('sidebar_collapsed') === 'true';
    },

    setSidebarCollapsed(value: boolean) {
        localStorage.setItem('sidebar_collapsed', String(value));
    },

    // ── Accent Color ──────────────────────────────────────────────────────────
    getAccentColor(): string {
        return localStorage.getItem('resourcepen_accent_color') || 'indigo';
    },

    setAccentColor(value: string) {
        localStorage.setItem('resourcepen_accent_color', value);
        document.documentElement.setAttribute('data-accent', value);
    },

    // ── Border Radius ──────────────────────────────────────────────────────────
    getBorderRadius(): string {
        return localStorage.getItem('resourcepen_border_radius') || 'xl';
    },

    setBorderRadius(value: string) {
        localStorage.setItem('resourcepen_border_radius', value);
        document.documentElement.style.setProperty('--radius',
            value === 'none' ? '0px' :
                value === 'sm' ? '0.25rem' :
                    value === 'md' ? '0.5rem' :
                        value === 'lg' ? '0.75rem' :
                            value === 'xl' ? '1rem' : '1.5rem'
        );
    },

    // ── Animation Mode ─────────────────────────────────────────────────────────
    getAnimationMode(): string {
        return localStorage.getItem('resourcepen_animation_mode') || 'smooth';
    },

    setAnimationMode(value: string) {
        localStorage.setItem('resourcepen_animation_mode', value);
    },

    // ── Toast Settings ─────────────────────────────────────────────────────────
    getToastPosition(): string {
        return localStorage.getItem('resourcepen_toast_position') || 'bottom-center';
    },

    setToastPosition(value: string) {
        localStorage.setItem('resourcepen_toast_position', value);
        window.dispatchEvent(new Event('toast-settings-update'));
    },

    getToastStyle(): string {
        return localStorage.getItem('resourcepen_toast_style') || 'pill';
    },

    setToastStyle(value: string) {
        localStorage.setItem('resourcepen_toast_style', value);
        window.dispatchEvent(new Event('toast-settings-update'));
    },

    // ── Regional ──────────────────────────────────────────────────────────────
    getCountry(): string {
        return localStorage.getItem('resourcepen_country') || 'us';
    },

    setCountry(value: string) {
        localStorage.setItem('resourcepen_country', value);
    },

    // ── Initialization ────────────────────────────────────────────────────────
    initializeFromUser(user: UserData) {
        if (user.dark_mode !== undefined) this.setDarkMode(user.dark_mode);
        if (user.accent_color) this.setAccentColor(user.accent_color);
        if (user.border_radius) this.setBorderRadius(user.border_radius);
        if (user.animation_mode) this.setAnimationMode(user.animation_mode);
        if (user.toast_position) this.setToastPosition(user.toast_position);
        if (user.toast_style) this.setToastStyle(user.toast_style);
    }
};
