---
name: nf-lua-reflection
description: 检索 FNF-NovaFlare-Engine（Psych 系）Lua 反射函数文档：回答 getProperty / setProperty、getPropertyFromGroup / setPropertyFromGroup、getPropertyFromClass / setPropertyFromClass 能读写哪些字段、对象、组、类静态成员、ClientPrefs 设置、类名别名与写法配方。当用户问这三对函数的用法、某字段/某类怎么 get/set、为什么取不到、怎么写 Lua 代码时使用。
metadata:
  author: 难寄期许 (Unsent)
  version: "1.1"
---

# NovaFlare Engine · Lua 反射函数文档检索

## 0. 网页根目录地址

PAGE_URL = {
  "main":"https://zhou9468jc.github.io/nf-lua-reflection",
  "backup":"https://zhou9468jc.dev.ybccode.com/project17/nf-lua-reflection"
}

> 如果均无法访问，仍可按下方「方式 C」用用户提供的 `NovaFlare-Lua反射函数-AI索引.json` / `ai-index.json` 检索。

---

## 1. 怎么检索（按可用能力从优到次）

文档是一个单文件 SPA（hash 路由），所有内容与一份 **724 条**的扁平搜索索引内嵌在页面里。四种检索方式结果一致，任选能跑通的一种（方式 C 免 JS，方式 A/B 需要浏览器）：

### 方式 A：能操作浏览器（推荐）
打开以下地址，读取页面可见结果：
- 搜索：`{PAGE_URL}/#/search?q=<URL 编码后的关键词>`，可选 `&cat=<分类>`
- 直接定位到某条：`{PAGE_URL}/#/<分页>?focus=<entry id>`（如 `#/class?focus=class%2Fprefs%2FdownScroll`）
- 接口说明页：`{PAGE_URL}/#/ai`（含可复制的提示词与条目字段表）

分页 id：`overview` 总览 / `resolve` 解析机制 / `instance` 实例反射 / `objects` 下钻对象 / `group` 组与数组成员 / `class` 类级反射 / `recipes` 写法配方 / `pitfalls` 限制与坑 / `search` 搜索 / `ai` AI 接口。

### 方式 B：能在页面里执行 JS
```js
NovaFlareDoc.search('playerStrums', {limit: 10})            // 结果数组
NovaFlareDoc.search('downScroll', {category: 'prefs'})
NovaFlareDoc.searchVerbose('animOffsets')                   // {query, tokens, total, results}
NovaFlareDoc.getEntry('class/prefs/downScroll')             // 单条完整记录
NovaFlareDoc.listPages(); NovaFlareDoc.listCategories(); NovaFlareDoc.schema()
```

### 方式 C：免 JS 直接 GET（只能发 HTTP 请求的 AI 用这个）
按顺序尝试，拿到 JSON 后在本地检索，**不需要浏览器、不需要执行 JS**：
1. `GET {PAGE_URL}/ai-index.json`（主地址或备用地址均可，根目录下与 `index.html` 同放的静态 JSON，724 条 entries，内容与页面内嵌 JSON 一致）。
2. 若返回 404 / 非 JSON：`GET {PAGE_URL}/` 取页面 HTML，截取 `<script type="application/json" id="nf-doc-index">…</script>` 之间的内容再 `JSON.parse`（脚本标签内 `<` 被转义为 `\u003c`，JSON.parse 能正常还原）。
3. 若页面需要登录、拿不到正文，不要反复重试：请用户提供 `NovaFlare-Lua反射函数-AI索引.json`（或 `ai-index.json`）附件后直接解析，不需要联网。

### 索引结构
```json
{
  "meta": { "version": "4.1 (1.2.5)", "commit": "e36515b…", "entryCount": 724 },
  "usage": { "entryFields": {…}, "rules": [...] },
  "categories": [{ "id": "instance", "label": "PlayState 字段", "count": 140 }, ...],
  "pages": [{ "id": "instance", "title": "实例反射", "href": "#/instance", "count": 142 }, ...],
  "entries": [
    { "id": "instance/ps/0/3", "cat": "instance", "page": "instance", "pageTitle": "实例反射",
      "title": "boyfriend", "subtitle": "PlayState 实例字段 › 角色与站位",
      "type": "Character", "writable": "rw", "desc": "…", "keywords": "…", "href": "#/instance?focus=instance%2Fps%2F0%2F3" }
  ]
}
```
`writable`：`rw` 读写 / `ro` 只读 / `care` 慎写；指南与配方为空。
分类 `cat`：`instance` 140 · `object` 135 · `group` 16 · `static` 47 · `prefs` 139 · `alias` 190 · `recipe` 34 · `guide` 23。

### 检索规则（手写检索时照此匹配）
1. 查询转小写，按空格拆成最多 6 个关键词，**取交集**（AND），对 `title / subtitle / type / desc / keywords` 做子串匹配；中文同样按子串。例如用户问「`playerStrums` 的 `x`」→ 用 `playerStrums x`；问「怎么改下滚」→ 用 `downScroll`。
2. 打分优先级：`title` 精确 120 / 前缀 60 / 包含 35；`subtitle` +12；`keywords` +10；`type` +6；`desc` +5；整串命中 `title` 再 +30。命中后按 `score` 降序取前几条即可。
3. 回答时优先引用 `instance` / `object` / `group` / `static` / `prefs` / `recipe`；概念性问题读 `guide` 条目。
4. 结果里带 `href` 或 `page`，需要时可提示用户点开对应分页定位查看。

---

## 2. 基于索引作答时必须遵守的规则

- **静态字段不属于实例**：`SONG`、`curStage`、`storyPlaylist`、`stageUI` 等是 `PlayState` 静态字段，`getProperty('SONG.bpm')` 取不到；必须 `getPropertyFromClass('states.PlayState', 'SONG.bpm')`。索引 `instance` 分类里「类静态字段」分组的 `desc` 已带提醒，不要把它当成 `getProperty` 可用。
- **Map 必须显式 `allowMaps=true`**：`extraData`、`animOffsets`、`gameplaySettings`、`variables`、`modchartSprites`、`modchartTexts` 等；`FromGroup` 的 `allowMaps` 只作用于属性遍历最后一段。注意 `getPropertyFromClass('backend.ClientPrefs', …)` 会自动补 `data.` 前缀，`gameplaySettings` 是 Map；`keyBinds / gamepadBinds / modsData` 因自动补前缀取不到。
- **`variables` 全局遮蔽**：`PlayState.instance.variables` 存在同名键时，任何对象、任何路径段、类级反射都会优先读写该变量；提醒用户不要用常用字段名做 `setVar` 变量名。
- **本仓库没有 `allowInstances` 参数**：`setProperty*` 只有 `allowMaps`；`instanceArg()` 只被 `callMethod / callMethodFromClass` 解析。`setProperty` 恒返回 `true`；`setPropertyFromGroup` 返回写入的 value；`setPropertyFromClass` 类找不到返回 `nil`。
- **FromGroup 细节**：单段组名直接 `Reflect.getProperty(目标实例, 组名)`，不查 `variables` 与 Lua 精灵表；带点路径走 `getPropertyLoop`；`FlxTypedGroup` 取 `members[index]`，普通数组取 `[index]`；第三参数 `property` 传整数时再对成员做一层下标；不支持 `[]`。
- **反射不能调函数 / 新增字段**：调方法用 `callMethod` / `callMethodFromClass`，创建实例用 `createInstance`，删成员用 `removeFromGroup`。
- **值返回是快照**：`getProperty` 返回的 table 改了不会回写引擎，写回必须用 `set*` 系列。
- **搜不到时明确说不知道**：索引中没有的字段 / 类不要编造，可提示「文档未收录，以仓库源码 `ReflectionFunctions.hx` / `LuaUtils.hx`（提交 `e36515b`）为准」。

---

## 3. 回答格式

1. 先给结论：能不能读写、用哪个函数、路径怎么写。
2. 给可直接复制的 Lua 代码（引号、`allowMaps`、静态字段写法都写对）。
3. 附 1–2 条注意点（遮蔽、只读、副作用 setter、性能等）。
4. 标注依据的索引条目 `id` 或对应分页，便于用户回网页核对。