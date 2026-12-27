# Reso-resizer Popup UI 修复与复测报告（v1.0.6）

- 修复日期：2026-12-27
- 依据：`docs/UI_AUDIT.md`（本地审计报告，Git 忽略）中 Owner 已批准的方案
- UI 修复提交：`afa7db7` `fix: polish popup UI spacing, control heights, and i18n states`
- 上架素材/文档提交：见 `git log --oneline -3` 中本文件所在 commit（本地提交，**未 push / 未 fetch / 未改 remote**）
- 约束确认：popup 宽度保持 **280px**；未改 D8/D9 等非批准项；`docs/ui-audit/` 与 `release/` 不进入版本控制（`.gitignore` 忽略），`store/`、`screenshot/`、`PRIVACY.md` 等上架交付物已纳入 Git。
- 修复后验证证据（本地、gitignored）：
  - 截图：`docs/ui-audit/after/1x/`（39 张）与 `docs/ui-audit/after/` 下的 `*@2x.png`（12 张），共 51 张
  - 度量：`docs/ui-audit/after/metrics-after.json`
  - 旧问题证据保留：`docs/ui-audit/*.png`、`docs/ui-audit/metrics.json`（修复前审计）

---

## 1. 修复清单（按 D 编号）

| 编号 | 状态 | 修复内容 | 涉及文件与行号（修复后） |
| --- | --- | --- | --- |
| **D1** 间距节奏/底部留白 | ✅ 已修 | `.container` `padding:20px; gap:16px`；新增 `.actions` 包裹两按钮 + 状态；`.actions gap:8px`；去除 `.status-message` 负 margin；空状态 `:empty { display:none }`；有状态时距次按钮 10px（gap 8 + margin-top 2）。空状态底部留白=容器 padding 20px，上下左右对称 | `popup.html:83-99`；`popup.css:28-33`、`319-323`、`401-411` |
| **D2** 主/次按钮高度不一致 | ✅ 已修 | 共享规则 `box-sizing:border-box; height:44px; padding:0 16px; line-height:20px; display:flex; align-items:center; justify-content:center`；主按钮 `border:1px solid transparent`；SVG `flex-shrink:0; width/height:18px`；`.button-label { white-space:nowrap }`。disabled/active 高度仍为 44px | `popup.css:325-351`、`354-360`、`370-375`、`386-399` |
| **D3** 日文 custom 标签换行/错位 | ✅ 已修 | 标签缩短为 zh 宽度/高度、en Width/Height、ja 幅/高さ；“逻辑像素”单位写入 hint 开头；`.dimension-inputs { align-items:flex-start }`；label `line-height:16px`；三语标签均一行且顶部对齐 | `popup.html:52,61,65-67`；`popup.css:138-143`、`200-204`；`popup.js:104-106,130-132,156-158` |
| **D4** loading 文案折行/按钮撑高/图标压缩 | ✅ 已修 | 三语 loading 文案缩短：zh 正在调整…/正在截取…；en Resizing.../Capturing...；ja 調整中…/キャプチャ中…；按钮 `height:44px` + `.button-label nowrap` + SVG `flex-shrink:0`。三语 loading-apply / loading-capture 按钮均 44px、图标 18×18、label 1 行 | `popup.js:112-113,138-139,164-165`；`popup.css:325-351` |
| **D5** 状态区高度跳动/line-height | ✅ 已修 | `.status-message { margin:2px 0 0; font-size:12px; line-height:16px; text-wrap:pretty }`；`:empty { display:none }`；有文字时自然增长，无固定 2 行预留。单行 16px 与行高对齐；最大内容高度从 570.41px 降到 498px | `popup.css:401-411` |
| **D6** 缺少显式 line-height / 控件高度随字体变化 | ✅ 已修 | 补显式行高：body 1.4、h3 24px、tab-text 18px、label 16px、setting-title 18px、setting-desc 16px、按钮 20px、status 16px；select/input 固定 `height:40px; padding:0 12px; line-height:20px`。三语关键高度一致：tabs 38、tab-text 30、label 16、输入/下拉 40、按钮 44、setting-title 18、desc 16、viewport 行 53 | `popup.css:24,58,98,141,164-179,304-316,339,404` |
| **D7** Viewport 说明换行/词中断行 | ✅ 已修 | en 说明改为 `Excludes toolbars and bookmarks`，ja 改为 `ツールバー・アドレスバー等を除外`，zh 保持；`.setting-text { flex:1; min-width:0 }`；三语说明均 1 行（宽 154 / 176.17 / 173.48px ≤ 192px），viewport 行高统一 53px，toggle 与文本块中心线一致 | `popup.js:108,134,160`；`popup.css:297-316` |
| **D10** disabled 开关无视觉反馈 | ✅ 已修 | 增加 `.toggle-switch input:disabled { cursor:not-allowed }` 与 `input:disabled + .slider { opacity:.45; cursor:not-allowed }`；应用计算期间开关明显变淡，出错/完成后恢复 opacity 1 | `popup.css:250-252`、`292-295` |
| **D11** × 图标偏下 1.5px（可选） | ✅ 已修 | `.divider { align-self:flex-end; height:40px }` 去掉 `padding-bottom:12px`；× 图标中心与输入框中心完全重合（均为 y=179，输入框 y159 h40，SVG y173 h12） | `popup.css:206-212` |
| **D12** loading 下拉框空白（可选） | ✅ 已修 | 初始 `<select disabled>` + 本地化占位 option（`data-placeholder`，语言切换时同步文案），`renderPresets` 完成后 `disabled=false`；loading 时显示“正在加载配置… / Loading configuration... / 設定を読み込み中…” | `popup.html:40-43`；`popup.js:236-239`、`280`；`popup.css:181-185` |
| **S1** hint 过小/孤字（低风险吸收） | ✅ 部分吸收 | hint 字号 11px→12px、行高 16px；文案缩短为 zh 2 行、en 3 行、ja 3 行，无末行孤字；zh 使用「如 Retina 2x：1280 × 900 → 2560 × 1800」，en `Units: logical pixels...`，ja `単位：論理ピクセル...` | `popup.css:214-219`；`popup.js:106,132,158` |
| **S2** 清理负 margin 魔法数 | ✅ 部分吸收 | 去除 `-8px` 负 margin；未全局重构间距 token（避免扩大改动面） | `popup.css:28-33,319-323,401-411` |
| S3/S4/S5/S6 | ⏭️ 未改 | S3 加载文案与状态重复（已缩短但保留）、S4 disabled 主按钮配色、S5 加宽 popup（Owner 明确保持 280px）、S6 hint 上的 `aria-live` | — |
| **D8** 长预设选项截断 | ⏭️ 未修（按指示不做 D8 大改） | 未改 `config.json` 标签与下拉控件；旧证据 `docs/ui-audit/preset-long-option-*.png` 仍适用；如需修复建议缩短 config 标签或另开任务 | — |
| **D9** preset↔custom 高度变化 | ⏭️ 保留自然变化（按指示不做 D9 大改） | 切换高度差从 zh +55.81 / en +70.81 / ja +73.81 px 降到 **zh +40 / en +56 / ja +56 px**（400 → 440/456/456）；`content-area` 上无效的 `min-height:70px` 已移除 | `popup.css`（删除 `.content-area` 规则） |

说明：原审计 D1–D7、D10 为必须项，全部完成；D11、D12 为可选低风险项，已顺手完成；D8、D9 未修改。

---

## 2. 修复前 → 修复后关键指标对比（真实 Chrome 扩展环境，CSS px）

环境：Chrome 159 Headless（真实加载未打包扩展，真实 `chrome-extension://.../popup.html`，280px 视口，100% 缩放，DPR 1 / 2；`zh` / `en` / `ja` 独立 profile，`--accept-lang` 设置 `navigator.language`）。

### 2.1 间距节奏与底部留白（空状态）

| 指标 | 修复前（三语） | 修复后（三语） |
| --- | --- | --- |
| 容器 padding | 20 / 20 / 20 / 20（但底部另有空状态槽） | 20 / 20 / 20 / 20（对称） |
| 模块间距 header→tabs / tabs→content / content→actions | 20 / 20 / 20 | **16 / 16 / 16**（统一） |
| 主按钮→次按钮 | 20 | **8** |
| 次按钮→状态文字（有状态时） | 12（gap 20 + margin -8） | **10**（gap 8 + margin-top 2） |
| 空状态 status 占位 | 16px 高（始终占位） | **`display:none`（0px，不占位）** |
| 次按钮底部→popup 底部（空状态） | **48**（zh/en/ja 均为 48） | **20**（= padding-bottom，上下左右对称） |
| 次按钮底部→popup 底部（有状态时） | 48（空槽时）/ 49.6+ | 20（状态自然向下增长，底部仍为 20） |
| preset 总高度 | 454 / 454 / 479 | **400 / 400 / 400** |
| custom 总高度 | 509.81 / 524.81 / 552.81 | **440 / 456 / 456** |

`metrics-after.json` 中三语所有状态的 `blockGaps` 均为 `[16,16,16]`，`actionGaps` 为 `apply→capture 8`，有状态时 `capture→status 10`；`top=left=right=containerPaddingBottom=20`。

### 2.2 按钮与控件高度 / 字体行高

| 控件 | 修复前 zh / en / ja | 修复后 zh / en / ja |
| --- | --- | --- |
| 主按钮高度 | 44 / 42 / 45 | **44 / 44 / 44**（含 loading / disabled / success 状态） |
| 次按钮高度 | 46 / 44 / 47 | **44 / 44 / 44**（含 loading 状态） |
| 主/次按钮高度差 | 2 / 2 / 2 | **0 / 0 / 0** |
| loading-apply 主按钮高度 / SVG | 44 / 42 / 45；18×18 | **44 / 44 / 44；18×18 / 18×18 / 18×18** |
| loading-capture 次按钮高度 / SVG 宽度 | 46 / 60 / 68；zh 18 / en 17.70 / ja **14.66** | **44 / 44 / 44；18 / 18 / 18** |
| tabs 高度 / tab-text 高度 | 38/30 / 36/28 / 40/32 | **38/30 三语一致** |
| form label 高度 | 17 / 15 / 18 | **16 三语一致** |
| select / input 高度 | 39 三语 | **40 三语一致**（显式 `height:40px; line-height:20px`） |
| setting-title / setting-desc 行盒 | 18/16 / 16/13 / 20/17 | **18/16 三语一致** |
| viewport 行高度 | 53 / 61 / 73 | **53 三语一致** |
| setting-text 宽度 | 160.47 / 192 / 192 | **192 三语一致**（`flex:1; min-width:0`） |

### 2.3 Custom 标签 / hint / × 对齐

| 指标 | 修复前 | 修复后（zh / en / ja） |
| --- | --- | --- |
| 宽高标签行数 | ja 高さ 2 行（第二行「ル）」）、en 两个均 2 行 | **全部 1 行**（宽度/高度、Width/Height、幅/高さ） |
| 左右标签顶部位置 | ja 右标签比左标签高 18px | **左右均 y=135，h=16（对齐）** |
| 输入框 / × 区域 | 输入框 39px；× 图标中心偏下 1.5px | 输入框 y159 h40；divider y159 h40；SVG y173 h12 → 中心均 179（**完全对齐**） |
| hint 字号 / 行高 | 11px / 15.95px | **12px / 16px** |
| hint 行数 / 每行宽 | zh 3 行 [209,214.33,37.25]；en 3 行；ja 3 行 | zh **2 行** [240,237.61]；en 3 行 [219.14,224.73,199.08]；ja 3 行 [237.02,230.09,188.2]（无 37px 级孤字） |
| hint 块高度 | 47.81 | zh 32；en 48；ja 48 |
| custom content 高度 | zh 188.81 / en 209.81 / ja 227.81 | zh 189 / en 205 / ja 205 |

### 2.4 Viewport 行文案与换行

| 指标 | 修复前 | 修复后 |
| --- | --- | --- |
| en 描述 | 2 行（`Excludes toolbar, address bar, and` / `bookmarks bar`） | **1 行** `Excludes toolbars and bookmarks`（176.17px） |
| ja 描述 | 2 行，在「ブックマ / ークバー」词中断行 | **1 行** `ツールバー・アドレスバー等を除外`（173.48px） |
| zh 描述 | 1 行 154px | 1 行 154px |
| viewport 行高 | 53 / 61 / 73 | **53 / 53 / 53** |
| toggle 与文本中心线 | 居中但行高随语言变化 | 居中一致（preset 中心 250；custom 中心 306） |

### 2.5 状态区 / 错误状态高度与 600px 上限余量

| 状态 | 修复前 zh / en / ja | 修复后 zh / en / ja | 变化 |
| --- | --- | --- | --- |
| preset（空） | 454 / 454 / 479 | 400 / 400 / 400 | −54 / −54 / −79 |
| custom（空） | 509.81 / 524.81 / 552.81 | 440 / 456 / 456 | −69.81 / −68.81 / −96.81 |
| loading / success-apply / loading-apply / loading-capture / success-capture | 454.8 / 454.8 / 479.8（loading-capture 为 454.8 / 470.8 / 500.8） | **426 / 426 / 426（全部一致）** | loading-capture −28.8 / −44.8 / −74.8 |
| error-invalid（custom，2 行） | 527.41 / 542.41 / 570.41 | **482 / 498 / 498** | −45.41 / −44.41 / **−72.41** |
| error-viewport（preset，3–4 行） | 488.39 / 505.19 / 513.39 | **458 / 474 / 458** | −30.39 / −31.19 / −55.39 |
| error-capture（2 行） | 471.59 / 471.59 / 496.59 | **442 / 442 / 442** | −29.59 / −29.59 / −54.59 |
| error-load（2–3 行） | 471.59 / 488.39 / 496.59 | **442 / 458 / 442** | −29.59 / −30.39 / −54.59 |
| 单行状态相对空状态高度差 | +0.80px（16 vs 16.8 行高） | **+26px**（=10px 间距 + 16px 行盒；状态实际不占位、出现时自然增长，无 0.8px 亚像素跳动） | 行盒与 min-height 均 16px 对齐 |
| 最长内容高度 | **570.41**（ja error-invalid，距 600 上限 29.6px） | **498**（zh/en/ja 最大，距 600 上限 **102px**） | 距上限余量 +72.4px |

### 2.6 Disabled 开关视觉 / loading 占位

| 指标 | 修复前 | 修复后 |
| --- | --- | --- |
| loading-apply toggle | `disabled=true`，slider opacity 1，背景 `rgb(79,70,229)`，cursor pointer（无区别） | `disabled=true`，slider **opacity 0.45**，`cursor:not-allowed`（输入与滑块均 not-allowed），视觉明显变淡 |
| error-viewport 后恢复 | — | `disabled=false`，slider opacity 1，背景 `rgb(79,70,229)`，恢复正常 |
| loading 下拉框 | 空白 `<select>`，无文字、可用 | `disabled=true`，显示本地化占位“正在加载配置… / Loading configuration... / 設定を読み込み中…”，加载完成后启用并填充 23 个选项 |
| loading 按钮文案宽度（可用宽度：修复前约 188px；修复后约 180px） | en applying 178.55 / capturing 188.30（折行）；ja applying 179.41 / capturing 191.34（折行） | zh 67.81 / 67.81；en 68.36 / 78.14；ja 53.81 / 95.41（均 1 行，余量 ≥ 84px） |

### 2.7 溢出 / 1x-2x / 历史功能回归

- **溢出**：修复后 39 个 1x 状态 + 12 个 2x 状态共 51 个截图/度量中，越界检测均为空数组；`scrollWidth=280`；无水平滚动条、无裁切。
- **1x vs 2x**：`preset` / `custom` / `preset-viewport-on` / `error-viewport` × zh/en/ja 共 12 组，DPR=2 时 `body` 高度、按钮 44px、控件尺寸与 1x 完全一致（差值 0），2x 截图尺寸为 560×2H。
- **功能回归**（真实扩展环境）：loading→fallback 正常；preset/custom 切换与状态保存正常；Viewport 开关开启触发 apply 及错误路径正常；invalid input 校验正常；apply 成功（360×640）正常；loading-apply 期间 `viewportOnly` 被禁用且 finally 恢复（原有未提交 popup.js 改动保留并验证）；`error-load` fallback 错误样式正常；capture 成功/错误文案正常。
- **静态/逻辑验证**：`manifest.json` version 1.0.6、description 107 字符 ≤132；5 权限 `activeTab/downloads/storage/windows/scripting` 均在代码中实际调用；`config.json` 4 组 23 个预设、默认 `1440x900` 合法；`node --check popup.js` / `popup-core.mjs` 通过；`popup-core.mjs` 冒烟测试（parseResolution、normalizeConfig fallback、normalizeState、getViewportWindowSize、resizeWindow、runCapture）全部通过；源码无外链脚本/`eval`/`new Function`/外部 CSS，唯一 `fetch` 为包内 `chrome.runtime.getURL('config.json')`（HTML/CSS 中的 `http://` 仅 SVG XML namespace 与内联 data URI，不产生网络请求）。

---

## 3. 修复前后截图与度量对照

| 类型 | 修复前（保留） | 修复后（本次新增） |
| --- | --- | --- |
| 截图 | `docs/ui-audit/<state>-<lang>.png`、`*@2x.png`（54 张） | `docs/ui-audit/after/1x/<state>-<lang>.png`（39 张）、`docs/ui-audit/after/*@2x.png`（12 张） |
| 度量 JSON | `docs/ui-audit/metrics.json` | `docs/ui-audit/metrics-after.json` |
| 关键示例 | `preset-zh.png`（454px，底部 48px 空白）、`custom-ja.png`（标签错位）、`loading-capture-ja.png`（按钮 68px、图标压窄） | `after/1x/preset-zh.png`（400px，底部 20px 对称）、`after/1x/custom-ja.png`（标签一行对齐）、`after/1x/loading-capture-ja.png`（按钮 44px、图标 18px） |
| 2x 示例 | `preset-ja@2x.png` | `after/preset-ja@2x.png`（560×800） |

后验截图状态覆盖（每语言 13 个 1x）：`loading`、`preset`、`preset-viewport-on`、`custom`、`custom-viewport-on`、`error-invalid`、`error-viewport`、`error-capture`、`error-load`、`success-apply`、`loading-apply`、`loading-capture`、`success-capture`；另 4 个 @2x：`preset`、`custom`、`preset-viewport-on`、`error-viewport`。

---

## 4. 未修项与残余风险

1. **D8 长预设选项截断（未修，按任务要求不扩大范围）**：`config.json:32` 等长 iPhone 标签在 240px 下拉框中仍会被硬截断（`preset-long-option-*` 旧证据仍适用；修复后控件高度 40px、disabled 样式已更新）。如 Owner 需要，可另开任务缩短 config 标签或自定义下拉显示。
2. **D9 preset↔custom 切换高度变化（保留自然变化）**：修复后差值已缩小为 zh +40px、en +56px、ja +56px；为保持空状态上下对称和紧凑节奏，未人为固定 `content-area` 高度。`min-height:70px` 无效规则已清理。
3. **未做的审美建议**：S3（loading 状态与按钮文案仍同为短文案）、S4（disabled 主按钮 `#9CA3AF` + 白字对比度未调整）、S5（按 Owner 决定保持 280px 不加宽）、S6（`.custom-resolution-hint` 保留 `aria-live="polite"`）。
4. **验证边界（与审计一致）**：
   - 使用 Chrome 159 Headless 下真实加载未打包扩展并打开 `popup.html`，280px 视口模拟弹窗内容区；并非点击工具栏图标弹出的原生 popup 窗口外壳（宽度固定 280px，宽度布局等价；高度按 Chrome 自动高度逻辑测量）。
   - 字体环境为 macOS（PingFang SC / SF NS / Hiragino Kaku Gothic ProN）；**未在 Windows（Segoe UI / Yu Gothic）或 Linux 字体栈下实测**。由于本次已为按钮/标签/tabs/输入/状态补了显式 line-height/固定高度且文案留有 ≥90px 余量，跨平台折行风险已显著降低，但仍建议 Owner 有条件时在 Windows Chrome 目测一次。
   - `loading-apply` / `loading-capture` / `success-capture` 为截取瞬时状态在测试页面临时挂起/mock 对应 chrome API 后真实点击触发 `popup.js` 逻辑；`success-apply` 用 360×640 预设（Headless 虚拟屏幕 800×600 的 bounds 限制）；`error-capture` 的英文 activeTab 错误比常规网页场景短。
   - 未逐一截图验证 hover / active / focus / 键盘操作状态（CSS 仅调整尺寸与间距，焦点/按压样式保持原样）。
5. **商店截图**：`screenshot/{zh,en,ja}-main.png` 已基于修复后的真实 UI 重新生成并验证为 1280×800 24-bit RGB PNG；未使用旧版有间距问题的弹窗截图。

---

## 5. 交付物与 Git 状态

- UI 实现提交：`afa7db7`（`popup.html`、`popup.css`、`popup.js`）
- 上架素材/文档提交（本次）：`manifest.json`、`README.md`、`README.ja.md`、`CHANGELOG.md`、`PRIVACY.md`、`screenshot/{zh,en,ja}-main.png`、`store/CHROME_WEB_STORE.md`、`store/privacy.html`、`store/UI_FIX_REPORT.md`
- 本地构建产物：`release/reso-resizer-v1.0.6.zip`（gitignored，干净可上传包）
- 本地审计/验证证据：`docs/UI_AUDIT.md`、`docs/ui-audit/`（gitignored）
- 未执行：git push / fetch / 修改 remote / 上传 Chrome Web Store / 提交审核
