(() => {
  'use strict';

  const storageKey = 'afd-portal-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function storedTheme() {
    try {
      const value = window.localStorage.getItem(storageKey);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (_error) {
      return null;
    }
  }

  function preferredTheme() {
    return storedTheme() || (system.matches ? 'dark' : 'light');
  }

  function updateButtons(theme) {
    const dark = theme === 'dark';
    const action = dark ? 'Zum hellen Theme wechseln' : 'Zum dunklen Theme wechseln';
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', action);
      button.setAttribute('title', action);
      const label = button.querySelector('[data-theme-label]');
      if (label) label.textContent = dark ? 'Hell' : 'Dunkel';
      const icon = button.querySelector('[data-theme-icon]');
      if (icon) icon.className = `fa-solid ${dark ? 'fa-sun' : 'fa-moon'}`;
    });
  }

  function applyTheme(theme, persist = false) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    root.classList.toggle('dark', normalized === 'dark');
    root.dataset.theme = normalized;
    root.style.colorScheme = normalized;
    if (persist) {
      try {
        window.localStorage.setItem(storageKey, normalized);
      } catch (_error) {
        // Die Umschaltung funktioniert auch ohne Speicherzugriff.
      }
    }
    updateButtons(normalized);
    window.dispatchEvent(new CustomEvent('afd:themechange', { detail: { theme: normalized } }));
    return normalized;
  }

  function toggleTheme() {
    return applyTheme(root.classList.contains('dark') ? 'light' : 'dark', true);
  }

  function init() {
    applyTheme(preferredTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      if (button.dataset.themeBound === 'true') return;
      button.dataset.themeBound = 'true';
      button.addEventListener('click', toggleTheme);
    });
  }

  window.ThemeController = Object.freeze({
    applyTheme,
    toggleTheme,
    init,
    preferredTheme,
    storageKey,
  });

  // Synchron im <head> geladen: verhindert einen hellen Blitz vor dem ersten Paint.
  applyTheme(preferredTheme());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  system.addEventListener('change', (event) => {
    if (!storedTheme()) applyTheme(event.matches ? 'dark' : 'light');
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey) return;
    applyTheme(event.newValue === 'dark' || event.newValue === 'light'
      ? event.newValue
      : (system.matches ? 'dark' : 'light'));
  });
})();
