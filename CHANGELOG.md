# Changelog

All notable changes to Reso-resizer are documented here.

## [1.0.6] - 2026-12-27

### English

- Shortened the store description to fit the Chrome Web Store 132-character limit.
- Fixed fallback-config status styling, prevented overlapping resize operations while Viewport mode is toggling, and improved restricted-page error detection.
- Polished the popup UI: unified vertical spacing rhythm, empty-state bottom padding, and 44px button heights; shortened localized labels/loading text to prevent wrapping; added explicit line heights and clearer disabled/loading feedback.
- Added a privacy policy, Chrome Web Store listing documentation, and regenerated 1280 × 800 store screenshots for Chinese, English, and Japanese.
- Changed the project license from MIT to proprietary / all rights reserved.
- Rebuilt the release package for v1.0.6.

### 中文

- 缩短商店描述，满足 Chrome Web Store 132 字符限制。
- 修复配置回退时的状态提示样式，避免切换 Viewport 时重复触发窗口调整，并改进受限页面错误识别。
- 优化 popup UI：统一纵向间距节奏、空状态底部留白与 44px 按钮高度；缩短三语自定义标签与加载文案避免换行；补充显式行高并改进禁用/加载视觉反馈。
- 新增隐私政策、Chrome Web Store 上架文档，并重新生成中文、英文、日文 1280 × 800 商店截图。
- 将项目许可从 MIT 改为专有 / 保留所有权利。
- 重新打包 v1.0.6 Release 压缩包。

### 日本語

- Chrome Web Store の 132 文字制限に収まるよう説明文を短縮しました。
- 設定フォールバック時のステータス表示を修正し、Viewport 切り替え時の重複リサイズを防止し、制限ページのエラー判定を改善しました。
- ポップアップ UI を改善：縦方向の余白リズム、空状態の下部余白、ボタン高さ（44px）を統一し、3 言語のカスタムラベルと読み込み中の文言を短縮して折り返しを防止、明示的な行高と無効・読み込み状態のフィードバックを追加しました。
- プライバシーポリシーと Chrome Web Store 掲載用ドキュメントを追加し、中国語・英語・日本語の 1280 × 800 ストア用スクリーンショットを再生成しました。
- プロジェクトのライセンスを MIT からプロプライエタリ（All Rights Reserved）に変更しました。
- v1.0.6 のリリースパッケージを再作成しました。

## [1.0.5] - 2026-08-01

### English

- Toggling Viewport mode on or off now immediately reapplies the resolution using the new mode.
- Custom width and height are described as logical pixels, with a Retina 2x export example shown in Chinese, Japanese, and English.
- README documentation now explains logical dimensions, physical screenshot output, persisted settings, and Release package installation.
- Minimum-size validation and error messages now consistently use logical-pixel wording.

### 中文

- 开启或关闭 Viewport 后会立即按照新模式重新应用分辨率。
- 自定义宽高统一说明为浏览器逻辑像素，并在三种语言中补充 Retina 2x 导出示例。
- README 补充了逻辑尺寸、物理截图尺寸、设置持久化和 Release 安装说明。

### 日本語

- Viewport のオン・オフ切り替え時に、新しいモードで解像度を自動的に再適用します。
- カスタム幅・高さを論理ピクセルとして説明し、3 言語で Retina 2x の出力例を表示します。
- README に論理サイズ、物理的なスクリーンショットサイズ、設定の永続化、Release パッケージの説明を追加しました。

## [1.0.4]

- 設定駆動のプリセット、状態の永続化、Viewport 補正、PNG キャプチャ、多言語 UI の基盤を整理しました。
