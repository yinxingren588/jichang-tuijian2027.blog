# 内容维护与扩展指南 (`jichang-tuijian2027.blog`)

本博客基于 **Astro 5 + Tailwind CSS + Content Collections** 构建，所有机场评测与博客文章均通过强类型 Markdown/MDX 管理。

## 1. 如何新增或修改“2027 推荐机场”

所有机场档案存放在 `src/content/airports/` 目录下（支持 `.md` 或 `.mdx`）：

1. 复制 `src/content/airports/sample-flagship-iepl.md` 并重命名（例如 `my-airport-name.md`，文件名即 URL `/airports/my-airport-name`）。
2. 修改 Frontmatter 元数据：
   - `rank2027`: 榜单排名（数字越小越靠前）
   - `rating`: 0–10 综合评分
   - `tier`: `'旗舰专线' | '高性价比' | 'AI与流媒体特化' | '轻量备用'`
   - `lineType`: `'IEPL/IPLC专线' | 'BGP中转' | '混合专线' | '直连优化'`
   - `isTemplateSample`: 替换为真实数据后设为 `false`
3. 保存后，首页 Top 3、`/airports` 对比表格及筛选器会自动同步更新。

## 2. 如何发布新文章

在 `src/content/posts/` 下新建 `.md` 或 `.mdx` 文件，填写 `title`、`description`、`pubDate`、`category`（可选：`年度榜单`、`深度评测`、`避坑指南`、`协议科普`、`客户端教程`）即可自动生成文章页、目录（TOC）、RSS 与 Sitemap。

## 3. 常用命令

```bash
npm run dev      # 启动本地开发预览
npm run build    # 运行 TypeScript 校验并构建静态站点到 dist/
npm run preview  # 预览构建产物
```
