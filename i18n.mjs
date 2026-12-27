export const SUPPORTED_LANGUAGES = new Set(['auto', 'zh', 'ja', 'en']);
export const UI_LANGUAGES = ['zh', 'ja', 'en'];

const FALLBACK_LANGUAGE = 'en';

const MESSAGES = {
  zh: {
    appTitle: 'Reso-resizer',
    preset: '预置',
    custom: '自定义',
    selectResolution: '选择分辨率',
    width: '宽度',
    height: '高度',
    customResolutionHint: '单位：逻辑像素。截图按设备像素比放大（如 Retina 2x：1280 × 900 → 2560 × 1800）。',
    viewportTitle: '仅网页可视区域 (Viewport)',
    viewportDesc: '不包含工具栏、地址栏和书签栏',
    applyBtn: '应用分辨率',
    captureBtn: '截图并保存 Viewport',
    loadingConfig: '正在加载配置…',
    applying: '正在调整…',
    capturing: '正在截取…',
    applySuccess: '分辨率已应用。',
    captureSuccess: '截图已开始保存。',
    captureStepError: '截图失败：',
    saveStepError: '保存失败：',
    invalidInput: '请输入有效的宽度和高度（最小限制为 100 个逻辑像素）。',
    invalidPreset: '当前预置分辨率无效，请重新选择。',
    viewportError: '无法访问当前页面进行精准计算。请在普通网页中使用，Chrome 内部页面和扩展页不受支持。',
    resizeError: '调整窗口大小失败。请确认当前窗口不是最小化、全屏或受系统限制状态。',
    captureError: '截图或保存失败。请确认当前标签页可见，并允许系统弹出保存对话框。',
    loadError: '配置文件不可用，已自动切换为内置安全预设。'
  },
  ja: {
    appTitle: 'レゾリサイズ',
    preset: 'プリセット',
    custom: 'カスタム',
    selectResolution: '解像度を選択',
    width: '幅',
    height: '高さ',
    customResolutionHint: '単位：論理ピクセル。出力はデバイスピクセル比に応じて拡大：Retina 2x では 1280 × 900 が 2560 × 1800 になります。',
    viewportTitle: 'ビューポートのみ',
    viewportDesc: 'ツールバー・アドレスバー等を除外',
    applyBtn: '解像度を適用',
    captureBtn: 'ビューポートを保存',
    loadingConfig: '設定を読み込み中…',
    applying: '調整中…',
    capturing: 'キャプチャ中…',
    applySuccess: '解像度を適用しました。',
    captureSuccess: 'スクリーンショットの保存を開始しました。',
    captureStepError: 'キャプチャ失敗: ',
    saveStepError: '保存失敗: ',
    invalidInput: '有効な幅と高さを入力してください（最小100論理ピクセル）。',
    invalidPreset: '現在のプリセット解像度が無効です。選び直してください。',
    viewportError: '現在のページにアクセスできないため、正確な計算ができません。通常のウェブページでお試しください。',
    resizeError: 'ウィンドウサイズの変更に失敗しました。最小化、全画面、またはOS制限の状態をご確認ください。',
    captureError: 'キャプチャまたは保存に失敗しました。現在のタブが表示中で、保存ダイアログが許可されているか確認してください。',
    loadError: '設定ファイルを読み込めなかったため、内蔵の安全なプリセットに切り替えました。'
  },
  en: {
    appTitle: 'Reso-resizer',
    preset: 'Preset',
    custom: 'Custom',
    selectResolution: 'Select Resolution',
    width: 'Width',
    height: 'Height',
    customResolutionHint: 'Units: logical pixels. Screenshots scale with the device pixel ratio; on Retina 2x, 1280 × 900 becomes 2560 × 1800.',
    viewportTitle: 'Viewport Only',
    viewportDesc: 'Excludes toolbars and bookmarks',
    applyBtn: 'Apply Resolution',
    captureBtn: 'Capture Viewport',
    loadingConfig: 'Loading configuration...',
    applying: 'Resizing...',
    capturing: 'Capturing...',
    applySuccess: 'Resolution applied.',
    captureSuccess: 'Download started.',
    captureStepError: 'Capture failed: ',
    saveStepError: 'Save failed: ',
    invalidInput: 'Please enter valid width and height (minimum 100 logical pixels).',
    invalidPreset: 'The selected preset is invalid. Please choose another one.',
    viewportError: 'Cannot access the current page for precise calculation. Use this on a regular webpage, not on Chrome internal or extension pages.',
    resizeError: 'Failed to resize the browser window. Make sure the window is not minimized, fullscreen, or blocked by system restrictions.',
    captureError: 'Failed to capture or save the screenshot. Make sure the active tab is visible and the save dialog is allowed.',
    loadError: 'The config file could not be loaded, so the extension switched to safe built-in presets.'
  }
};

const validateMessages = () => {
  const referenceKeys = Object.keys(MESSAGES[FALLBACK_LANGUAGE] || {});
  if (referenceKeys.length === 0) {
    throw new Error('i18n: reference language messages are missing');
  }

  for (const language of UI_LANGUAGES) {
    const messages = MESSAGES[language];
    if (!messages || typeof messages !== 'object') {
      throw new Error(`i18n: missing messages for "${language}"`);
    }

    const keys = Object.keys(messages);
    const missingKeys = referenceKeys.filter((key) => !(key in messages));
    const extraKeys = keys.filter((key) => !referenceKeys.includes(key));
    if (missingKeys.length > 0 || extraKeys.length > 0) {
      throw new Error(
        `i18n: key mismatch for "${language}" (missing: ${missingKeys.join(', ') || 'none'}; extra: ${extraKeys.join(', ') || 'none'})`
      );
    }

    for (const key of referenceKeys) {
      const value = messages[key];
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(`i18n: message "${language}.${key}" must be a non-empty string`);
      }
    }
  }
};

validateMessages();

for (const language of UI_LANGUAGES) {
  Object.freeze(MESSAGES[language]);
}
Object.freeze(MESSAGES);

export const getBrowserLang = (
  browserLanguage = globalThis.navigator?.language || globalThis.navigator?.userLanguage || FALLBACK_LANGUAGE
) => {
  const lang = typeof browserLanguage === 'string' ? browserLanguage : '';
  if (lang.startsWith('zh')) return 'zh';
  if (lang.startsWith('ja')) return 'ja';
  return FALLBACK_LANGUAGE;
};

export const resolveLanguage = (language, browserLanguage = getBrowserLang()) => {
  if (UI_LANGUAGES.includes(language)) {
    return language;
  }

  return getBrowserLang(browserLanguage);
};

export const getMessages = (language, browserLanguage = getBrowserLang()) => (
  MESSAGES[resolveLanguage(language, browserLanguage)]
);
