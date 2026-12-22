<p align="center"><a href="README.md" lang="zh-CN">简体中文</a> | <strong>English</strong></p>

<p align="center">
  <img src="assets/readme-v128/adt.svg" width="76" alt="ADT logo"><br>
  <sub>投流工具盒</sub>
</p>

<h1 align="center">Ad Delivery Tools (ADT)</h1>

<p align="center">
  <strong>Batch video uploads for Qianchuan and Jinniu</strong><br>
  Manage multiple stores? Select videos once and assign them to each ad account.<br>
  If an upload stops, pick up from the original task and send only what’s missing.
</p>

<p align="center">
  <a href="https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/Ad-Delivery-Tools-1.12.8-x64-Setup.exe"><img src="assets/readme-v128/download.svg" width="272" alt="Download the Windows x64 installer"><br><strong>Download ADT V12.8 for Windows x64</strong></a><br>
  <sub>Stable release · <a href="https://github.com/yufsfsfs/ad-delivery-tools/releases/tag/v1.12.8">Release notes</a> · <a href="LICENSE.md">Commercial use requires permission</a></sub>
</p>

<p align="center">
  <a href="#assign-videos">Assign videos</a> · <a href="#track-progress">Progress</a> · <a href="#check-results">Results</a> · <a href="#install-and-update">Install</a> · <a href="#support-and-feedback">Feedback</a>
</p>

ADT works with **巨量千川 (Qianchuan)**, Douyin’s e-commerce advertising platform, and **磁力金牛 (Jinniu)**, Kuaishou’s e-commerce advertising platform.

**The Windows app uses Simplified Chinese.** This English guide includes the Chinese labels you’ll see on screen.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-v128/tasks-dark.png">
  <img src="assets/readme-v128/tasks.png" alt="V12.8 Task Center shows four sample tasks. One needs review. The panel on the right breaks down the totals by platform.">
</picture>

**Task Center (任务中心)** shows both platforms together. Start with **Needs attention (优先关注)** and open a task to see which account needs a follow-up.

<sub>The main window screenshots show ADT V12.8 running on Windows. The floating windows use the same version with simulated progress. All accounts, files, and tasks shown are examples.</sub>

## Assign videos

Suppose two stores need the 12 videos in **New arrivals (今日上新)**. Only the second store needs the 9 videos in **Product footage (产品实拍)**.

![The blue arrows send 12 new arrival videos to both stores. The green arrow sends 9 product videos only to the second store, bringing its total to 21.](assets/readme-v128/plan.svg)

1. **Videos and plans (素材与计划)** — Pick a saved folder in **Media Library (素材管理)** or drag videos from several folders into **New Upload (新建上传)**. Choose **Select manually (手选素材)** to upload only specific files.
2. **Target accounts (目标账户)** — Select the accounts for each source folder, then switch to **View by account (按账户查看)**. The first store (山屿生活) gets 12 videos. Expand the second store (晨光好物) to see both folders and all 21 filenames.
3. **Upload settings (上传配置)** — Check the batch size and what will happen to the original files. Then select **Review task (核对任务)**. In this example, **21 distinct files** produce **33 uploads** across the two accounts.

ADT combines videos from different folders into one queue per account on each platform. It queues the same file only once per account. Files with matching names in different folders remain separate. Qianchuan and Jinniu keep separate queues even when account IDs match.

<details>
<summary><strong>See both source folders under one account</strong></summary>

![Step 2 of New Upload shows one source for the first store and two for the second. Expand a store to see filenames grouped by source.](assets/readme-v128/by-account.png)

</details>

<details>
<summary><strong>Save frequently used folders in Media Library</strong></summary>

Give each folder a name and a color. Refresh the library to count its videos. Next time, select **Use for new upload (用于新建上传)** to start from that folder.

![Media Library shows three saved folders with 12, 9, and 6 sample videos.](assets/readme-v128/library.png)

</details>

<details>
<summary><strong>Filter by tag and compare accounts side by side</strong></summary>

Filter by platform, status, or module tag, or search by name or ID. Card, list, table, and compact views share the same manual order. Drop an account between two others to insert it there. Drop it on another account’s swap area to exchange their positions.

![Compact view in Account Management shows two accounts per row. Apply the In use tag or create your own tags.](assets/readme-v128/accounts.png)

</details>

> [!IMPORTANT]
> **Check whether ADT will move your original files.** By default, **Upload all (上传全部)** and **Select manually (手选素材)** leave files in place. **Specify a quantity (指定数量)** moves them into a dated subfolder. If you mix selection methods, review **File handling (素材整理方式)** and the destination for each source. Back up important files first.

## Track progress

By default, ADT minimizes the main window when uploads start. The floating window shows the current account and the total number of confirmed uploads at the top. Each tile below represents one video in the current batch. Select the arrow for details or the window icon to return to the main window.

<p align="center">
  <img src="assets/readme-v128/qianchuan.png" width="400" alt="Qianchuan in the light CT theme. Six of ten videos are ready. Blue tiles show transfers in progress.">
  <img src="assets/readme-v128/jinniu.png" width="400" alt="Jinniu in the dark graphite theme. The platform has acknowledged seven of fifty videos.">
</p>

- **Qianchuan (巨量千川)** accepts up to **10 videos per batch** in ADT. Blue shows transfer progress. Teal means a video is ready.
- **Jinniu (磁力金牛)** accepts up to **50 videos per batch** in ADT. A tile lights up when the platform acknowledges that video. If the platform reports only a batch total, some tiles may stay blank until verification finishes.

A filled tile alone does not confirm that a video is in the platform’s library. The upload speed covers the whole computer. For tasks that include both platforms, ADT starts Jinniu only after all Qianchuan uploads succeed.

## Check results

**If an upload stalls, open the original task before starting another one.** For Qianchuan, ADT saves progress and refreshes the video library when it encounters a recoverable page error. It retries a batch automatically only if it can confirm the batch was never submitted.

![Run History lets you filter tasks by status on the left and check each video’s library status on the right.](assets/readme-v128/history.png)

Select the original task in **Run History (运行历史)**. Available actions depend on the platform and task status.

| What you want to do | Which action to use |
| --- | --- |
| Check which videos reached the library | **Check progress (核对进度)** shows results by account. Verify uncertain results before uploading again to avoid duplicates. |
| Resume an interrupted upload | On Qianchuan, **Upload missing videos (补传缺失)** sends only videos confirmed to be missing. On Jinniu, **Resume unsubmitted uploads (继续未提交)** sends files that were never submitted. |
| Remove local records only | Export a backup first if needed, then choose **Delete records (删除记录)**. Original files and videos on the platform stay in place. |
| Remove videos uploaded by this task from the platform | Where available, select **Clean up this task (清理本任务)**. Review each account and video before confirming. ADT keeps any video it cannot link to this task. |

## Install and update

1. You’ll need **Windows x64**, Google Chrome or Microsoft Edge, and permission to use the target accounts.
2. [Download the V12.8 installer](https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/Ad-Delivery-Tools-1.12.8-x64-Setup.exe) and compare its SHA-256 hash with the [published checksum](https://github.com/yufsfsfs/ad-delivery-tools/releases/download/v1.12.8/SHA256SUMS.txt). Windows may display an unknown publisher warning because the installer has no Windows publisher signature.
3. Run the installer. We recommend keeping the default folder. Open **Ad Delivery Tools** from the desktop shortcut, then add and verify your accounts in **Account Management (账户管理)**. Start with a few videos you have permission to upload.

**Already installed?** Check for updates under **Settings → About (工具设置 → 关于)**. ADT verifies the signed update information and checks the installer before installing it. A normal upgrade keeps local account settings and history. If you chose a custom installation folder, an upgrade may add another subfolder. Open the desktop shortcut and check the version after upgrading.

## Security and privacy

- ADT stores account settings and run history on your computer. Uploads use your platform sign-in session in the selected browser. Confirming and starting a task submits videos to the target platform.
- Use only accounts and videos you have permission to use. Platform interfaces, review policies, and risk controls can change. Check the platform’s own records for the final library status.
- ADT is independently maintained. Neither platform is affiliated with or endorses ADT. This public repository provides documentation and installers. The application source code is private.

## Support and feedback

[Product overview](https://yufsfsfs.github.io/ad-delivery-tools/) · [All releases](https://github.com/yufsfsfs/ad-delivery-tools/releases) · [Report a bug](https://github.com/yufsfsfs/ad-delivery-tools/issues/new?template=bug.yml) · [Suggest a feature](https://github.com/yufsfsfs/ad-delivery-tools/issues/new?template=feature.yml) · [Support the author](docs/DONATE.md)

Include the app version, platform, steps that led to the problem, and the exact message. Before posting screenshots or logs publicly, hide account names, IDs, sign-in details, cookies, filenames, and local paths. [Read the feedback guide](docs/FEEDBACK.md).

**License** — The project uses [CC BY-NC-SA 4.0](LICENSE) by default. Noncommercial use must follow the attribution, ShareAlike, and other license terms. Commercial use, including internal business use, services for clients, and integration into commercial products, requires [separate written permission from the author](LICENSE.md) in advance.

<details>
<summary>Third-party components and disclaimer</summary>

Thanks to [Electron](https://github.com/electron/electron), [Electron Packager](https://github.com/electron/packager), [electron-builder](https://github.com/electron-userland/electron-builder), [NSIS](https://nsis.sourceforge.io/), [Node.js](https://nodejs.org/), [Playwright](https://github.com/microsoft/playwright), and [yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/2026.08.19/README.md#licensing). Third-party components retain their own licenses. The installer includes the relevant copyright notices, license information, and source references.

ADT is intended for personal learning and research. The license governs other noncommercial uses. You must follow applicable laws and platform terms. You are responsible for your permissions, the content you submit, and how you use the software. Tasks may stop, complete only in part, or lead to account restrictions.

The software is provided as is and as available. To the extent permitted by law, the author makes no guarantee of continued availability, compatibility with future platform versions, or specific results, and accepts no liability for direct or indirect losses arising from use of the software or inability to use it. Applicable law governs any liability that cannot legally be excluded or limited.

</details>
