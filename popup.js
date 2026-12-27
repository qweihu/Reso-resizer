import {
  DEFAULTS,
  SAFE_FALLBACK_CONFIG,
  isRestrictedPageError,
  normalizeConfig,
  normalizeState,
  parseResolution,
  resizeWindow,
  runCapture
} from './popup-core.mjs';
import { getBrowserLang, getMessages, resolveLanguage } from './i18n.mjs';

// ==================== Storage Manager ====================
const STORAGE_KEY = 'userState';

const getDefaultState = () => ({
  mode: DEFAULTS.mode,
  presetResolution: null,
  customWidth: DEFAULTS.customWidth,
  customHeight: DEFAULTS.customHeight,
  viewportOnly: DEFAULTS.viewportOnly
});

const saveUserState = (state) => {
  try {
    const stateToSave = {
      ...getDefaultState(),
      ...state
    };
    chrome.storage.local.set({ [STORAGE_KEY]: stateToSave }, () => {
      if (chrome.runtime.lastError) {
        console.error('[Storage] Save error:', chrome.runtime.lastError);
      }
    });
  } catch (error) {
    console.error('[Storage] Failed to save user state:', error);
  }
};

const loadUserState = (callback) => {
  try {
    chrome.storage.local.get(STORAGE_KEY, (result) => {
      if (chrome.runtime.lastError) {
        console.error('[Storage] Load error:', chrome.runtime.lastError);
        callback(null);
        return;
      }
      
      if (result[STORAGE_KEY]) {
        const mergedState = { ...getDefaultState(), ...result[STORAGE_KEY] };
        callback(mergedState);
      } else {
        callback(null);
      }
    });
  } catch (error) {
    console.error('[Storage] Failed to load user state:', error);
    callback(null);
  }
};

const saveCurrentState = () => {
  const modeRadio = document.querySelector('input[name="mode"]:checked');
  if (!modeRadio) {
    console.warn('[Storage] No mode radio button checked');
    return;
  }
  
  const stateToSave = {
    mode: modeRadio.value,
    presetResolution: document.getElementById('preset-select').value,
    customWidth: document.getElementById('custom-width').value,
    customHeight: document.getElementById('custom-height').value,
    viewportOnly: document.getElementById('viewport-only').checked
  };
  
  saveUserState(stateToSave);
};
// ==================== Storage Manager End ====================

document.addEventListener('DOMContentLoaded', () => {
  const modeRadios = document.querySelectorAll('input[name="mode"]');
  const presetSection = document.getElementById('preset-section');
  const customSection = document.getElementById('custom-section');
  const presetSelect = document.getElementById('preset-select');
  const customWidth = document.getElementById('custom-width');
  const customHeight = document.getElementById('custom-height');
  const applyBtn = document.getElementById('apply-btn');
  const captureBtn = document.getElementById('capture-btn');
  const viewportOnlyCheckbox = document.getElementById('viewport-only');
  const statusMessage = document.getElementById('status-message');
  const html = document.documentElement;

  let currentLang = getBrowserLang();
  let t = getMessages(currentLang);
  let isConfigLoaded = false;

  const setButtonState = (button, label, disabled) => {
    button.disabled = disabled;
    button.querySelector('.button-label').textContent = label;
  };

  const setStatus = (message, tone = '') => {
    statusMessage.textContent = message;
    statusMessage.className = 'status-message';
    if (tone) {
      statusMessage.classList.add(`is-${tone}`);
    }
  };

  const getErrorMessage = (error, fallback) => {
    const message =
      error?.message ||
      chrome.runtime?.lastError?.message ||
      fallback;

    return `${message}`.trim();
  };

  const applyLanguage = (lang) => {
    currentLang = resolveLanguage(lang);
    t = getMessages(currentLang);
    html.lang = currentLang;

    document.title = t.appTitle;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const text = t[element.dataset.i18n];
      if (typeof text === 'string') {
        element.textContent = text;
      }
    });
    setButtonState(applyBtn, t.applyBtn, applyBtn.disabled);
    setButtonState(captureBtn, t.captureBtn, captureBtn.disabled);
  };

  const setMode = (mode) => {
    const nextMode = mode === 'custom' ? 'custom' : 'preset';
    modeRadios.forEach((radio) => {
      radio.checked = radio.value === nextMode;
    });
    presetSection.classList.toggle('hidden', nextMode !== 'preset');
    customSection.classList.toggle('hidden', nextMode !== 'custom');
  };

  const renderPresets = (config, savedState = null) => {
    presetSelect.innerHTML = '';

    config.presets.forEach((groupData) => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = groupData.group[currentLang] || groupData.group.en;

      groupData.options.forEach((opt) => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label[currentLang] || opt.label.en;
        optgroup.appendChild(option);
      });

      presetSelect.appendChild(optgroup);
    });

    const presetValues = config.presets.flatMap((groupData) => (
      groupData.options.map((option) => option.value)
    ));
    const state = normalizeState(savedState, presetValues, config.defaultResolution);

    presetSelect.value = state.presetResolution;
    if (!presetSelect.value) {
      presetSelect.selectedIndex = 0;
    }

    customWidth.value = state.customWidth;
    customHeight.value = state.customHeight;
    viewportOnlyCheckbox.checked = savedState
      ? state.viewportOnly
      : Boolean(config.defaultViewportOnly);

    setMode(state.mode);
    presetSelect.disabled = false;
  };

  const loadConfig = () => {
    setButtonState(applyBtn, t.loadingConfig, true);
    setStatus(t.loadingConfig);

    fetch(chrome.runtime.getURL('config.json'))
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then(rawConfig => {
        const { config, usedFallback } = normalizeConfig(rawConfig, SAFE_FALLBACK_CONFIG);
        applyLanguage(config.language);
        
        // 加载用户保存的状态
        loadUserState((savedState) => {
          renderPresets(config, savedState);
          
          isConfigLoaded = true;
          setButtonState(applyBtn, t.applyBtn, false);
          setButtonState(captureBtn, t.captureBtn, false);
          setStatus(usedFallback ? t.loadError : '', usedFallback ? 'error' : '');
        });
      })
      .catch(error => {
        console.error('Failed to load config.json:', error);
        applyLanguage(SAFE_FALLBACK_CONFIG.language);

        // 加载用户保存的状态（即使 config.json 加载失败）
        loadUserState((savedState) => {
          renderPresets(SAFE_FALLBACK_CONFIG, savedState);
          
          isConfigLoaded = true;
          setButtonState(applyBtn, t.applyBtn, false);
          setButtonState(captureBtn, t.captureBtn, false);
          setStatus(t.loadError, 'error');
        });
      });
  };

  applyLanguage(SAFE_FALLBACK_CONFIG.language);
  setButtonState(applyBtn, t.applyBtn, true);
  setButtonState(captureBtn, t.captureBtn, true);

  loadConfig();

  // 模式切换事件
  modeRadios.forEach((radio) => {
    radio.addEventListener('change', (event) => {
      setMode(event.target.value);

      if (isConfigLoaded) {
        setStatus('');
        saveCurrentState();
      }
    });
  });

  // 预置分辨率选择变化事件
  presetSelect.addEventListener('change', () => {
    if (isConfigLoaded) {
      saveCurrentState();
    }
  });

  // 自定义宽高输入变化事件
  customWidth.addEventListener('change', () => {
    if (isConfigLoaded) {
      saveCurrentState();
    }
  });

  customHeight.addEventListener('change', () => {
    if (isConfigLoaded) {
      saveCurrentState();
    }
  });

  const applyResolution = async () => {
    if (!isConfigLoaded) {
      return;
    }

    let targetDimensions;
    const currentMode = document.querySelector('input[name="mode"]:checked').value;

    if (currentMode === 'preset') {
      targetDimensions = parseResolution(presetSelect.value);
      if (!targetDimensions) {
        setStatus(t.invalidPreset, 'error');
        return;
      }
    } else {
      const customValue = `${customWidth.value}x${customHeight.value}`;
      targetDimensions = parseResolution(customValue);
      if (!targetDimensions) {
        setStatus(t.invalidInput, 'error');
        return;
      }
    }

    setButtonState(applyBtn, t.applying, true);
    viewportOnlyCheckbox.disabled = true;
    setStatus(t.applying);

    try {
      const currentWindow = await chrome.windows.getCurrent();
      await resizeWindow({
        currentWindow,
        targetDimensions,
        viewportOnly: viewportOnlyCheckbox.checked,
        measureViewport: async () => {
          const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
          if (!tab?.id) {
            throw new Error('Missing active tab id');
          }

          const [result] = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => ({
              innerWidth: window.innerWidth,
              innerHeight: window.innerHeight
            })
          });

          return result?.result;
        },
        updateWindow: (windowId, size) => chrome.windows.update(windowId, size)
      });

      setStatus(t.applySuccess, 'success');

      // 保存用户状态
      saveCurrentState();
    } catch (error) {
      console.error('Resize failed:', error);

      setStatus(isRestrictedPageError(error) ? t.viewportError : t.resizeError, 'error');
    } finally {
      viewportOnlyCheckbox.disabled = false;
      setButtonState(applyBtn, t.applyBtn, false);
    }
  };

  // Viewport 开关变化时，立即按切换后的模式重新应用分辨率
  viewportOnlyCheckbox.addEventListener('change', () => {
    if (isConfigLoaded) {
      saveCurrentState();
      applyResolution();
    }
  });

  applyBtn.addEventListener('click', applyResolution);

  captureBtn.addEventListener('click', async () => {
    if (!isConfigLoaded) {
      return;
    }

    setButtonState(captureBtn, t.capturing, true);
    setStatus(t.capturing);

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

      await runCapture(
        async () => {
          try {
            return await chrome.tabs.captureVisibleTab(undefined, { format: 'png' });
          } catch (error) {
            const stepError = new Error(
              `${t.captureStepError}${getErrorMessage(error, t.captureError)}`
            );
            stepError.cause = error;
            throw stepError;
          }
        },
        async (dataUrl) => {
          try {
            await chrome.downloads.download({
              url: dataUrl,
              filename: `viewport-${timestamp}.png`,
              saveAs: true
            });
          } catch (error) {
            const stepError = new Error(
              `${t.saveStepError}${getErrorMessage(error, t.captureError)}`
            );
            stepError.cause = error;
            throw stepError;
          }
        }
      );

      setStatus(t.captureSuccess, 'success');
    } catch (error) {
      console.error('Capture failed:', error);
      setStatus(error?.message || t.captureError, 'error');
    } finally {
      setButtonState(captureBtn, t.captureBtn, false);
    }
  });
});
