# souriki.cv — Danny 的个人博客

用 [Eleventy (11ty)](https://www.11ty.dev/) 构建的静态博客，部署在 GitHub Pages，自定义域名 https://souriki.cv 。

## 目录结构

```
.
├── .github/workflows/deploy.yml   # GitHub Actions 自动构建并部署
├── eleventy.config.js             # Eleventy 配置（集合、过滤器）
├── package.json
└── src/
    ├── _data/site.json            # 站点信息（标题、域名、作者）
    ├── _includes/
    │   ├── base.njk               # 全站布局（导航、页脚）
    │   └── post.njk               # 文章页布局
    ├── assets/style.css           # 全站样式（深浅色跟随系统）
    ├── posts/                     # 文章：一篇一个 Markdown 文件
    │   ├── posts.json             # 文章默认布局与 URL 规则
    │   └── hello-souriki-cv.md    # 开博文
    ├── index.njk                  # 首页（自动列出最新文章）
    ├── archive.njk                # 文章归档（按年份）
    ├── categories.njk             # 分类列表
    ├── category.njk               # 单个分类页（自动生成）
    ├── tags.njk                   # 标签页
    ├── about.njk                  # 关于页
    ├── feed.njk                   # RSS → /feed.xml
    ├── sitemap.njk                # 站点地图 → /sitemap.xml
    └── CNAME                      # 自定义域名 souriki.cv
```

## 发新文章

在 `src/posts/` 下新建一个 Markdown 文件，文件名用英文小写加连字符，它会成为文章 URL（例如 `my-new-post.md` → `/posts/my-new-post/`）。

文件格式示例：

```markdown
---
title: "文章标题"
date: 2026-12-20
category: 技术
tags:
  - 工具
  - 笔记
description: "一两句话摘要，会显示在首页、归档和 RSS 里。"
---

正文从这里开始，支持 Markdown：标题、列表、引用、代码块、图片等。

## 小标题

段落文字……
```

字段说明：

- `title`：文章标题（必填）
- `date`：发布日期，`YYYY-MM-DD`（必填；首页和归档按日期倒序）
- `category`：分类，一个即可，如 `技术` / `生活` / `随笔`（新分类会自动生成分类页；常用分类的 URL 在 `eleventy.config.js` 的 `CATEGORY_SLUGS` 里映射）
- `tags`：标签列表，可多个
- `description`：摘要（建议填写）

写好后提交并推送到 `main` 分支即可，GitHub Actions 会自动构建并部署，几分钟后线上生效。首页、归档、分类、标签、RSS 和 sitemap 都会自动更新，不需要改任何模板。

图片：把图片文件放进 `src/assets/`（例如 `src/assets/my-photo.jpg`），在文章里用 `![说明](/assets/my-photo.jpg)` 引用。

## 本地预览与构建

需要 Node.js 18 或更新版本。

```bash
npm install     # 第一次先装依赖
npm run serve   # 本地预览，默认 http://localhost:8080 ，改文件自动刷新
npm run build   # 构建到 _site/ 目录
```

## 部署方式

推送到 `main` 分支会触发 `.github/workflows/deploy.yml`：

1. `npm ci` 安装依赖，`npm run build` 用 Eleventy 构建到 `_site/`；
2. 用官方 `actions/upload-pages-artifact` 上传构建产物；
3. 用官方 `actions/deploy-pages` 发布到 GitHub Pages。

⚠️ **第一次切换到这套结构时注意**：仓库 Settings → Pages 里的发布来源（Build and deployment → Source）需要从 **Deploy from a branch** 改成 **GitHub Actions**，否则工作流部署不会生效（或仍在发布旧的单页 `index.html`）。改完后自定义域名 `souriki.cv` 和 Enforce HTTPS 保持原设置即可；构建产物里带有 `CNAME` 文件，域名不会丢。DNS（Ola.cv 上的 A 记录和 www CNAME）不需要改动。

切换前建议先确认工作流能跑通；旧的单页 `index.html` 在切换后不再被发布，可以从仓库删除（保留在 git 历史里）。
