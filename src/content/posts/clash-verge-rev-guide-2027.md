---
title: "Clash Verge Rev 2027 新手配置教程（Windows / macOS 通用）"
description: "手把手教你安装 Clash Verge Rev，导入 2027 机场订阅链接，并正确开启系统代理与 TUN 模式以支持终端与游戏加速。"
pubDate: 2026-11-26
category: "客户端教程"
tags: ["Clash Verge", "Windows教程", "macOS教程", "客户端"]
featured: true
---

**Clash Verge Rev** 是 2027 年桌面端最主流的开源代理客户端，内置最新的 Mihomo (Clash.Meta) 内核，原生支持 `Trojan`、`Shadowsocks`、`VLESS` 与 `Hysteria2` 协议。

## 一、下载与安装

1. 前往本站 [客户端下载中心](/download) 获取 Clash Verge Rev 官方 GitHub 发布页。
2. Windows 用户推荐下载 `x64-setup.exe` 安装包；Apple Silicon (M 系列芯片) Mac 用户请下载 `aarch64.dmg`。

## 二、导入机场订阅

1. 登录你选择的机场官网（可在 [2027 机场总榜](/airports) 中直达官网），在仪表盘点击「一键导入 Clash」或「复制订阅链接」。
2. 打开 Clash Verge Rev 左侧菜单的 **订阅 (Profiles)**，将复制的链接粘贴到顶部输入框，点击 **导入 (Import)**。
3. 点击新导入的订阅卡片，确保其处于激活选中状态。

## 三、开启代理与 TUN 模式

- **日常网页浏览**：在左侧 **设置 (Settings)** 中打开 **系统代理 (System Proxy)** 开关即可。
- **终端 / Git / Cursor / 游戏加速**：很多命令行工具不走系统代理，此时建议开启 **TUN 模式（虚拟网卡模式）**，Windows 首次开启时按提示安装服务模式（Service Mode）即可。

## 四、节点选择建议

- 在 **代理 (Proxies)** 页面，默认推荐选择 **Rule（规则模式）**：国内网站直连，海外与 AI 流量自动走节点。
- 优先使用机场内置的 `自动选择 / url-test` 分组，可自动切换到当前延迟最低的可用节点。
