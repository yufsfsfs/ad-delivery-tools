# 投流工具盒 · Ad Delivery Tools

**面向巨量千川和磁力金牛的 Windows 批量素材上传工具。**

1. **选素材**。从已登记的目录选片，或把临时视频拖入上传计划。
2. **分配账户并核对**。按素材来源指定目标平台和账户，分别设置千川、金牛的参数，在提交前集中确认。两平台混合任务在千川完整成功后派发金牛。
3. **检查进度与结果**。在任务中心查看待处理项和进度，从运行历史回查对应账户、素材和入库结果。

**Windows x64**　·　**简体中文**　·　**V12.8 稳定版**

[功能概览](#功能概览) · [安装指南](#安装指南-installation) · [安全与隐私](#安全性与隐私简明版) · [赞助作者](#赞助项目)

[产品详情](https://yufsfsfs.github.io/ad-delivery-tools/) · [版本发布](https://github.com/yufsfsfs/ad-delivery-tools/releases) · [意见反馈](docs/FEEDBACK.md)

## V12.8 新功能

- 千川卡住时保存进度，仅重试确认尚未提交的批次；补传仅处理明确缺口。
- 金牛账户按页面 ID 和投放账户 ID 区分；自动读取网页名称。
- 上传自动收起主窗口，迷你悬浮窗展示批次视频格、进度、上传速度与用时。
- 上传前核对素材整理方式；清理仅限确认属于本次任务的素材。

[完整发布说明](https://github.com/yufsfsfs/ad-delivery-tools/releases/tag/v1.12.8)

## 功能概览

实拍来自 V1.12V Windows 候选版，账户名称、ID、素材和任务记录均为演示数据。

### 1. 任务中心

打开工作台即可查看两平台的任务状态，定位需要跟进的记录。

- **任务总览**。查看全部、进行中、待处理和已完成的任务数量。
- **优先关注**。集中查看待核对或待处理的任务，并进入对应记录。
- **平台与状态筛选**。按千川、金牛及任务状态筛选，打开详情查看进度与结果。

![任务中心 Windows 实拍](assets/task-center.png)

### 2. 素材管理

把经常使用的素材目录整理成可复用的本地工作区。

- **目录登记**。为素材目录命名、标记颜色，便于识别不同团队或项目的素材。
- **文件盘点**。扫描目录中的视频，刷新实际文件数。
- **转入上传**。从素材卡进入新建上传，也可直接添加临时选中的视频。

![素材管理 Windows 实拍](assets/material-library.png)

### 3. 新建上传

从素材选择到任务确认，可以在一个流程里完成。

- **按来源分配账户**。为不同素材目录或手选视频分别选择目标平台及账户。
- **各平台独立配置**。千川和金牛各自设置上传参数，提交前统一预览素材、账户和配置。
- **混合任务按序执行**。同时选择两平台时，千川完整成功并退出后才派发金牛。

![新建上传 Windows 实拍](assets/upload-setup.png)

### 4. 账户管理

当账户数量增多时，可以按平台和团队使用习惯查找、整理。

- **平台切换**。在千川、金牛之间切换，按账户名称或 ID 搜索。
- **模块标签**。用标签标记账户用途或使用状态。
- **视图切换**。在卡片、列表和表格之间切换，按需要浏览或核对。

![账户管理 Windows 实拍](assets/account-management.png)

### 5. 运行历史

上传完成或暂停后，可以从本机记录回查本次操作。

- **查找记录**。按状态、时间或关键字查找任务。
- **逐项核对**。查看任务涉及的账户、素材和处理结果，进入对应记录继续核对。

![运行历史 Windows 实拍](assets/run-history.png)

### 6. 录制执行

选用已保存的流程，回放前查看步骤和依赖，并核对本次文件参数。

### 7. 关于

在「工具设置 → 关于」查看版本、更新记录和完整许可，也可打开作者、仓库、赞助及反馈入口。

## 赞助商

欢迎个人和团队赞助作者，一起支持投流工具盒的开发和维护。希望在本节展示名称或项目链接的赞助方，可以先联系作者，确认后展示。[作者 GitHub](https://github.com/yufsfsfs) · [赞助方式](#赞助项目)

<a id="安装指南-installation" name="安装指南-installation"></a>

## 📦 安装指南 (Installation)

**支持 Windows x64。** 使用巨量千川或磁力金牛的工作流需要 Chrome 或 Microsoft Edge，以及相应平台的登录权限。

[下载 V12.8 Windows x64 安装包](https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/Ad-Delivery-Tools-1.12.8-x64-Setup.exe) · [发布说明与校验清单](https://github.com/yufsfsfs/ad-delivery-tools/releases/latest)

1. 下载 Windows 安装程序，按发布说明核对 SHA-256。首次运行时，Windows 可能提示未知发布者。
2. 运行安装器，阅读许可并选择安装目录。安装完毕后从 Windows 开始菜单打开 **Ad Delivery Tools**。
3. 登记本地素材目录，添加有权操作的平台账户。准备任务后核对素材、账户和参数，再开始上传。

### 版本更新

正式安装版可在「工具设置 → 关于」检查更新。更新提示与适用版本以正式签署的版本清单为准。下载中断后，下次启动重试。安装完成后自动重开，并显示一次新版功能简介。[更新方式](docs/UPDATES.md) · [更新详情](CHANGELOG.md)

<a id="安全性与隐私简明版" name="安全性与隐私简明版"></a>

## 🛡 安全性与隐私（简明版）

- **本机数据**。账户配置、任务记录和运行历史保存在本机。安装版使用独立数据目录，首次安装时账户、任务和历史为空。正常升级保留安装版用户的数据。
- **平台会话**。平台工作流使用已选择的工具专用浏览器中的登录会话。创建上传任务前，可以核对本次素材、目标账户与参数。
- **安装与更新校验**。正式 Windows 安装版通过 GitHub Releases 检查稳定版，先用内置 Ed25519 公钥验证版本清单，再核对下载文件的 SHA-256、SHA-512 和长度。
- **反馈脱敏**。在公开 Issues 发截图或日志前，请遮盖账户 ID、登录信息、Cookie 和本机素材路径。[反馈指南](docs/FEEDBACK.md)

<a id="赞助项目" name="赞助项目"></a>

## ☕ 赞助项目

如果工具帮你节省了整理素材、核对任务或回查结果的时间，欢迎自愿支持作者。赞助用于 Windows 构建、兼容性验证和后续维护。

<p><img src="assets/donate/alipay.png" width="168" alt="支付宝赞助二维码"> <img src="assets/donate/wechat.png" width="168" alt="微信赞助二维码"></p>

**支付宝（蓝框） · 微信（绿框）**　[查看大图](docs/DONATE.md)

## 致谢

- Windows 桌面应用构建在 Electron 上，安装向导和版本更新建立在这些打包与更新工具提供的能力之上。[Electron](https://github.com/electron/electron) · [Electron Packager](https://github.com/electron/packager) · [electron-builder](https://github.com/electron-userland/electron-builder) · [NSIS](https://nsis.sourceforge.io/) · [electron-updater](https://github.com/electron-userland/electron-builder/tree/master/packages/electron-updater)
- 本地上传进程由 Node.js 运行，素材下载由独立的 yt-dlp 进程处理，界面回归由 Playwright 支撑。[Node.js](https://github.com/nodejs/node) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) · [Playwright](https://github.com/microsoft/playwright)
- 首页的内容顺序、功能要点和实拍编排，参考了 Cockpit Tools 对功能和社区信息的介绍方式。[Cockpit Tools](https://github.com/jlcodes99/cockpit-tools)

感谢这些项目的作者与维护者。第三方组件沿用各自许可，包内保留相应的版权、许可及来源说明。[yt-dlp 许可与源代码](https://github.com/yt-dlp/yt-dlp/blob/2026.08.19/README.md#licensing)

## 许可证

本项目默认采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 许可协议（署名-非商业性使用-相同方式共享）。

- 允许：个人学习、研究、非商业场景下的使用与修改（需保留署名并遵循同协议分享要求）。
- 不允许：任何未获授权的商业使用（含企业内部商业目的、对外商业服务、付费产品集成、二次分发售卖等）。
- 商业授权：如需商业使用，请联系作者获取单独书面商业授权与报价。

[完整协议](LICENSE) · [署名与授权联系](LICENSE.md)

## 免责声明

投流工具盒是由作者独立维护的第三方工具。巨量千川和磁力金牛的名称用于说明适用的工作流，平台及其运营方未参与本项目的开发或提供官方背书。[作者 GitHub](https://github.com/yufsfsfs)

- **授权与合规**。本项目面向个人学习和研究，其他非商业用途按许可证执行。商业使用须事先取得作者的单独书面授权。用户须确认拥有账户操作权限及素材的使用权，并遵守平台服务条款和适用法律法规。
- **真实操作与数据**。启动任务后，工具会按确认的配置向目标账户提交素材。执行前请核对素材、账户、参数和文件处理方式，妥善备份重要文件。入库或任务结果以平台实际记录为准。
- **平台规则与风险**。平台可能调整页面、服务规则或风控措施，导致任务失败、中断、部分完成或账户受限。用户负责其授权范围、提交内容和使用行为，并承担由此产生的相应后果。
- **可用性与责任**。软件按现状和可用状态提供。在适用法律允许的范围内，作者不保证服务持续可用、与未来平台版本兼容或达到特定结果，也不对因使用或无法使用本项目产生的直接或间接损失承担责任。依法不得排除或限制的责任，依适用法律处理。


