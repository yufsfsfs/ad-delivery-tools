# 投流工具盒 · Ad Delivery Tools

**在一个 Windows 工作台准备巨量千川和磁力金牛的素材上传任务。** 平时使用的素材目录可以登记后反复选用，临时补片时也能把指定视频直接拖入计划。每个素材来源可单独指定目标账户，两平台的上传参数分别配置，提交前统一核对。

上传后，任务中心汇总进度和待处理项，运行历史可按平台、账户或任务回查结果。混合任务按千川、金牛的顺序执行，千川完整成功后才派发金牛。

**Windows x64**　·　**简体中文**　·　**V1.12V 首发候选**

[功能概览](#功能概览) · [安装指南](#安装指南-installation) · [安全与隐私](#安全性与隐私简明版) · [赞助作者](#赞助项目)

[产品详情](https://yufsfsfs.github.io/ad-delivery-tools/) · [版本发布](https://github.com/yufsfsfs/ad-delivery-tools/releases) · [意见反馈](docs/FEEDBACK.md)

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

**支持 Windows x64。** 使用巨量千川或磁力金牛的工作流需要 Chrome 和相应平台的登录权限。

V1.12V 已完成本机安装和更新流程验证，正式签名安装器准备中。上线后可从 [GitHub Releases](https://github.com/yufsfsfs/ad-delivery-tools/releases) 下载。

1. 下载 Windows 安装程序，按发布说明核对 SHA-256 和 Windows 发布者签名。
2. 运行安装器，阅读许可并选择安装目录。安装完毕后从 Windows 开始菜单打开 **Ad Delivery Tools**。
3. 登记本地素材目录，添加有权操作的平台账户。准备任务后核对素材、账户和参数，再开始上传。

### 版本更新

正式安装版可在「工具设置 → 关于」检查更新。提示模式下，落后一版可选择更新或跳过。落后两次或更多稳定发布时，客户端直接升级到最新版本。下载中断后，下次启动重试。安装完成后自动重开，并显示一次新版功能简介。[更新方式](docs/UPDATES.md) · [更新详情](CHANGELOG.md)

<a id="安全性与隐私简明版" name="安全性与隐私简明版"></a>

## 🛡 安全性与隐私（简明版）

- **本机数据**。账户配置、任务记录和运行历史保存在本机。安装版使用独立数据目录，首次安装时账户、任务和历史为空。正常升级保留安装版用户的数据。
- **平台会话**。平台工作流使用本机 Chrome 中已登录的会话。创建上传任务前，可以核对本次素材、目标账户与参数。
- **安装与更新校验**。正式 Windows 安装版通过 GitHub Releases 检查稳定版，按更新清单校验下载文件，并验证发布者签名。正式首发仍在准备中。
- **反馈脱敏**。在公开 Issues 发截图或日志前，请遮盖账户 ID、登录信息、Cookie 和本机素材路径。[反馈指南](docs/FEEDBACK.md)

<a id="赞助项目" name="赞助项目"></a>

## ☕ 赞助项目

如果工具帮你节省了整理素材、核对任务或回查结果的时间，欢迎自愿支持作者。赞助用于 Windows 构建、兼容性验证和后续维护。

<p><img src="assets/donate/alipay.png" width="168" alt="支付宝赞助二维码"> <img src="assets/donate/wechat.png" width="168" alt="微信赞助二维码"></p>

**支付宝（蓝框） · 微信（绿框）**　[查看大图](docs/DONATE.md)

## 致谢

- 首页的内容顺序、功能要点和实拍编排，参考了 Cockpit Tools 对功能和社区信息的介绍方式。[Cockpit Tools](https://github.com/jlcodes99/cockpit-tools)
- Windows 桌面应用构建在 Electron 上，安装向导和版本更新建立在这些打包与更新工具提供的能力之上。[Electron](https://github.com/electron/electron) · [Electron Packager](https://github.com/electron/packager) · [electron-builder](https://github.com/electron-userland/electron-builder) · [NSIS](https://nsis.sourceforge.io/) · [electron-updater](https://github.com/electron-userland/electron-builder/tree/master/packages/electron-updater)
- 本地上传进程由 Node.js 运行，素材下载由独立的 yt-dlp 进程处理，界面回归由 Playwright 支撑。[Node.js](https://github.com/nodejs/node) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) · [Playwright](https://github.com/microsoft/playwright)

感谢这些项目的作者与维护者。第三方组件沿用各自许可，包内保留相应的版权、许可及来源说明。[yt-dlp 许可与源代码](https://github.com/yt-dlp/yt-dlp/blob/2026.08.19/README.md#licensing)

## 许可证

本项目默认采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 许可协议（署名-非商业性使用-相同方式共享）。

- 允许：个人学习、研究、非商业场景下的使用与修改（需保留署名并遵循同协议分享要求）。
- 不允许：任何未获授权的商业使用（含企业内部商业目的、对外商业服务、付费产品集成、二次分发售卖等）。
- 商业授权：如需商业使用，请联系作者获取单独书面商业授权与报价。

[完整协议](LICENSE) · [署名与授权联系](LICENSE.md)

## 免责声明

投流工具盒是由作者维护的独立第三方工具，与巨量千川、磁力金牛及其运营方没有官方隶属或背书关系。[作者 GitHub](https://github.com/yufsfsfs)

本项目面向个人学习和研究，其他非商业用途按本项目许可证执行。使用本项目时，请遵守以下约定。

- 未取得作者单独书面商业授权前，不得将本项目用于任何商业用途。
- 仅操作有权限的账户和素材，遵守相关平台的服务条款及适用法律法规。
- 使用者应自行核对上传内容、目标账户与任务结果，并承担使用本项目产生的风险和责任。

软件按现状提供。平台界面、规则和接口可能变化，入库和任务状态以相应平台的实际记录为准。在适用法律允许的范围内，作者不对因使用本项目产生的直接或间接损失承担责任。
