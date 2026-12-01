"use strict";

const scenes = [
  ["task-center", "任务中心实拍，显示任务总览、优先关注和巨量千川与磁力金牛分布", "在一个地方查看任务状态", "查看任务数量、优先关注项和两平台分布，可按平台和状态筛选上传记录。"],
  ["material-library", "素材管理实拍，显示演示素材库、识别色和文件数", "整理本地素材库", "登记文件夹、扫描视频数量，设置名称和识别色，再从素材库带入新建上传。"],
  ["upload-setup", "新建上传实拍，显示素材选择步骤和模拟投放账户", "按素材源分别选择账户", "依次选择素材、账户和上传配置。同一素材源可在千川与金牛标签页分别选户，执行前集中核对。"],
  ["account-management", "账户管理实拍，显示演示账户、模拟 ID 和本机模块标签", "让投放账户更易查找", "按平台查看已登记账户，按名称或 ID 查找，使用卡片、列表或表格浏览，为账户设置模块标签。"],
  ["run-history", "运行历史实拍，显示隔离演示记录列表及选中记录的详情", "从记录回查任务", "按状态、时间或关键字查找记录，打开单条详情核对任务和素材结果。"],
  ["about", "关于页面实拍，显示投流工具盒版本、更新和 GitHub 项目信息", "查看版本与项目入口", "在工具设置打开关于，检查更新、阅读更新记录，以及找到作者、开源仓库、赞助与反馈。"],
];
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector("#shot-panel");
const preview = document.querySelector("#gallery-image");
const dialog = document.querySelector(".lightbox");
const zoom = document.querySelector("#zoom-image");
let active = 0;

function showScene(index) {
  active = index;
  const [file, alt, title, copy] = scenes[index];
  for (const [position, tab] of tabs.entries()) {
    tab.setAttribute("aria-selected", position === index);
    tab.tabIndex = position === index ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tabs[index].id);
  preview.src = "assets/" + file + ".png";
  preview.alt = alt;
  preview.parentElement.setAttribute("aria-label", "放大" + tabs[index].textContent + "实拍");
  document.querySelector("#gallery-title").textContent = title;
  document.querySelector("#gallery-copy").textContent = copy;
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => showScene(index));
  tab.addEventListener("keydown", event => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    showScene(next);
    tabs[next].focus();
  });
}

function openShot(index) {
  const [file, alt] = scenes[index];
  zoom.src = "assets/" + file + ".png";
  zoom.alt = alt;
  document.querySelector("#original-shot").href = zoom.src;
  document.querySelector("#shot-title").textContent = tabs[index].textContent + " · Windows 实拍";
  dialog.showModal();
}

document.querySelector(".hero-shot [data-open-shot]").addEventListener("click", () => openShot(0));
for (const control of panel.querySelectorAll("[data-open-shot], [data-open-gallery]")) {
  control.addEventListener("click", () => openShot(active));
}
document.querySelector("[data-close-shot]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
