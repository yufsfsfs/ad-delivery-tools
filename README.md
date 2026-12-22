<p align="center"><strong>简体中文</strong> | <a href="README.en.md" lang="en">English</a></p>

<p align="center">
  <img src="assets/readme-v128/adt.svg" width="76" alt="ADT"><br>
  <sub>Ad Delivery Tools</sub>
</p>

<h1 align="center">投流工具盒</h1>

<p align="center">
  <strong>巨量千川、磁力金牛批量视频上传工具</strong><br>
  多店运营，一次选片，按账户分发。<br>中断后核对入库结果，只补缺的几条。
</p>

<p align="center">
  <a href="https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/Ad-Delivery-Tools-1.12.8-x64-Setup.exe"><img src="assets/readme-v128/download.svg" width="272" alt="下载 Windows x64 安装包"></a><br>
  <sub>V12.8 稳定版 · 简体中文 · <a href="https://github.com/yufsfsfs/ad-delivery-tools/releases/tag/v1.12.8">更新说明</a> · <a href="LICENSE.md">商用需授权</a></sub>
</p>

<p align="center">
  <a href="#分配素材">分配</a> · <a href="#查看进度">进度</a> · <a href="#核对结果">核对</a> · <a href="#安装与更新">安装</a> · <a href="#维护与反馈">反馈</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-v128/tasks-dark.png">
  <img src="assets/readme-v128/tasks.png" alt="V12.8 任务中心。4 个演示任务中有 1 个待核对，右侧按千川和金牛分别统计。">
</picture>

**任务中心**把两个平台的进度放在一起。先看「优先关注」，再点进具体任务，找出哪个账户需要处理。

<sub>主窗口为 Windows V12.8 实机截图，悬浮窗使用同版界面和模拟进度。所有账户、文件和任务均为演示数据。</sub>

## 分配素材

假设你有两个文件夹。「今日上新」里的 12 条视频要发给两家店，「产品实拍」里的 9 条只发给第二家。

![分配示意图。山屿生活收到 12 条，晨光好物收到 12 加 9 共 21 条。](assets/readme-v128/plan.svg)

1. **素材与计划**　从「素材管理」选常用目录，或把不同目录里的视频拖进「新建上传」。只想发其中几条，就用「手选素材」。
2. **目标账户**　先按素材源勾选账户，再切换到「按账户查看」。展开「晨光好物」，能看到两个来源和各自的文件名。
3. **上传配置**　看清每批数量、文件整理方式，再点「核对任务」。本例选了 **21 个文件**，两个账户合计上传 **33 条次**。

同一平台、同一账户的素材会合并排队。同一个文件只排一次，不同目录里的同名文件会分别保留。千川和金牛分开执行，即使账户编号相同也不会合并。

<details>
<summary><strong>查看实机界面 · 按账户展开两组视频</strong></summary>

![新建上传第二步。山屿生活对应一个素材源，晨光好物对应两个素材源。](assets/readme-v128/by-account.png)

</details>

<details>
<summary><strong>常用文件夹多？在素材管理里登记视频库</strong></summary>

给目录起名、选颜色，刷新后查看视频数量。下次点「用于新建上传」，就能从这个目录开始选片。

![素材管理中三个已登记的演示目录，分别有 12、9、6 条视频。](assets/readme-v128/library.png)

</details>

<details>
<summary><strong>账户多？用标签筛选，用紧凑视图并排核对</strong></summary>

按平台、状态和模块标签筛选，也可以搜索名称或 ID。卡片、列表、表格和紧凑视图共用手动排序。拖到间隙插入，拖到另一账户的交换区域则互换位置。

![账户管理的紧凑视图。每行两个演示账户，可以标记在使用或自定义标签。](assets/readme-v128/accounts.png)

</details>

> [!IMPORTANT]
> **先确认原片会不会被移动。**「上传全部」和「手选素材」默认保留原片位置。「指定数量」默认移动到日期子文件夹。混合使用时请逐项核对「素材整理方式」和目标目录，提前备份重要文件。

## 查看进度

开始上传后，主窗口默认最小化。悬浮窗上方显示当前账户和已确认总数，下方每格对应本批的一条视频。点箭头展开详情，点窗口图标返回主界面。

<p align="center">
  <img src="assets/readme-v128/qianchuan.png" width="400" alt="千川 CT 主题悬浮窗。本批 10 条中 6 条就绪，蓝色显示传输进度。">
  <img src="assets/readme-v128/jinniu.png" width="400" alt="金牛深色石墨悬浮窗。本批 50 条中已收到 7 条回执。">
</p>

- **巨量千川**每批最多 10 条。蓝色显示传输进度，青绿色表示视频已就绪。
- **磁力金牛**每批最多 50 条。收到对应回执后格子才会点亮。平台只返回整批结果时，部分格子会保持空白直到核验完成。

格子填满和平台确认入库是两个阶段。上行速度是整台电脑的采样值。混合任务先执行千川，千川全部成功后才开始金牛。

## 核对结果

**如果上传卡住，先回原任务查看结果。** 千川会先保存进度，遇到可恢复的页面异常时刷新视频库。只有能确认尚未提交的批次才会自动重试。

![运行历史。左侧按任务和状态筛选，右侧逐条查看演示素材是否已入库。](assets/readme-v128/history.png)

在「运行历史」选中原任务，按平台和记录状态使用可用操作。

| 你想做什么 | 应该选什么 |
| --- | --- |
| 看哪些视频已入库 | **核对进度**，按账户查看结果。状态不明时先核对，避免重复提交。 |
| 继续中断的上传 | 千川用**补传缺失**处理已确认的缺口。金牛用**继续未提交**处理尚未提交的素材。 |
| 只整理本机记录 | 可先打包导出，再用**删除记录**。原视频和平台素材都会保留。 |
| 移除本次上传的平台素材 | 在支持清理的任务中点**清理本任务**，逐项核对账户和素材后再确认。归属不明的素材会保留。 |

## 安装与更新

1. 准备 **Windows x64**、Google Chrome 或 Microsoft Edge，以及有权操作的平台账户。
2. [下载 V12.8 安装包](https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/Ad-Delivery-Tools-1.12.8-x64-Setup.exe)，对照 [SHA-256 校验文件](https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/SHA256SUMS.txt) 核对文件。安装器没有 Windows 发布者签名，系统可能提示未知发布者。
3. 运行安装器，建议保留默认目录。安装完成后双击桌面的 **Ad Delivery Tools**，在「账户管理」中添加并验证账户，再用少量已授权视频熟悉流程。

**已有安装版**可在「工具设置 → 关于」检查更新。客户端先验证更新清单的签名，再核对安装包。正常升级会保留本机账户配置和历史。自定义安装路径升级时可能多出一层程序目录，升级后请从桌面快捷方式打开并核对版本。

## 安全与隐私

- 账户配置和运行历史保存在本机。上传使用工具所选浏览器中的平台登录会话。确认启动任务后，视频会实际提交给目标平台。
- 仅处理有权使用的素材和账户。平台页面、审核或风控规则可能变化，最终入库结果以平台记录为准。
- 本工具由作者独立维护，与巨量千川、磁力金牛无官方隶属或背书关系。公开仓库提供产品说明和安装包，业务源码未公开。

## 维护与反馈

[产品介绍](https://yufsfsfs.github.io/ad-delivery-tools/) · [全部版本](https://github.com/yufsfsfs/ad-delivery-tools/releases) · [报告问题](https://github.com/yufsfsfs/ad-delivery-tools/issues/new?template=bug.yml) · [提出建议](https://github.com/yufsfsfs/ad-delivery-tools/issues/new?template=feature.yml) · [赞助作者](docs/DONATE.md)

反馈时请写明软件版本、平台、出错步骤和提示文字。公开截图或日志前，务必遮盖账户名、ID、登录信息、Cookie、素材名称和本机路径。[查看反馈指南](docs/FEEDBACK.md)

**许可**　项目默认采用 [CC BY-NC-SA 4.0](LICENSE)。非商业使用须遵守署名和相同方式共享等条款。企业内部商业使用、对外服务或产品集成等需事先获得[作者的单独书面授权](LICENSE.md)。

<details>
<summary>第三方组件与免责声明</summary>

感谢 [Electron](https://github.com/electron/electron)、[Electron Packager](https://github.com/electron/packager)、[electron-builder](https://github.com/electron-userland/electron-builder)、[NSIS](https://nsis.sourceforge.io/)、[Node.js](https://nodejs.org/)、[Playwright](https://github.com/microsoft/playwright) 和 [yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/2026.08.19/README.md#licensing)。第三方组件沿用各自许可，安装包内保留相关版权和来源说明。

本工具面向个人学习和研究，其他非商业用途按许可证执行。用户须遵守平台服务条款和适用法律法规，并对授权范围、提交内容及使用行为负责。任务可能中断、部分完成或引起账户限制。软件按现状和可用状态提供。在法律允许的范围内，作者不保证服务持续可用、兼容未来平台版本或达到特定结果，也不对使用或无法使用本项目产生的直接或间接损失承担责任。依法不得排除或限制的责任，依适用法律处理。

</details>
