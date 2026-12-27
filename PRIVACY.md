# Reso-resizer Privacy Policy

**Effective date:** 2026-12-27

Reso-resizer is a Chrome extension that resizes the browser window to exact dimensions and can capture the visible viewport as a PNG image. This policy explains what the extension does with your data.

> **Note for the publisher:** replace every bracketed placeholder below with a real public URL or contact address before publishing. A Chrome Web Store privacy policy URL must be publicly reachable over HTTPS.

## Summary

Reso-resizer does **not** collect, upload, sell, share, or transmit any user data. All features run entirely on your device inside the browser.

## Data the extension handles

- **Settings stored locally.** Your selected mode (preset or custom), preset resolution, custom width and height, and Viewport-only switch are saved with `chrome.storage.local` in your browser profile. They stay on your device, are not synced to any server, and are removed when you uninstall the extension or clear extension data.
- **Viewport size of the active tab.** When you turn on Viewport-only mode or click **Apply Resolution** in that mode, the extension runs a small script in the active tab to read `window.innerWidth` and `window.innerHeight`. Only these two numbers are returned to the popup to calculate the browser-window size. No page content, URLs, form data, cookies, or browsing history are read or stored.
- **Screenshot of the visible tab.** When you click **Capture Viewport**, the extension uses Chrome's `tabs.captureVisibleTab` API to take a PNG image of the currently visible area. The image is held in memory only long enough to pass it to Chrome's `downloads` API, which shows the system save dialog and writes the PNG file to your local Downloads folder (or another location you choose). The extension does not keep a copy of the screenshot.

## What the extension does not do

- No data is sent to the developer or to any third party.
- No analytics, telemetry, crash reporting, advertising, or tracking.
- No remote code, no external scripts, no CDN resources, and no network requests. The extension's only `fetch` call reads its own bundled `config.json` file from inside the extension package.
- No collection of personally identifiable information, health information, financial information, authentication information, personal communications, location, or web history.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `activeTab` | Grants temporary access to the page you are viewing so the extension can measure the viewport and capture the visible tab after you click the extension. |
| `scripting` | Runs the `window.innerWidth` / `window.innerHeight` measurement in the active tab when Viewport-only mode is used. |
| `windows` | Reads the current browser window size and resizes that window to the requested dimensions. |
| `storage` | Saves your extension settings locally in your browser. |
| `downloads` | Saves the captured PNG to your device through Chrome's download flow. |

## Data sharing and sale

Reso-resizer does not share, transfer, or sell any data. Because the extension does not collect data, there is nothing to disclose to third parties.

## Changes to this policy

If this policy changes, the updated version will be published at the same public URL with a new effective date. Material changes will also be noted in the extension's changelog.

## Contact

Questions about this policy or the extension can be sent to:

- **Contact:** [OWNER TO FILL: contact email address]
- **Source code / issue tracker:** [OWNER TO FILL: public repository URL, e.g. https://github.com/<owner>/Reso-resizer]
- **Public URL of this policy:** [OWNER TO FILL: public HTTPS URL where this file is hosted]

---

# 隐私政策（中文参考）

**生效日期：** 2026-12-27

Reso-resizer 是一款把浏览器窗口调整到精确尺寸、并可将当前网页可视区域保存为 PNG 的 Chrome 扩展。

> **发布者注意：** 发布前请把下文所有方括号占位符替换为真实的公开链接或联系邮箱。Chrome Web Store 要求隐私政策 URL 可通过 HTTPS 公开访问。

## 概要

Reso-resizer **不会**收集、上传、出售、共享或传输任何用户数据，所有功能都在你的浏览器本地运行。

## 扩展处理的数据

- **本地保存的设置。** 你选择的模式（预置或自定义）、预置分辨率、自定义宽高以及 Viewport 开关会通过 `chrome.storage.local` 保存在当前浏览器配置中。这些数据只留在你的设备上，不会同步到任何服务器，卸载扩展或清除扩展数据后即被删除。
- **当前标签页的可视区域尺寸。** 当你开启 Viewport 模式或在该模式下点击“应用分辨率”时，扩展会在当前标签页执行一小段脚本，读取 `window.innerWidth` 和 `window.innerHeight`。只有这两个数值会返回给弹窗用于计算窗口大小，不读取、不保存任何页面内容、URL、表单数据、Cookie 或浏览历史。
- **当前可视区域的截图。** 当你点击“截图并保存 Viewport”时，扩展通过 Chrome 的 `tabs.captureVisibleTab` 接口截取当前可见区域为 PNG。图片只在内存中短暂存在，随后交给 Chrome 的 `downloads` 接口，由系统保存对话框写入本机下载目录（或你选择的其他位置）。扩展不会保留截图副本。

## 扩展不会做的事

- 不向开发者或任何第三方发送数据。
- 不做分析、埋点、崩溃上报、广告或追踪。
- 不使用远程代码、外部脚本、CDN 资源，不发起任何网络请求；扩展唯一的 `fetch` 调用只读取扩展包内自带的 `config.json`。
- 不收集个人身份信息、健康、财务、认证信息、个人通信、位置或网页浏览历史。

## 权限说明

| 权限 | 用途 |
| --- | --- |
| `activeTab` | 在你点击扩展后临时访问当前页面，用于测量可视区域和截取当前标签页。 |
| `scripting` | 在 Viewport 模式下测量当前标签页的 `innerWidth` / `innerHeight`。 |
| `windows` | 读取当前浏览器窗口尺寸并将其调整为目标分辨率。 |
| `storage` | 在浏览器本地保存你的扩展设置。 |
| `downloads` | 通过 Chrome 的下载流程把截图 PNG 保存到本机。 |

## 数据共享与出售

Reso-resizer 不共享、不转让、不出售任何数据；扩展本身不收集数据。

## 政策变更

如本政策发生变更，更新后的版本会发布在同一公开 URL 并更新生效日期；重要变更也会记录在扩展的 CHANGELOG 中。

## 联系方式

- **联系邮箱：** [OWNER TO FILL: 联系邮箱]
- **源码 / Issue 地址：** [OWNER TO FILL: 公开仓库 URL，例如 https://github.com/<owner>/Reso-resizer]
- **本政策公开 URL：** [OWNER TO FILL: 本文件发布后的 HTTPS 公开地址]
