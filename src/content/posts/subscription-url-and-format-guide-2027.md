---
title: "订阅链接导入与订阅格式详解：YAML / Base64 / Sing-box"
description: "一文看懂机场提供的 Clash YAML、Base64 通用订阅与 Sing-box JSON 订阅的区别，解决导入报错问题。"
pubDate: 2026-11-27
category: "客户端教程"
tags: ["订阅格式", "YAML", "Base64", "Sing-box"]
featured: false
---

在机场仪表盘复制订阅链接时，常常会看到多种格式选项。选对格式能直接避免导入报错或缺少分流规则：

## 1. Clash / Mihomo 格式（YAML）

- **适用客户端**：Clash Verge Rev、Mihomo Party、FlClash、Stash。
- **特点**：不仅包含节点信息，还自带完整的**分流规则（Rule）**、策略组（`自动选择`、`流媒体`、`OpenAI`）以及 DNS 配置，导入即用。

## 2. 通用 Base64 格式

- **适用客户端**：Shadowrocket（小火箭）、v2rayN。
- **特点**：将 `ss://`、`trojan://`、`vless://`、`hysteria2://` 等节点链接按行拼接后再进行 Base64 编码。体积小，但通常不包含复杂分流规则（由客户端自身规则接管）。
- 如需查看明文节点列表，可使用本站的纯前端 [Base64 本地编解码工具](/tools)。

## 3. Sing-box 格式（JSON）

- **适用客户端**：Sing-box 全平台客户端（SFI / SFA / SFM）。
- **特点**：专为新一代 `sing-box` 内核设计，支持更高效的路由规则集（`.srs`）与现代传输协议。
