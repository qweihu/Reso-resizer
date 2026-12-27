# Reso-resizer Chrome Web Store 上架清单

> 版本：`1.0.6`（本地准备完成，**尚未上传、尚未提交审核、尚未发布**）
> 适用对象：Owner。标有 `[OWNER TO FILL]` 的占位符必须由 Owner 补充或确认。
> 本文档位于受 Git 跟踪的 `store/` 目录；UI 审计与修复记录见 `store/UI_FIX_REPORT.md`（详细审计证据在本地被忽略的 `docs/ui-audit/`）。

## 1. 上架资产清单

| 资产 | 路径 | 状态 |
| --- | --- | --- |
| 扩展清单 | `manifest.json` | MV3，版本 `1.0.6`，description 107 字符（≤132），权限 5 项且均有实际用途 |
| 商店图标 | `icons/icon128.png` | 128 × 128 RGBA PNG，可用 |
| 运行图标 | `icons/icon16.png` / `icon32.png` / `icon48.png` | 均存在 |
| 商店截图（英文） | `screenshot/en-main.png` | 1280 × 800 RGB PNG（24-bit，无透明通道），基于修复后最终 UI 重新生成 |
| 商店截图（中文） | `screenshot/zh-main.png` | 1280 × 800 RGB PNG（24-bit，无透明通道），基于修复后最终 UI 重新生成 |
| 商店截图（日文） | `screenshot/ja-main.png` | 1280 × 800 RGB PNG（24-bit，无透明通道），基于修复后最终 UI 重新生成 |
| 扩展界面截图（修复后验证） | `docs/ui-audit/after/` | 本地审计证据（gitignored）：39 张 1x + 12 张 2x 真实扩展截图；旧问题证据保留在 `docs/ui-audit/` 根目录 |
| 隐私政策 Markdown | `PRIVACY.md` | 中英双语，**联系方式、源码 URL、公开 URL 为占位符，需 Owner 补充并公开发布** |
| 隐私政策可发布页面 | `store/privacy.html` | 与 `PRIVACY.md` 内容一致的双语静态页面，可直接托管到 GitHub Pages 等 HTTPS 站点（占位符需替换） |
| 发布压缩包 | `release/reso-resizer-v1.0.6.zip` | manifest 位于 zip 根目录，仅运行所需文件 + 说明文档，无 `.DS_Store` / 截图 / docs / store |
| 上架清单（本文档） | `store/CHROME_WEB_STORE.md` | 受 Git 跟踪 |
| UI 修复与复测报告 | `store/UI_FIX_REPORT.md` | 受 Git 跟踪，含前后指标对比与未修项 |
| 本地审计报告 | `docs/UI_AUDIT.md` | 本地文档（gitignored），已追加修复/复测索引 |

### 商店截图生成方式（真实性说明）

三张 1280 × 800 截图（`screenshot/en-main.png`、`zh-main.png`、`ja-main.png`）中的右侧弹窗画面，全部来自**修复后的最终 UI** 在真实 Chrome 159 扩展环境（加载未打包扩展，真实 `popup.html` / `popup.css` / `popup.js` / `popup-core.mjs` / `i18n.mjs` / `config.json`，280px 宽度、DPR 2x）中的实际渲染结果，再按 1.5 倍等比缩放放入 1280 × 800 品牌画布；左侧品牌文案与截图语言一致。没有使用旧版有间距问题的弹窗截图，没有绘制不存在的控件或功能，画布仅使用系统字体与内联 SVG/内嵌图标/弹窗截图，无外部资源。

## 2. 商店 Listing 文案

### 2.1 名称（Name，上限 45 字符）

```text
Reso-resizer
```

### 2.2 简短描述（Summary，上限 132 字符）

与 `manifest.json` 的 `description` 保持一致（107 字符）：

```text
Resize browser windows to exact pixel dimensions, with device presets, viewport-only mode, and PNG capture.
```

其他语言商店文案建议（如启用本地化 listing）：

- 中文（简体）：
  ```text
  一键把浏览器窗口调整到精确像素尺寸，支持设备预设、仅网页可视区域模式与 PNG 截图保存。
  ```
- 日本語：
  ```text
  ブラウザウィンドウを正確なピクセルサイズに調整。デバイスプリセット、ビューポートのみモード、PNG 保存に対応。
  ```

### 2.3 详细描述（英文，建议作为默认语言）

```text
Reso-resizer resizes your Chrome browser window to exact dimensions, so every screenshot comes out the same size and every layout can be checked at the width you care about.

FEATURES
• Logical-pixel precision — enter browser dimensions in CSS pixels (device-independent pixels), not physical Retina pixels.
• Presets and custom sizes — pick common desktop, iPhone, Android, and tablet resolutions, or type any width and height (minimum 100 logical pixels).
• Viewport-only mode — resize so the visible webpage area matches the target size, compensating for browser toolbars, the address bar, and the bookmarks bar.
• Instant mode switching — toggling Viewport-only mode immediately reapplies the current resolution using the new mode.
• One-click PNG capture — capture the visible viewport and save it as a PNG through Chrome's save dialog. Output resolution follows your device pixel ratio (for example, 1280 × 900 exports as 2560 × 1800 on a Retina 2x display).
• Three languages — the interface automatically switches between Chinese, Japanese, and English based on your browser language.
• Remembers your settings — last mode, preset, custom width and height, and Viewport setting are saved locally and restored next time.
• Config-driven presets — all presets live in a bundled config.json, with no remote code and no network requests.

HOW IT WORKS
• Standard mode resizes the whole browser window directly with Chrome's windows API.
• Viewport-only mode reads window.innerWidth and window.innerHeight from the current tab, calculates the space used by browser chrome, and applies compensation so the visible content area matches the target size.
• Screenshot output uses logical pixels at input time and is scaled by the device pixel ratio when exported.

PRIVACY
Reso-resizer runs entirely on your device. Settings are stored locally with chrome.storage.local. The extension reads only the viewport dimensions of the active tab when you use Viewport-only mode, and captures the visible tab only when you click Capture Viewport. Screenshots are saved only to your local Downloads folder through Chrome's downloads API. Nothing is uploaded, shared, sold, or tracked, and there is no analytics or remote code.

PERMISSIONS
• activeTab — temporarily access the page you are viewing after you click the extension, to measure the viewport and capture the visible tab.
• scripting — measure window.innerWidth / window.innerHeight in the active tab for Viewport-only mode.
• windows — read and resize the current browser window.
• storage — save your settings locally in the browser.
• downloads — save the captured PNG to your device.

ISSUES / SOURCE
[OWNER TO FILL: public repository or support URL]
```

### 2.4 详细描述（中文，可选本地化）

```text
Reso-resizer 可以把 Chrome 浏览器窗口调整到精确尺寸，让每张截图大小一致，也方便在指定宽度下检查页面布局。

功能特点
• 逻辑像素精准控制：输入浏览器逻辑像素（CSS px），而不是 Retina 屏幕的物理像素。
• 预置与自定义双模式：内置常用桌面、iPhone、Android、平板尺寸，也可手动输入任意宽高（最小 100 逻辑像素）。
• 仅网页可视区域（Viewport）模式：自动排除工具栏、地址栏、书签栏占用的空间，让网页内容区匹配目标尺寸。
• 即时模式切换：切换 Viewport 开关后立即按新模式重新应用当前分辨率。
• 一键截图保存：截取当前可视区域，并通过系统保存对话框保存为 PNG。输出尺寸随设备像素比放大，例如 Retina 2x 下 1280 × 900 导出为 2560 × 1800。
• 三语界面：根据浏览器语言自动切换中文、日文、英文。
• 自动记忆设置：上次使用的模式、预置、自定义宽高和 Viewport 开关会保存在本地，下次打开自动恢复。
• 配置驱动：所有预置集中在扩展内置的 config.json 中，不使用远程代码，不发起网络请求。

隐私
Reso-resizer 完全在本地运行。设置仅通过 chrome.storage.local 保存在你的设备上；仅在你使用 Viewport 模式时读取当前标签页的可视区域宽高，仅在你点击“截图并保存 Viewport”时截取当前标签页；PNG 只通过 Chrome 下载接口保存到本机下载目录。不上传、不共享、不出售、不追踪，也没有分析和远程代码。

权限说明
• activeTab：点击扩展后临时访问当前页面，用于测量可视区域和截取当前标签页。
• scripting：在 Viewport 模式下测量当前标签页的 innerWidth / innerHeight。
• windows：读取并调整当前浏览器窗口尺寸。
• storage：在浏览器本地保存设置。
• downloads：把截图 PNG 保存到本机。

问题反馈 / 源码
[OWNER TO FILL: 公开仓库或支持链接]
```

### 2.5 类别与语言建议

- **Category**：`Developer Tools`（首选；备选 `Productivity`）。
- **Primary language**：English；可在 Store listing 中增加 Chinese (Simplified) 与 Japanese 本地化文案。
- **Store icon**：使用包内 `icons/icon128.png`；若后台上传单独图标，使用同一文件。
- **截图顺序建议**：`en-main.png`（默认语言第一张）→ `zh-main.png` → `ja-main.png`。三张均为 1280 × 800，符合 Chrome Web Store 截图尺寸要求（1280 × 800 或 640 × 400，PNG/JPEG，建议 24-bit PNG 且无透明通道）。
- **截图说明文字（如需填写）**：
  - `en-main.png`: "Resize your browser to the exact pixel"
  - `zh-main.png`: "精准控制浏览器窗口尺寸"
  - `ja-main.png`: "ブラウザウィンドウを正確なサイズに"

### 2.6 单一用途说明（Single Purpose）

```text
Reso-resizer has a single purpose: resize the Chrome browser window to exact user-specified dimensions and capture the current viewport as a PNG image. All features (presets, custom sizes, viewport-only compensation, and screenshot capture) directly serve this resizing-and-capture purpose.
```

## 3. 权限 justification（5 个权限逐项）

所有权限均已在 `popup.js` 中实际使用；未声明任何 `host_permissions`、`tabs`、`<all_urls>` 或后台 service worker。不建议也无需再增加任何权限。

| 权限 | 建议填写的英文 justification | 代码中的用途 |
| --- | --- | --- |
| `activeTab` | `Grants temporary access to the active page only after the user clicks the extension, so Viewport-only mode can measure the page viewport (window.innerWidth/innerHeight) and Capture Viewport can capture the visible tab. No access is retained on other pages or after the popup closes.` | 配合 `chrome.scripting.executeScript` 注入测量脚本；配合 `chrome.tabs.captureVisibleTab` 截取当前标签页（两者都需要 activeTab 或更宽的主机权限，选择最小化的 activeTab）。 |
| `scripting` | `Runs a one-line script in the active tab, only when the user enables Viewport-only mode or clicks Apply Resolution, to read window.innerWidth and window.innerHeight. These two numbers are used only to calculate the browser chrome offset. No page content is read or transmitted.` | `chrome.scripting.executeScript` 返回 `{ innerWidth, innerHeight }`。 |
| `windows` | `Reads the current browser window's outer size and resizes that window to the target dimensions chosen by the user.` | `chrome.windows.getCurrent()`、`chrome.windows.update(windowId, { width, height })`。 |
| `storage` | `Saves the user's own extension settings (mode, preset resolution, custom width/height, Viewport-only switch) locally via chrome.storage.local so they are restored next time. Data never leaves the device.` | `chrome.storage.local.get/set`，键为 `userState`。 |
| `downloads` | `Saves the screenshot PNG captured by the user to the local Downloads folder through Chrome's download flow with the system save dialog. The extension does not download anything from the network.` | `chrome.downloads.download({ url: dataUrl, filename: 'viewport-<timestamp>.png', saveAs: true })`。 |

## 4. Privacy practices 建议答案

- **Single purpose**：使用第 2.6 节文案。
- **Permission justification**：逐个粘贴第 3 节表格中的 justification。
- **Are you using remote code?**：`No, I am not using remote code.`（扩展包内无 `<script src="http...">`、无 `eval`/`new Function`、无外部 CSS/字体/图片、无网络请求；唯一的 `fetch` 读取包内 `chrome.runtime.getURL('config.json')`。）
- **Data collection（数据收集勾选项）**：全部**不勾选**（无个人身份、健康、财务、认证、通信、位置、网页历史、用户活动、网站内容等）。可在说明中补充：`Reso-resizer stores user settings locally with chrome.storage.local and does not transmit them. Viewport dimensions and screenshots are processed on-device only when the user clicks the corresponding button.`
- **数据使用认证三条**：
  - 不出售或转让给第三方：勾选/同意。
  - 不用于与扩展单一用途无关的目的：勾选/同意。
  - 不用于判定信用度或放贷：勾选/同意。
- **Privacy policy URL**：`[OWNER TO FILL: 公开可访问的 HTTPS URL，例如 https://<owner>.github.io/Reso-resizer/privacy.html 或公开仓库 Pages 上的 store/privacy.html]`。前提：先替换 `PRIVACY.md` 与 `store/privacy.html` 中全部 `[OWNER TO FILL: ...]` 占位符，并确认未登录浏览器也能打开。
- **Homepage / Support URL（可选但建议）**：`[OWNER TO FILL: 公开仓库或 Issues 页面]`。
- **Content rating / 问卷**：不属于成人内容；无暴力、色情、赌博、医疗等功能。按后台问卷如实选择“无”。

## 5. 打包与上传步骤

### 5.1 本地重新打包（如需重建）

```sh
cd /Users/keita/Coding/Reso-resizer
rm -f release/reso-resizer-v1.0.6.zip
zip -r -X release/reso-resizer-v1.0.6.zip \
  manifest.json popup.html popup.css popup.js i18n.mjs popup-core.mjs config.json \
  icons/icon16.png icons/icon32.png icons/icon48.png icons/icon128.png \
  LICENSE README.md README.ja.md CHANGELOG.md PRIVACY.md
unzip -l release/reso-resizer-v1.0.6.zip
```

要求：`manifest.json` 位于 zip 根目录；不包含 `.DS_Store`、`__MACOSX`、`screenshot/`、`docs/`、`store/`、`release/`、`test/` 或仅用于开发测试的 `package.json`；`manifest.json` 的 `version` 为 `1.0.6`，description 107 字符 ≤132。

### 5.2 上传到 Chrome Web Store

1. 打开 <https://chrome.google.com/webstore/devconsole>，使用已注册并开启 2FA 的开发者账号登录。
2. 首次使用需完成开发者注册（一次性 $5）并填写开发者名称、联系邮箱、地址等账户信息。
3. 点击 **New item / 新增项目**，上传 `release/reso-resizer-v1.0.6.zip`。
4. **Store listing**：按第 2 节填写名称、简短描述、详细描述；选择类别 `Developer Tools`；上传 3 张 1280 × 800 截图（`screenshot/en-main.png`、`zh-main.png`、`ja-main.png`）；图标使用包内 128 × 128 图标（必要时上传同一文件）；可添加 zh / ja 本地化 listing。
5. **Privacy practices**：按第 4 节填写单一用途、权限 justification、远程代码为 No、数据收集全部不勾选、填写公开隐私政策 URL 并完成认证勾选。
6. **Distribution**：选择可见范围（Public），确认遵守开发者计划政策；填写账号/地区等信息。
7. **Submit for review**：检查预览和警告，提交审核。审核期间如收到 Google 询问，重点说明：`activeTab` 与 `scripting` 只在用户点击后读取 `innerWidth`/`innerHeight`，`downloads` 只保存本地截图 PNG，全部数据留在本机。
8. 审核通过后发布；发布后更新仓库/README 的商店链接（该项需 Owner 在公开仓库操作）。

### 5.3 发布隐私政策页面（Owner 操作）

`store/privacy.html` 是可独立发布的静态页面（无外部资源、中英双语）。Owner 可：

1. 替换 `PRIVACY.md` 与 `store/privacy.html` 中全部 `[OWNER TO FILL: ...]` 占位符（联系邮箱、公开仓库/Issue 地址、隐私政策公开 URL）。
2. 将 `store/privacy.html` 部署到公开可访问的 HTTPS 地址（例如 GitHub Pages，路径 `/privacy.html`；或把 `PRIVACY.md` 发布为公开页面）。
3. 在无痕/未登录浏览器确认可打开后，把该 URL 填入 Chrome Web Store 的 Privacy policy URL。

## 6. 审核注意点

- **权限最小化**：5 个权限全部有直接用途，且无主机权限、无后台脚本、无网络访问。审核员若质疑 `scripting`，可指向 `popup.js` 中 `measureViewport` 的 `executeScript` 只返回 `innerWidth`/`innerHeight`。
- **`downloads` 与数据 URL**：截图通过 `data:` URL 交给 `chrome.downloads.download`，不涉及网络下载；`saveAs: true` 会弹出系统保存对话框。
- **远程代码**：`config.json` 随包内置；无 CDN、无外链脚本、无内联事件处理器；MV3 默认 CSP 不变。
- **单一用途明确**：调整窗口尺寸 + 截图保存，两者围绕“固定尺寸截图”同一用途。
- **隐私政策可访问**：必须公开 HTTPS 且无需登录；`PRIVACY.md` / `store/privacy.html` 中占位符未替换会被拒绝或要求补件。
- **截图真实性**：三张图右侧均来自修复后的真实扩展弹窗界面（真实 Chrome 扩展环境、真实 `popup.*` 与 `config.json`），仅添加品牌说明文字与装饰背景；未展示不存在的功能。界面语言与截图语言一致（中文 / 英文 / 日文）。
- **描述长度**：`manifest.json` description 107 字符；商店后台另有 132 字符上限，请勿粘贴超出限制的文案。
- **版本**：`manifest.json` 为 `1.0.6`；`README.md`、`README.ja.md`、`CHANGELOG.md` 已同步。

## 7. 剩余 Owner 必做事项

- [ ] 注册 Chrome Web Store 开发者账号（一次性 $5）并开启 2FA，完善账号名称、联系邮箱、地址等账户信息。
- [ ] 将 `PRIVACY.md` 与 `store/privacy.html` 中 `[OWNER TO FILL: ...]`（联系邮箱、公开仓库/Issue URL、隐私政策公开 URL）替换为真实信息，并发布到公开可访问的 HTTPS 地址（例如 GitHub Pages）；确认未登录可访问。
- [ ] 确认是否要把本地 commit 推送到公开仓库并创建 GitHub Release `v1.0.6`（本次按要求**未 push / 未 fetch / 未改 remote**；README 中 "Releases" 下载说明依赖该 Release 上线）。
- [ ] 在 Chrome Web Store 后台上传 `release/reso-resizer-v1.0.6.zip`。
- [ ] 按第 2–4 节填写 listing、截图、权限 justification、Privacy practices 与公开隐私政策 URL；补齐 `[OWNER TO FILL: public repository or support URL]` 文案占位符。
- [ ] 检查商店预览（图标、截图顺序、短描述长度、本地化语言），提交审核并回复可能的审核问题。
- [ ] 审核通过后发布，并把商店链接补充到公开仓库 README / GitHub Release 说明。
- [ ] 后续上架如修改扩展内容，记得同步递增 `manifest.json` 版本并重新打包 zip。

## 8. 本地验证命令（结果见 `store/UI_FIX_REPORT.md`）

```sh
cd /Users/keita/Coding/Reso-resizer
node --test test/*.test.mjs
node --check popup.js && node --check popup-core.mjs && node --check i18n.mjs
python3 -m json.tool manifest.json >/dev/null
python3 -m json.tool config.json >/dev/null
python3 -c "import json; m=json.load(open('manifest.json')); print(len(m['description']), m['version'], len(m['description'])<=132)"
file screenshot/*.png icons/icon128.png
unzip -l release/reso-resizer-v1.0.6.zip
grep -nE "chrome\.(activeTab|downloads|storage|windows|scripting)" popup.js
git status --short
git log --oneline -5
```
