# NovaFlare Engine · Lua 反射函数文档（网页工程）

依据仓库 FNF-NovaFlare-Engine（提交 e36515b，2026-12-13，版本 4.1 (1.2.5)）源码整理的三对 Lua 反射函数文档。
单文件自包含 HTML，离线可直接双击打开；共 10 个 hash 路由分页（总览 / 解析机制 / 实例反射 / 下钻对象 / 组与数组成员 / 类级反射 / 写法速查 / 限制与坑 / 全局搜索 / AI 接口）。

## 目录

- `NovaFlare-Lua反射函数文档.html`：最终成品，单文件自包含（CSS / JS / 搜索索引 JSON 全部内联），可直接打开或发布。
- `NovaFlare-Lua反射函数-AI索引.json`：与网页内嵌 `<script type="application/json" id="nf-doc-index">` 完全相同的 724 条扁平索引（meta / usage / categories / pages / entries），可直接交给 AI 检索，无需执行 JS。
- `src/`：构建源码
  - `template.html`：页面骨架（顶栏搜索框、内嵌 JSON 占位 `/*{{INDEX_JSON}}*/`、模板占位 `/*{{CSS}}*/` `/*{{JS}}*/`）
  - `style.css`：全部样式
  - `data_gen.js`：由 `gen.py` 从仓库提取的 190 条类名别名（CLASS_ALIASES）与 139 个 ClientPrefs 字段（CLIENTPREFS）
  - `data_hand.js`：手工整理的 PlayState 140 项字段、角色 / 精灵 / 音符 / 手台 / 其它对象字段、SONG 结构、类静态成员、组列表、写法配方（RECIPES）、Modchart 字段
  - `index_lib.js`：搜索索引构建（buildIndexData）、搜索打分（searchIndex）、高亮（markTokens）、指南条目（GUIDE_ENTRIES）
  - `app_part1.js` ~ `app_part4.js`：页面渲染（overview / resolve / instance / objects / group / class / recipes / pitfalls / search / ai）、路由、筛选、复制按钮、NovaFlareDoc API、顶栏搜索与快捷键
  - `build_all.py`：一键构建脚本（拼装 HTML + 生成内嵌 JSON + 输出独立索引 JSON）
  - `gen.py`：从已克隆仓库重新生成 data_gen.js（需要仓库源码路径，可选；不运行也可直接用现有 data_gen.js 构建）

## 重新构建

需要 Python 3 与 Node.js（仅用于生成 JSON 索引与校验）。

```bash
cd src
DOC_OUT=.. python3 build_all.py
```

`DOC_OUT` 指定输出目录（默认是 `src` 的上一级目录），生成 `NovaFlare-Lua反射函数文档.html` 与 `NovaFlare-Lua反射函数-AI索引.json`。
只想改样式 / 文案：编辑 `style.css`、`data_hand.js` 或 `app_part*.js` 后重新运行脚本即可；索引与高亮定位锚点（`data-eid`）由同一份数据自动生成，保持一致。

## AI 搜索接口速查

- 页面内 JS API：`window.NovaFlareDoc.search(query, {category, page, limit, offset})`、`searchVerbose`、`getEntry(id)`、`listPages()`、`listCategories()`、`schema()`、`dumpIndex()`、`open(id)`
- URL 路由：`#/search?q=<关键词>&cat=<分类>`；`#/<page>?focus=<entry id>` 定位并高亮；`#/ai` 接口说明页
- 内嵌 JSON：`<script type="application/json" id="nf-doc-index">`（与独立 JSON 文件内容一致）
- 分类：instance 140 / object 135 / group 16 / static 47 / prefs 139 / alias 190 / recipe 34 / guide 23，共 724 条

## 说明

- 索引与文档内容基于 e36515b；若仓库后续提交改动了 ReflectionFunctions.hx / LuaUtils.hx，请以新源码为准。
- 线上已发布版本与本压缩包内 HTML 一致；网页链接由豆包网页托管，重新发布可在豆包中操作或使用发布工具。
