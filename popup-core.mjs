import { SUPPORTED_LANGUAGES, UI_LANGUAGES } from './i18n.mjs';

const MIN_DIMENSION = 100;

export const DEFAULTS = Object.freeze({
  mode: 'preset',
  presetResolution: '1440x900',
  customWidth: '1920',
  customHeight: '1080',
  viewportOnly: false,
  language: 'auto'
});

export const SAFE_FALLBACK_CONFIG = {
  language: DEFAULTS.language,
  defaultResolution: DEFAULTS.presetResolution,
  defaultViewportOnly: DEFAULTS.viewportOnly,
  presets: [
    {
      group: { zh: '常用', ja: 'よく使う', en: 'Common' },
      options: [
        { value: DEFAULTS.presetResolution, label: { zh: '1440 × 900', ja: '1440 × 900', en: '1440 × 900' } },
        { value: '1920x1080', label: { zh: '1920 × 1080', ja: '1920 × 1080', en: '1920 × 1080' } },
        { value: '1366x768', label: { zh: '1366 × 768', ja: '1366 × 768', en: '1366 × 768' } }
      ]
    }
  ]
};

const RESTRICTED_PAGE_ERROR_MARKERS = [
  'Cannot access',
  'Missing host permission',
  'gallery cannot be scripted',
  'Frame with ID 0 was removed',
  'No tab with id',
  'Viewport measurement failed'
];

export const isRestrictedPageError = (error) => {
  const message = typeof error?.message === 'string' ? error.message : '';
  return RESTRICTED_PAGE_ERROR_MARKERS.some((marker) => message.includes(marker));
};

const parseDimension = (value) => {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= MIN_DIMENSION ? parsed : null;
};

export const parseResolution = (value) => {
  if (typeof value !== 'string') return null;
  const match = value.match(/^(\d+)x(\d+)$/);
  if (!match) return null;

  const width = parseDimension(match[1]);
  const height = parseDimension(match[2]);
  if (width === null || height === null) return null;

  return { width, height };
};

const normalizeDimension = (value, fallback) => {
  const normalized = typeof value === 'number' ? String(value) : value;
  if (typeof normalized !== 'string' || parseDimension(normalized) === null) return fallback;

  return normalized;
};

export const normalizeState = (
  rawState,
  presetValues = [],
  configuredDefaultPreset = DEFAULTS.presetResolution
) => {
  const state = rawState && typeof rawState === 'object' ? rawState : {};
  const validPresets = Array.isArray(presetValues)
    ? presetValues.filter((value) => parseResolution(value))
    : [];
  const defaultPreset = validPresets.includes(configuredDefaultPreset)
    ? configuredDefaultPreset
    : validPresets[0] || DEFAULTS.presetResolution;

  return {
    mode: state.mode === 'custom' ? 'custom' : DEFAULTS.mode,
    presetResolution: validPresets.includes(state.presetResolution)
      ? state.presetResolution
      : defaultPreset,
    customWidth: normalizeDimension(state.customWidth, DEFAULTS.customWidth),
    customHeight: normalizeDimension(state.customHeight, DEFAULTS.customHeight),
    viewportOnly: state.viewportOnly === true
  };
};

const hasLanguageMap = (value) => (
  value &&
  UI_LANGUAGES.every((language) => typeof value[language] === 'string' && value[language].trim())
);

const isUsableConfig = (config) => {
  if (!config || typeof config !== 'object') return false;
  if (!SUPPORTED_LANGUAGES.has(config.language)) return false;
  if (!parseResolution(config.defaultResolution)) return false;
  if (typeof config.defaultViewportOnly !== 'boolean') return false;
  if (!Array.isArray(config.presets) || config.presets.length === 0) return false;

  const presetValues = [];
  for (const presetGroup of config.presets) {
    if (!hasLanguageMap(presetGroup?.group)) return false;
    if (!Array.isArray(presetGroup.options) || presetGroup.options.length === 0) return false;

    for (const option of presetGroup.options) {
      if (!parseResolution(option?.value) || !hasLanguageMap(option?.label)) {
        return false;
      }
      presetValues.push(option.value);
    }
  }

  return presetValues.includes(config.defaultResolution);
};

export const normalizeConfig = (rawConfig, fallbackConfig) => {
  if (!isUsableConfig(rawConfig)) {
    return { config: fallbackConfig, usedFallback: true };
  }

  return { config: rawConfig, usedFallback: false };
};

export const getViewportWindowSize = (windowSize, viewportSize, targetSize) => ({
  width: targetSize.width + (windowSize.width - viewportSize.width),
  height: targetSize.height + (windowSize.height - viewportSize.height)
});

export const resizeWindow = async ({
  currentWindow,
  targetDimensions,
  viewportOnly,
  measureViewport,
  updateWindow
}) => {
  let windowSize = targetDimensions;

  if (viewportOnly) {
    const currentViewport = await measureViewport();
    if (!currentViewport?.innerWidth || !currentViewport?.innerHeight) {
      throw new Error('Viewport measurement failed');
    }

    windowSize = getViewportWindowSize(
      { width: currentWindow.width, height: currentWindow.height },
      { width: currentViewport.innerWidth, height: currentViewport.innerHeight },
      targetDimensions
    );
  }

  await updateWindow(currentWindow.id, windowSize);
};

export const runCapture = async (capture, download) => {
  const dataUrl = await capture();
  await download(dataUrl);
};
