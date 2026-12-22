# 支晨浩 · 研究手记

这是 GitHub Pages 的静态站点文件。当前版本供私下审阅，未替换线上站点。

## 预览
用浏览器打开根目录的 `index.html`。全站导航、站内文章、简历和中英文切换不需要网络；GitHub 与论文原文是外链。每个页面都有对应的中英文地址，英文内容位于 `en/`。

## 结构
```
index.html            封面 + 项目索引 + 本期手记 + 论文/关于 + 研究之外
projects/             项目总目录与 4 个项目详情页
writing/              手记与论文列表、手记正文
cv/                   网页简历（可打印 / 存为 PDF）
archive/              编年：按年份记录手记与项目节点
en/                   以上各页的英文版
rss.xml               订阅源
css/site.css          全站样式
css/cover.css         封面专用样式（仅首页加载）
assets/fonts/         Bodoni Moda（SIL OFL 1.1，自托管）
assets/js/preview.js  图片放大预览（约 20 行，无依赖）
assets/project-*.webp 四个项目页的主视觉插图（3:1）
```

## 维护要点
- 刊头字体是自托管的 Bodoni Moda，文件在 `assets/fonts/`，不要再引系统字体做刊头。
- 每加一篇手记，需要同时改三处：`writing/` 新页面、`writing/index.html` 的列表、`rss.xml` 的 `<item>`，以及 `archive/index.html` 的编年条目。
- 手记页模板：`meta-line`（印章 + 编号 + 日期）→ `h1.title` → `.standfirst` 导语 → `.note-byline`（所属项目 + 阅读时长）→ `.article` 正文 → `.pull` 收束引文 → `.note-foot`（相关项目 + `.pager` 上一则/下一则）。
- 主视觉位置已留好：长文在 `.note-byline` 之后插入 `<figure class="note-art">` 即可，样式与项目页主视觉一致（3:1）。短文不用配图。
- 上一则/下一则：只有一篇手记时两端都是 `.is-empty` 的灰字；加了第二篇后把对应端换成 `<a>`。
- 插图：`assets/project-*.webp` 是四个项目页的主视觉；`assets/field.webp` 是首页封面故事；`assets/barge.webp` 暂未引用，保留备用。原图 `assets/cover.webp` 未删。全部为示意插图，不是实景照片或实验图。
- 全站仍带 `noindex`。正式上线前需去掉，并补 favicon、OG 卡片、canonical 与 `sitemap.xml`。

## 部署时
将站点文件放到 GitHub Pages 指向的目录，保留子目录和 `assets/`，然后移除 / 调整仅预览用的 noindex 设置。正式上线前，请确认页尾帆布袋上院名、标识的公开版本和使用许可。本包未附私人联系方式、简历 PDF、未公开手稿或企业数据。

封面版画是示意，不是科研证据；鹏羽图为设计样机，不是官方产品照片。
