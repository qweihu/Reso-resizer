import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULTS,
  SAFE_FALLBACK_CONFIG,
  getViewportWindowSize,
  isRestrictedPageError,
  normalizeConfig,
  normalizeState,
  parseResolution,
  resizeWindow,
  runCapture
} from '../popup-core.mjs';

const makeConfig = () => ({
  language: 'auto',
  defaultResolution: '1440x900',
  defaultViewportOnly: false,
  presets: [
    {
      group: { zh: '常用', ja: 'よく使う', en: 'Common' },
      options: [
        {
          value: '1440x900',
          label: { zh: '1440 × 900', ja: '1440 × 900', en: '1440 × 900' }
        },
        {
          value: '1920x1080',
          label: { zh: '1920 × 1080', ja: '1920 × 1080', en: '1920 × 1080' }
        }
      ]
    }
  ]
});

const withConfig = (mutate) => {
  const config = makeConfig();
  mutate(config);
  return config;
};

test('DEFAULTS is frozen and SAFE_FALLBACK_CONFIG uses it as the single source', () => {
  assert.ok(Object.isFrozen(DEFAULTS));
  assert.deepEqual({ ...DEFAULTS }, {
    mode: 'preset',
    presetResolution: '1440x900',
    customWidth: '1920',
    customHeight: '1080',
    viewportOnly: false,
    language: 'auto'
  });
  assert.equal(SAFE_FALLBACK_CONFIG.language, DEFAULTS.language);
  assert.equal(SAFE_FALLBACK_CONFIG.defaultResolution, DEFAULTS.presetResolution);
  assert.equal(SAFE_FALLBACK_CONFIG.defaultViewportOnly, DEFAULTS.viewportOnly);

  const fallback = {};
  const result = normalizeConfig(SAFE_FALLBACK_CONFIG, fallback);
  assert.equal(result.config, SAFE_FALLBACK_CONFIG);
  assert.equal(result.usedFallback, false);
});

test('parseResolution parses valid logical dimensions', () => {
  assert.deepEqual(parseResolution('1440x900'), { width: 1440, height: 900 });
  assert.deepEqual(parseResolution('1920x1080'), { width: 1920, height: 1080 });
  assert.deepEqual(parseResolution('100x100'), { width: 100, height: 100 });
  assert.deepEqual(parseResolution('100x900'), { width: 100, height: 900 });
  assert.deepEqual(parseResolution('1440x100'), { width: 1440, height: 100 });
  assert.deepEqual(parseResolution('0100x0100'), { width: 100, height: 100 });
  assert.deepEqual(
    parseResolution('9007199254740991x9007199254740991'),
    { width: Number.MAX_SAFE_INTEGER, height: Number.MAX_SAFE_INTEGER }
  );
});

test('parseResolution rejects malformed, non-string, unsafe, and too-small values', () => {
  const invalidValues = [
    null,
    undefined,
    1440,
    { width: 1440, height: 900 },
    ['1440x900'],
    '',
    '1440',
    '1440x',
    'x900',
    '1440X900',
    ' 1440x900',
    '1440x900 ',
    '1440*900',
    '1440.5x900',
    '1e3x900',
    '-1440x900',
    '1440x-900',
    '0x0',
    '99x100',
    '100x99',
    '99x99',
    '9007199254740992x100',
    '100x9007199254740992',
    '999999999999999999999999x100'
  ];

  for (const value of invalidValues) {
    assert.equal(parseResolution(value), null, `expected null for ${String(value)}`);
  }
});

test('normalizeState returns defaults for missing or non-object state', () => {
  const expected = {
    mode: 'preset',
    presetResolution: DEFAULTS.presetResolution,
    customWidth: DEFAULTS.customWidth,
    customHeight: DEFAULTS.customHeight,
    viewportOnly: false
  };

  for (const rawState of [undefined, null, 'bad', 42, true]) {
    assert.deepEqual(normalizeState(rawState), expected);
  }
});

test('normalizeState preserves valid saved state', () => {
  const savedState = {
    mode: 'custom',
    presetResolution: '1920x1080',
    customWidth: '1280',
    customHeight: '720',
    viewportOnly: true
  };
  const presets = ['1440x900', '1920x1080', '100x100'];

  assert.deepEqual(normalizeState(savedState, presets, '1440x900'), savedState);
});

test('normalizeState falls back for invalid saved values', () => {
  const presets = ['1440x900', '1920x1080', '100x100'];
  const result = normalizeState(
    {
      mode: 'invalid',
      presetResolution: '1600x900',
      customWidth: 'abc',
      customHeight: '50',
      viewportOnly: 'true'
    },
    presets,
    '1440x900'
  );

  assert.deepEqual(result, {
    mode: 'preset',
    presetResolution: '1440x900',
    customWidth: DEFAULTS.customWidth,
    customHeight: DEFAULTS.customHeight,
    viewportOnly: false
  });

  assert.equal(normalizeState({ viewportOnly: 1 }, presets).viewportOnly, false);
  assert.equal(normalizeState({ mode: null }, presets).mode, 'preset');
});

test('normalizeState selects the configured default preset with safe fallbacks', () => {
  const presets = ['bad', '100x100', '1440x900', '1920x1080', null, ''];
  const validPresets = ['100x100', '1440x900', '1920x1080'];

  assert.equal(
    normalizeState({ presetResolution: '1440x900' }, validPresets, '1440x900').presetResolution,
    '1440x900'
  );
  assert.equal(
    normalizeState({ presetResolution: 'invalid' }, validPresets, '1920x1080').presetResolution,
    '1920x1080'
  );
  assert.equal(
    normalizeState({}, presets, '1440x900').presetResolution,
    '1440x900'
  );
  assert.equal(
    normalizeState({ presetResolution: '1440x900' }, validPresets, '1920x1080').presetResolution,
    '1440x900'
  );
  assert.equal(
    normalizeState({ presetResolution: 'invalid' }, presets, '2560x1440').presetResolution,
    '100x100'
  );
  assert.equal(
    normalizeState({ presetResolution: DEFAULTS.presetResolution }, [], '1440x900').presetResolution,
    DEFAULTS.presetResolution
  );
  assert.equal(
    normalizeState({}, 'not-an-array', '1440x900').presetResolution,
    DEFAULTS.presetResolution
  );
});

test('normalizeState accepts numeric dimensions and preserves valid strings', () => {
  assert.equal(normalizeState({ customWidth: 1280, customHeight: 720 }).customWidth, '1280');
  assert.equal(normalizeState({ customWidth: 1280, customHeight: 720 }).customHeight, '720');
  assert.equal(normalizeState({ customWidth: '0100' }).customWidth, '0100');
  assert.equal(normalizeState({ customWidth: 100 }).customWidth, '100');
  assert.equal(normalizeState({ customWidth: '100' }).customWidth, '100');
  assert.equal(
    normalizeState({ customWidth: '9007199254740991' }).customWidth,
    '9007199254740991'
  );

  const invalidWidths = [
    '99',
    '0',
    '-100',
    '100.5',
    '1e3',
    ' 100',
    '100 ',
    '',
    'abc',
    99,
    100.5,
    -5,
    NaN,
    Infinity,
    null,
    undefined,
    true,
    {},
    9007199254740992,
    '9007199254740992'
  ];
  const invalidHeights = ['99', '100.5', '', null, 99, Infinity, '9007199254740992'];

  for (const customWidth of invalidWidths) {
    assert.equal(
      normalizeState({ customWidth }).customWidth,
      DEFAULTS.customWidth,
      `expected fallback width for ${String(customWidth)}`
    );
  }
  for (const customHeight of invalidHeights) {
    assert.equal(
      normalizeState({ customHeight }).customHeight,
      DEFAULTS.customHeight,
      `expected fallback height for ${String(customHeight)}`
    );
  }
});

test('normalizeConfig accepts a valid config for every supported language', () => {
  for (const language of ['auto', 'zh', 'ja', 'en']) {
    const config = withConfig((value) => {
      value.language = language;
    });
    const fallback = { fallback: true };
    const result = normalizeConfig(config, fallback);

    assert.equal(result.config, config);
    assert.equal(result.usedFallback, false);
  }
});

test('normalizeConfig accepts valid configs with defaults on later presets', () => {
  const config = makeConfig();
  config.defaultResolution = '1920x1080';

  const result = normalizeConfig(config, SAFE_FALLBACK_CONFIG);
  assert.equal(result.config, config);
  assert.equal(result.usedFallback, false);
});

test('normalizeConfig returns the fallback config for unusable configs', () => {
  const invalidConfigs = [
    null,
    undefined,
    'config',
    [],
    withConfig((c) => { c.language = 'fr'; }),
    withConfig((c) => { c.language = 'AUTO'; }),
    withConfig((c) => { delete c.language; }),
    withConfig((c) => { c.defaultResolution = '99x100'; }),
    withConfig((c) => { c.defaultResolution = 'bad'; }),
    withConfig((c) => { delete c.defaultResolution; }),
    withConfig((c) => { c.defaultViewportOnly = 'false'; }),
    withConfig((c) => { c.defaultViewportOnly = 0; }),
    withConfig((c) => { delete c.defaultViewportOnly; }),
    withConfig((c) => { c.presets = []; }),
    withConfig((c) => { c.presets = 'not-an-array'; }),
    withConfig((c) => { delete c.presets; }),
    withConfig((c) => { c.presets = [null]; }),
    withConfig((c) => { delete c.presets[0].group.ja; }),
    withConfig((c) => { c.presets[0].group.en = '   '; }),
    withConfig((c) => { c.presets[0].group.zh = ''; }),
    withConfig((c) => { c.presets[0].group = null; }),
    withConfig((c) => { c.presets[0].options = []; }),
    withConfig((c) => { c.presets[0].options = 'not-an-array'; }),
    withConfig((c) => { c.presets[0].options[0] = null; }),
    withConfig((c) => { c.presets[0].options[0].value = '1440'; }),
    withConfig((c) => { c.presets[0].options[0].value = '99x100'; }),
    withConfig((c) => { delete c.presets[0].options[0].label.ja; }),
    withConfig((c) => { c.presets[0].options[0].label.en = ' '; }),
    withConfig((c) => { c.presets[0].options[0].label = null; }),
    withConfig((c) => { c.defaultResolution = '2560x1440'; })
  ];

  for (const rawConfig of invalidConfigs) {
    const fallback = { fallback: true };
    const result = normalizeConfig(rawConfig, fallback);
    assert.equal(result.config, fallback);
    assert.equal(result.usedFallback, true);
  }
});

test('getViewportWindowSize adds the browser chrome delta to target dimensions', () => {
  assert.deepEqual(
    getViewportWindowSize(
      { width: 1000, height: 800 },
      { width: 900, height: 700 },
      { width: 1440, height: 900 }
    ),
    { width: 1540, height: 1000 }
  );
  assert.deepEqual(
    getViewportWindowSize(
      { width: 500, height: 400 },
      { width: 500, height: 400 },
      { width: 1280, height: 720 }
    ),
    { width: 1280, height: 720 }
  );
  assert.deepEqual(
    getViewportWindowSize(
      { width: 400, height: 300 },
      { width: 500, height: 400 },
      { width: 1280, height: 720 }
    ),
    { width: 1180, height: 620 }
  );
});

test('resizeWindow updates target dimensions directly in standard mode', async () => {
  const updates = [];
  let measureCalled = false;
  const targetDimensions = { width: 1280, height: 720 };

  await resizeWindow({
    currentWindow: { id: 7, width: 1000, height: 800 },
    targetDimensions,
    viewportOnly: false,
    measureViewport: async () => {
      measureCalled = true;
      throw new Error('measureViewport should not run');
    },
    updateWindow: async (windowId, size) => {
      updates.push([windowId, size]);
      return size;
    }
  });

  assert.equal(measureCalled, false);
  assert.deepEqual(updates, [[7, targetDimensions]]);
});

test('resizeWindow compensates for browser chrome in viewport mode', async () => {
  const updates = [];

  await resizeWindow({
    currentWindow: { id: 7, width: 1000, height: 800 },
    targetDimensions: { width: 1440, height: 900 },
    viewportOnly: true,
    measureViewport: async () => ({ innerWidth: 900, innerHeight: 700 }),
    updateWindow: async (windowId, size) => {
      updates.push([windowId, size]);
      return size;
    }
  });

  assert.deepEqual(updates, [[7, { width: 1540, height: 1000 }]]);
});

test('resizeWindow throws when viewport measurement fails', async () => {
  const invalidMeasurements = [
    null,
    undefined,
    {},
    { innerWidth: 0, innerHeight: 700 },
    { innerWidth: 900, innerHeight: 0 },
    { innerWidth: 900 },
    { innerHeight: 700 }
  ];

  for (const measurement of invalidMeasurements) {
    let updateCalled = false;
    await assert.rejects(
      resizeWindow({
        currentWindow: { id: 7, width: 1000, height: 800 },
        targetDimensions: { width: 1440, height: 900 },
        viewportOnly: true,
        measureViewport: async () => measurement,
        updateWindow: async () => {
          updateCalled = true;
        }
      }),
      (error) => error instanceof Error && error.message === 'Viewport measurement failed'
    );
    assert.equal(updateCalled, false);
  }

  let updateCalled = false;
  const measureError = new Error('Missing active tab id');
  await assert.rejects(
    resizeWindow({
      currentWindow: { id: 7, width: 1000, height: 800 },
      targetDimensions: { width: 1440, height: 900 },
      viewportOnly: true,
      measureViewport: async () => {
        throw measureError;
      },
      updateWindow: async () => {
        updateCalled = true;
      }
    }),
    /Missing active tab id/
  );
  assert.equal(updateCalled, false);
});

test('resizeWindow propagates updateWindow failures', async () => {
  await assert.rejects(
    resizeWindow({
      currentWindow: { id: 7, width: 1000, height: 800 },
      targetDimensions: { width: 1280, height: 720 },
      viewportOnly: false,
      measureViewport: async () => ({ innerWidth: 900, innerHeight: 700 }),
      updateWindow: async () => {
        throw new Error('update failed');
      }
    }),
    /update failed/
  );
});

test('runCapture captures first and downloads the captured data URL', async () => {
  const events = [];
  const dataUrl = 'data:image/png;base64,abc';

  await runCapture(
    async () => {
      events.push('capture');
      return dataUrl;
    },
    async (value) => {
      events.push(`download:${value}`);
    }
  );

  assert.deepEqual(events, ['capture', `download:${dataUrl}`]);
});

test('runCapture skips download on capture failure and propagates download failures', async () => {
  let downloadCalled = false;
  await assert.rejects(
    runCapture(
      async () => {
        throw new Error('capture failed');
      },
      async () => {
        downloadCalled = true;
      }
    ),
    /capture failed/
  );
  assert.equal(downloadCalled, false);

  await assert.rejects(
    runCapture(
      async () => 'data:image/png;base64,abc',
      async () => {
        throw new Error('download failed');
      }
    ),
    /download failed/
  );
});

test('isRestrictedPageError matches known restricted-page errors', () => {
  const restrictedMessages = [
    'Cannot access contents of the page.',
    'Missing host permission for the tab',
    'The extensions gallery cannot be scripted.',
    'Frame with ID 0 was removed.',
    'No tab with id: 123.',
    'Viewport measurement failed'
  ];

  for (const message of restrictedMessages) {
    assert.equal(isRestrictedPageError(new Error(message)), true, message);
    assert.equal(isRestrictedPageError({ message }), true, message);
  }
});

test('isRestrictedPageError does not match ordinary resize errors', () => {
  const ordinaryErrors = [
    new Error('Failed to resize the browser window.'),
    new Error('Window is minimized or fullscreen.'),
    new Error('HTTP 500'),
    { message: 'An ordinary failure' },
    { message: 123 },
    { message: null },
    {},
    null,
    undefined,
    'Cannot access'
  ];

  for (const error of ordinaryErrors) {
    assert.equal(isRestrictedPageError(error), false, String(error?.message ?? error));
  }
});
