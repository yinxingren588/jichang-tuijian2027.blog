---
title: "DNS 设置与防泄露指南：Fake-IP 与 Redir-Host 怎么选？"
description: "理解代理客户端中 Fake-IP 与 Redir-Host 的工作原理，彻底解决域名解析污染、ChatGPT 地区判定异常与 DNS 泄露问题。"
pubDate: 2026-11-27
category: "协议科普"
tags: ["DNS设置", "Fake-IP", "防泄露"]
featured: false
---

在使用 Clash Verge Rev、Mihomo 或 Shadowrocket 时，**DNS 配置**直接决定了分流是否准确以及是否会发生 DNS 泄露。

## 一、Fake-IP vs Redir-Host

1. **Fake-IP（推荐日常开启）**：
   - 客户端会立即返回一个 `198.18.x.x` 段的虚假 IP 给浏览器，无需等待远程 DNS 解析完成，**网页打开速度更快**，且能彻底避免本地运营商 DNS 污染。
   - **唯一注意**：如果你需要测试真实 Ping 值或使用某些依赖真实 IP 的局域网工具，可临时切回 Redir-Host 或将对应域名加入 `fake-ip-filter`。
2. **Redir-Host**：
   - 先解析真实 IP 再按规则分流，兼容性好，但首次打开海外网页时解析延迟略高。

## 二、如何检测是否存在 DNS 泄露？

1. 连接机场节点并开启规则模式。
2. 前往 [实用工具箱](/tools) 点击 **DNS 泄露检测 (dnsleaktest)**，运行 Extended Test。
3. 如果结果中只显示**节点所在国家/地区**或 `Cloudflare / Google` DNS，说明无泄露；若出现国内宽带运营商 IP，请检查客户端是否开启了远程 DNS 解析或 TUN 模式。
