import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  SUPPORTED_LANGUAGES,
  UI_LANGUAGES,
  getBrowserLang,
  getMessages,
  resolveLanguage
} from '../i18n.mjs';

test('language constants cover supported config and UI languages', () => {
  assert.deepEqual([...SUPPORTED_LANGUAGES].sort(), ['auto', 'en', 'ja', 'zh']);
  assert.deepEqual(UI_LANGUAGES, ['zh', 'ja', 'en']);
});

test('getBrowserLang maps browser locales to supported UI languages', () => {
  const cases = [
    ['zh-CN', 'zh'],
    ['zh-TW', 'zh'],
    ['zh', 'zh'],
    ['ja-JP', 'ja'],
    ['ja', 'ja'],
    ['en-US', 'en'],
    ['en', 'en'],
    ['fr-FR', 'en'],
    ['', 'en'],
    [null, 'en'],
    [123, 'en']
  ];

  for (const [input, expected] of cases) {
    assert.equal(getBrowserLang(input), expected, String(input));
  }
  assert.ok(UI_LANGUAGES.includes(getBrowserLang()));
});

test('resolveLanguage prefers explicit UI languages and falls back to browser language', () => {
  for (const language of UI_LANGUAGES) {
    assert.equal(resolveLanguage(language, 'ja-JP'), language);
  }

  assert.equal(resolveLanguage('auto', 'zh-CN'), 'zh');
  assert.equal(resolveLanguage('auto', 'ja-JP'), 'ja');
  assert.equal(resolveLanguage('auto', 'en-GB'), 'en');
  assert.equal(resolveLanguage('auto', 'fr-FR'), 'en');
  assert.equal(resolveLanguage('fr', 'zh-TW'), 'zh');
  assert.equal(resolveLanguage(undefined, 'ja'), 'ja');
  assert.equal(resolveLanguage('zh-CN', 'ja-JP'), 'ja');
});

test('getMessages returns complete, consistent, non-empty messages for each UI language', () => {
  const referenceKeys = Object.keys(getMessages('en', 'en-US')).sort();
  assert.ok(referenceKeys.length > 0);

  for (const language of UI_LANGUAGES) {
    const messages = getMessages(language, 'en-US');
    assert.deepEqual(Object.keys(messages).sort(), referenceKeys, language);

    for (const key of referenceKeys) {
      assert.equal(typeof messages[key], 'string', `${language}.${key} type`);
      assert.ok(messages[key].trim().length > 0, `${language}.${key} is non-empty`);
    }
  }

  assert.equal(getMessages('zh', 'ja-JP').applyBtn, '应用分辨率');
  assert.equal(getMessages('ja', 'en-US').applyBtn, '解像度を適用');
  assert.equal(getMessages('en', 'zh-CN').applyBtn, 'Apply Resolution');
  assert.equal(getMessages('auto', 'ja-JP').applyBtn, '解像度を適用');
  assert.equal(getMessages('fr', 'zh-CN').applyBtn, '应用分辨率');
  assert.equal(getMessages('zh').appTitle, 'Reso-resizer');
});

test('every static data-i18n key in popup.html exists in all languages', async () => {
  const html = await readFile(new URL('../popup.html', import.meta.url), 'utf8');
  const keys = [...html.matchAll(/\bdata-i18n="([^"]+)"/g)].map((match) => match[1]);

  assert.ok(keys.length > 0);
  assert.equal(new Set(keys).size, keys.length, 'data-i18n keys should not be duplicated');

  const messagesByLanguage = UI_LANGUAGES.map((language) => getMessages(language, 'en-US'));
  for (const key of keys) {
    for (const messages of messagesByLanguage) {
      assert.equal(typeof messages[key], 'string', `missing i18n key: ${key}`);
      assert.ok(messages[key].trim().length > 0, `empty i18n key: ${key}`);
    }
  }
});
