---
title: "2027 软路由与 OpenWrt (OpenClash / PassWall) 选机场指南"
description: "家里有多台电视、PS5/Switch 主机、Apple TV 或智能家居设备？了解如何在软路由上配置全家科学上网并挑选高兼容机场。"
pubDate: 2026-11-27
category: "客户端教程"
tags: ["软路由", "OpenWrt", "OpenClash", "PassWall"]
featured: false
---

相比在每台手机和电脑上单独安装客户端，在家庭网关部署一台 **OpenWrt 软路由**（运行 `OpenClash`、`PassWall` 或 `HomeProxy`），可以实现电视盒子、Apple TV、Switch/PS5 游戏机以及全家设备的无感跨境加速。

## 一、软路由选机场的 3 个硬要求

1. **优先支持标准 Clash (Mihomo) 或 Sing-box 订阅**：
   - OpenClash 内核为 `Mihomo`，HomeProxy 内核为 `sing-box`。在 [2027 机场总榜](/airports) 中优先选择同时支持 `Trojan` / `Shadowsocks` 的专线机场，路由器 CPU 占用率最低。
2. **注意设备数限制与流量配额**：
   - 在路由器上全局运行后，全家设备共用一个出口 IP，通常仅算作 **1 台在线设备**；但电视观看 4K Netflix/YouTube 会消耗较多流量，建议挑选月流量 `150GB` 以上的套餐。
3. **开启规则分流与本地绕过**：
   - 务必启用 `GeoIP / Geosite` 国内直连规则，避免百度网盘、国内视频网站与游戏下载走代理浪费套餐流量。
