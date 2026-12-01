# 投流工具盒 · Ad Delivery Tools

**面向巨量千川和磁力金牛的 Windows 素材上传工作台。** 在同一个窗口内整理本地素材、管理两平台账户、准备上传任务，并回查处理结果。

> 登记一次素材目录，在上传前核对素材、目标账户和参数，完成后按平台和状态追踪任务。

**支持平台** Windows x64　·　**当前版本** V1.12V 首发候选　·　**语言** 简体中文

[产品详情](https://yufsfsfs.github.io/ad-delivery-tools/) · [版本发布](https://github.com/yufsfsfs/ad-delivery-tools/releases) · [意见反馈](docs/FEEDBACK.md) · [赞助作者](#赞助项目)

[查看功能](#功能概览) · [安装指南](#安装指南-installation) · [安全与隐私](#安全性与隐私简明版) · [赞助商](#赞助商)

![投流工具盒 V1.12V 任务中心 Windows 实拍](assets/task-center.png)

## 功能概览

以下截图来自 V1.12V Windows 候选版。账户名称、ID、素材和任务记录均为演示数据。

### 任务中心

查看千川与金牛的任务分布、优先关注项和上传进度，按平台或状态筛选任务。

### 素材管理

登记和扫描本地素材目录，将选中的文件带入新建上传。

![素材管理 Windows 实拍](assets/material-library.png)

### 新建上传

分别选择千川和金牛账户，集中核对素材、目标账户和上传参数。

![新建上传 Windows 实拍](assets/upload-setup.png)

### 账户管理

按平台切换，按名称或 ID 搜索账户，使用模块标签整理账户。支持卡片、列表和表格视图。

![账户管理 Windows 实拍](assets/account-management.png)

### 运行历史

按状态、时间或关键字查找任务，打开详情核对素材及任务结果。

![运行历史 Windows 实拍](assets/run-history.png)

### 录制执行

选择已保存的流程及本次文件参数，确认后回放。可查看录制步骤和依赖。

### 关于

查看版本、检查更新、阅读更新记录和完整许可，也可打开作者、仓库、赞助及反馈入口。

![关于 Windows 实拍](assets/about.png)

## 赞助商

欢迎个人和团队赞助作者，一起支持投流工具盒的开发和维护。希望在本节展示名称或项目链接的赞助方，可以先联系作者，确认后展示。[作者 GitHub](https://github.com/yufsfsfs) · [赞助方式](#赞助项目)

## 安装指南 (Installation)

**支持 Windows x64。** 使用巨量千川或磁力金牛的工作流需要 Chrome 和相应平台的登录权限。

V1.12V 已完成本机安装和更新流程验证，正式签名安装器准备中。上线后可从 [GitHub Releases](https://github.com/yufsfsfs/ad-delivery-tools/releases) 下载。

1. 下载 Windows 安装程序，按发布说明核对 SHA-256 和 Windows 发布者签名。
2. 运行安装器，阅读许可并选择安装目录。安装完毕后从 Windows 开始菜单打开 **Ad Delivery Tools**。
3. 登记本地素材目录，添加有权操作的平台账户。准备任务后核对素材、账户和参数，再开始上传。

### 版本更新

正式安装版可在「工具设置 → 关于」检查更新。提示模式下，落后一版可选择更新或跳过。落后两次或更多稳定发布时，客户端直接升级到最新版本。下载中断后，下次启动重试。安装完成后自动重开，并显示一次新版功能简介。[更新方式](docs/UPDATES.md) · [更新详情](CHANGELOG.md)

## 安全性与隐私（简明版）

- **本机数据**。账户配置、任务记录和运行历史保存在本机。安装版使用独立数据目录，首次安装时账户、任务和历史为空。正常升级保留安装版用户的数据。
- **平台会话**。平台工作流使用本机 Chrome 中已登录的会话。创建上传任务前，可以核对本次素材、目标账户与参数。
- **安装与更新校验**。正式 Windows 安装版通过 GitHub Releases 检查稳定版，按更新清单校验下载文件，并验证发布者签名。正式首发仍在准备中。
- **反馈脱敏**。在公开 Issues 发截图或日志前，请遮盖账户 ID、登录信息、Cookie 和本机素材路径。[反馈指南](docs/FEEDBACK.md)

## 赞助项目

如果工具帮你节省了整理素材、核对任务或回查结果的时间，欢迎自愿支持作者。赞助用于 Windows 构建、兼容性验证和后续维护。

<p><img src="assets/donate/alipay.png" width="168" alt="支付宝赞助二维码"> <img src="assets/donate/wechat.png" width="168" alt="微信赞助二维码"></p>

**支付宝（蓝框） · 微信（绿框）**　[查看大图](docs/DONATE.md)

## 致谢

- **主页结构参考**。[Cockpit Tools](https://github.com/jlcodes99/cockpit-tools)
- **Windows 桌面运行与打包**。[Electron](https://github.com/electron/electron) · [Electron Packager](https://github.com/electron/packager) · [electron-builder](https://github.com/electron-userland/electron-builder) · [NSIS](https://nsis.sourceforge.io/)
- **应用内更新**。[electron-updater](https://github.com/electron-userland/electron-builder/tree/master/packages/electron-updater)
- **随包运行组件**。[Node.js](https://github.com/nodejs/node) · [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- **界面自动化验证**。[Playwright](https://github.com/microsoft/playwright)

第三方组件按其各自许可分发。随包保留相应的许可、版权和来源说明。[yt-dlp 许可与源代码](https://github.com/yt-dlp/yt-dlp/blob/2026.08.19/README.md#licensing)

## 许可证

本项目默认采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 许可协议（署名-非商业性使用-相同方式共享）。

- 允许：个人学习、研究、非商业场景下的使用与修改（需保留署名并遵循同协议分享要求）。
- 不允许：任何未获授权的商业使用（含企业内部商业目的、对外商业服务、付费产品集成、二次分发售卖等）。
- 商业授权：如需商业使用，请联系作者获取单独书面商业授权与报价。

[完整协议](LICENSE) · [署名与授权联系](LICENSE.md)

## 免责声明

投流工具盒是由 [yufsfsfs](https://github.com/yufsfsfs) 维护的独立第三方工具，与巨量千川、磁力金牛及其运营方没有官方隶属或背书关系。

请在有权限的账户和素材范围内使用，并遵守适用法律及平台规则。软件按现状提供。平台界面、规则和接口可能变化，素材入库、任务处理结果及平台状态以对应平台的实际记录为准。
