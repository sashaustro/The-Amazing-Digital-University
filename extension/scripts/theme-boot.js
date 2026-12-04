(() => {
  const STORAGE_KEYS = {
    enabled: 'ztu_ext_enabled',
    theme: 'ztu_ext_theme',
    density: 'ztu_ext_density',
    collapsed: 'ztu_ext_sidebar_collapsed',
    customTheme: 'ztu_ext_custom_theme',
    savedThemes: 'ztu_ext_saved_themes',
    uiPrefs: 'ztu_ext_ui_prefs',
    lastDarkState: 'ztu_ext_last_dark',
    lastLightState: 'ztu_ext_last_light'
  };

  const APPLIED_VAR_KEYS = [];

  const safeJsonParse = (raw, fallback) => {
    if (!raw || typeof raw !== 'string') return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  };

  const setTrackedVar = (root, name, value) => {
    root.style.setProperty(name, value);
    APPLIED_VAR_KEYS.push(name);
  };

  const clearInlineVars = (root) => {
    while (APPLIED_VAR_KEYS.length) {
      root.style.removeProperty(APPLIED_VAR_KEYS.pop());
    }
  };

  const stripHeavyFromState = (state) => {
    if (!state || typeof state !== 'object') return state;
    if (!state.customTheme || typeof state.customTheme !== 'object') return state;
    const bg = state.customTheme.bgImage;
    if (typeof bg === 'string' && bg.startsWith('data:')) {
      return { ...state, customTheme: { ...state.customTheme, bgImage: '' } };
    }
    return state;
  };

  const stripHeavyFromSaved = (list) => {
    if (!Array.isArray(list)) return [];
    return list.map((item) => {
      if (!item || typeof item !== 'object' || !item.config) return item;
      const bg = item.config.bgImage;
      if (typeof bg === 'string' && bg.startsWith('data:')) {
        return { ...item, config: { ...item.config, bgImage: '' } };
      }
      return item;
    });
  };

  const notifyQuotaError = () => {
    document.dispatchEvent(new CustomEvent('ztu:storage-error', {
      detail: {
        message: 'Перевищено ліміт сховища браузера: зменшіть розмір шпалер або видаліть зайві збережені теми.'
      }
    }));
  };

  const applyPrefs = (prefs) => {
    const root = document.documentElement;
    const enabled = prefs.enabled !== false;
    root.setAttribute('data-ztu-enabled', enabled ? 'true' : 'false');
    root.setAttribute('data-ztu-theme-pref', prefs.theme || 'light');
    root.setAttribute('data-ztu-density', prefs.density === 'compact' ? 'compact' : 'comfortable');
    root.setAttribute('data-ztu-sidebar', prefs.collapsed ? 'collapsed' : 'expanded');
    const timeFormat = prefs.uiPrefs?.timeFormat === 'stacked' ? 'stacked' : 'inline';
    root.setAttribute('data-ztu-time-format', timeFormat);

    if (!enabled) {
      clearInlineVars(root);
      root.removeAttribute('data-ztu-preset');
      root.removeAttribute('data-ztu-fx');
      root.removeAttribute('data-ztu-fx-speed');
      root.removeAttribute('data-ztu-fx-density');
      root.removeAttribute('data-ztu-glow');
      root.removeAttribute('data-ztu-glass');
      root.removeAttribute('data-ztu-has-bg');
      root.removeAttribute('data-ztu-bg-pattern');
      root.removeAttribute('data-ztu-motion');
      return;
    }

    const T = window.__ZTU_THEMES__;
    if (!T) {
      const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
      root.setAttribute('data-ztu-theme', dark ? 'dark' : 'light');
      return;
    }

    const config = T.buildActiveConfig(prefs);
    const vars = T.deriveCssVars(config);

    root.setAttribute('data-ztu-theme', config.mode);
    root.setAttribute('data-ztu-preset', config.isCustom ? 'custom' : config.presetId);
    root.setAttribute('data-ztu-fx', config.fx || 'none');
    root.setAttribute('data-ztu-fx-speed', String(config.fxSpeed ?? 1));
    root.setAttribute('data-ztu-fx-density', String(config.fxDensity ?? 100));
    root.setAttribute('data-ztu-glow', config.glow || 'none');
    root.setAttribute('data-ztu-glass', config.glass > 0 ? 'true' : 'false');
    root.setAttribute('data-ztu-has-bg', config.bgImage ? 'true' : 'false');
    root.setAttribute('data-ztu-bg-pattern', config.bgPattern || 'none');
    root.setAttribute('data-ztu-motion', config.uiMotion || 'smooth');

    clearInlineVars(root);
    Object.entries(vars).forEach(([k, v]) => setTrackedVar(root, k, v));

    if (config.bgGradient) {
      setTrackedVar(root, '--ztu-bg-gradient', config.bgGradient);
    }

    setTrackedVar(root, '--ztu-bg-blur', `${config.bgBlur || 0}px`);
    setTrackedVar(root, '--ztu-bg-saturate', `${config.bgSaturate ?? 100}%`);
    setTrackedVar(root, '--ztu-bg-scale', String(((config.bgScale || 100) / 100).toFixed(2)));
    setTrackedVar(root, '--ztu-bg-pos', config.bgPos || 'center center');
    setTrackedVar(root, '--ztu-bg-vignette', String(((config.bgVignette || 0) / 100).toFixed(2)));

    if (config.bgImage) {
      const safeUrl = config.bgImage.replace(/["'()\\]/g, (ch) => encodeURIComponent(ch));
      setTrackedVar(root, '--ztu-bg-image', `url("${safeUrl}")`);
      const dimAlpha = (config.bgDim / 100).toFixed(2);
      setTrackedVar(root, '--ztu-bg-dim-color', T.rgba(config.colors.canvas, Number(dimAlpha)));
    }
  };

  const readLocal = () => {
    try {
      const enabledRaw = localStorage.getItem(STORAGE_KEYS.enabled);
      return {
        enabled: enabledRaw === null ? true : enabledRaw !== 'false',
        theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
        density: localStorage.getItem(STORAGE_KEYS.density) || 'comfortable',
        collapsed: localStorage.getItem(STORAGE_KEYS.collapsed) === 'true',
        customTheme: safeJsonParse(localStorage.getItem(STORAGE_KEYS.customTheme), null),
        savedThemes: safeJsonParse(localStorage.getItem(STORAGE_KEYS.savedThemes), []),
        uiPrefs: safeJsonParse(localStorage.getItem(STORAGE_KEYS.uiPrefs), {}),
        lastDarkState: safeJsonParse(localStorage.getItem(STORAGE_KEYS.lastDarkState), null),
        lastLightState: safeJsonParse(localStorage.getItem(STORAGE_KEYS.lastLightState), null)
      };
    } catch {
      return {
        enabled: true,
        theme: 'light',
        density: 'comfortable',
        collapsed: false,
        customTheme: null,
        savedThemes: [],
        uiPrefs: {},
        lastDarkState: null,
        lastLightState: null
      };
    }
  };

  const writeLocal = (prefs) => {
    let quotaHit = false;
    // 1. Write small scalar keys first so they are never lost if a large wallpaper exceeds localStorage quota
    try {
      if (typeof prefs.enabled === 'boolean') localStorage.setItem(STORAGE_KEYS.enabled, String(prefs.enabled));
      if (prefs.theme) localStorage.setItem(STORAGE_KEYS.theme, prefs.theme);
      if (prefs.density) localStorage.setItem(STORAGE_KEYS.density, prefs.density);
      if (typeof prefs.collapsed === 'boolean') localStorage.setItem(STORAGE_KEYS.collapsed, String(prefs.collapsed));
      if (prefs.uiPrefs && typeof prefs.uiPrefs === 'object') {
        localStorage.setItem(STORAGE_KEYS.uiPrefs, JSON.stringify(prefs.uiPrefs));
      }
      if ('lastDarkState' in prefs) {
        const cleanDark = stripHeavyFromState(prefs.lastDarkState);
        if (cleanDark) localStorage.setItem(STORAGE_KEYS.lastDarkState, JSON.stringify(cleanDark));
        else localStorage.removeItem(STORAGE_KEYS.lastDarkState);
      }
      if ('lastLightState' in prefs) {
        const cleanLight = stripHeavyFromState(prefs.lastLightState);
        if (cleanLight) localStorage.setItem(STORAGE_KEYS.lastLightState, JSON.stringify(cleanLight));
        else localStorage.removeItem(STORAGE_KEYS.lastLightState);
      }
    } catch {
      // Storage may be restricted in private frames.
    }

    // 2. Write larger keys last, catching QuotaExceededError independently
    try {
      if (Array.isArray(prefs.savedThemes)) {
        localStorage.setItem(STORAGE_KEYS.savedThemes, JSON.stringify(stripHeavyFromSaved(prefs.savedThemes)));
      }
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) quotaHit = true;
    }

    try {
      if ('customTheme' in prefs) {
        if (prefs.customTheme) localStorage.setItem(STORAGE_KEYS.customTheme, JSON.stringify(prefs.customTheme));
        else localStorage.removeItem(STORAGE_KEYS.customTheme);
      }
    } catch (err) {
      if (err && (err.name === 'QuotaExceededError' || err.code === 22)) {
        quotaHit = true;
        // Fallback: keep custom colors/settings in localStorage without heavy base64 wallpaper
        try {
          if (prefs.customTheme) {
            localStorage.setItem(STORAGE_KEYS.customTheme, JSON.stringify({ ...prefs.customTheme, bgImage: '' }));
          }
        } catch {}
      }
    }

    return quotaHit;
  };

  // Synchronous boot before first paint to prevent FOUC
  applyPrefs(readLocal());

  // Sync with extension storage
  const api = typeof browser !== 'undefined' && browser.storage ? browser : (typeof chrome !== 'undefined' && chrome.storage ? chrome : null);
  const storageGet = (keys, cb) => {
    if (!api?.storage?.local) return;
    let done = false;
    const finish = (res) => {
      if (done) return;
      done = true;
      cb(res || {});
    };
    try {
      const p = api.storage.local.get(keys, finish);
      if (p && typeof p.then === 'function') p.then(finish).catch(() => finish({}));
    } catch {
      finish({});
    }
  };

  const SYNC_KEYS = ['enabled', 'theme', 'density', 'collapsed', 'customTheme', 'savedThemes', 'uiPrefs', 'lastDarkState', 'lastLightState'];

  if (api && api.storage && api.storage.local) {
    storageGet(SYNC_KEYS, (stored) => {
      if (!stored) return;
      const local = readLocal();
      const merged = {
        enabled: typeof stored.enabled === 'boolean' ? stored.enabled : local.enabled,
        theme: stored.theme || local.theme,
        density: stored.density || local.density,
        collapsed: typeof stored.collapsed === 'boolean' ? stored.collapsed : local.collapsed,
        customTheme: 'customTheme' in stored ? stored.customTheme : local.customTheme,
        savedThemes: Array.isArray(stored.savedThemes) ? stored.savedThemes : local.savedThemes,
        uiPrefs: stored.uiPrefs && typeof stored.uiPrefs === 'object' ? stored.uiPrefs : local.uiPrefs,
        lastDarkState: 'lastDarkState' in stored ? stored.lastDarkState : local.lastDarkState,
        lastLightState: 'lastLightState' in stored ? stored.lastLightState : local.lastLightState
      };
      writeLocal(merged);
      applyPrefs(merged);
      document.dispatchEvent(new CustomEvent('ztu:prefs-changed', { detail: merged }));
    });

    if (api.storage.onChanged) {
      api.storage.onChanged.addListener((changes, area) => {
        try {
          if (area !== 'local' || !api.runtime?.id) return;
          const current = readLocal();
          let touched = false;
          SYNC_KEYS.forEach((k) => {
            if (changes[k]) {
              current[k] = changes[k].newValue;
              touched = true;
            }
          });
          if (!touched) return;
          writeLocal(current);
          applyPrefs(current);
          document.dispatchEvent(new CustomEvent('ztu:prefs-changed', { detail: current }));
        } catch {
          // Ignore invalidated extension context after extension reload.
        }
      });
    }
  }

  // React to OS color-scheme changes when theme preference is "system"
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMqChange = () => {
      const current = readLocal();
      if (current.theme === 'system') applyPrefs(current);
    };
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
  }

  window.__ZTU_PREFS__ = {
    read: readLocal,
    applyPreview(previewPrefs) {
      applyPrefs(previewPrefs);
    },
    save(patch) {
      const next = { ...readLocal(), ...patch };
      if (next.lastDarkState) next.lastDarkState = stripHeavyFromState(next.lastDarkState);
      if (next.lastLightState) next.lastLightState = stripHeavyFromState(next.lastLightState);
      if (Array.isArray(next.savedThemes)) next.savedThemes = stripHeavyFromSaved(next.savedThemes);

      const localQuotaHit = writeLocal(next);
      applyPrefs(next);

      let hasExtStorage = false;
      try {
        if (api?.runtime?.id && api.storage?.local) {
          hasExtStorage = true;
          const p = api.storage.local.set(next, () => {
            if (api.runtime?.lastError && /quota/i.test(api.runtime.lastError.message || '')) {
              notifyQuotaError();
            }
          });
          if (p && typeof p.catch === 'function') {
            p.catch((err) => {
              if (err && /quota/i.test(String(err.message || err))) notifyQuotaError();
            });
          }
        }
      } catch {
        // Ignore invalidated extension context when tab wasn't refreshed after reload.
      }

      if (localQuotaHit && !hasExtStorage) {
        notifyQuotaError();
      }

      document.dispatchEvent(new CustomEvent('ztu:prefs-changed', { detail: next }));
      return next;
    }
  };
})();
