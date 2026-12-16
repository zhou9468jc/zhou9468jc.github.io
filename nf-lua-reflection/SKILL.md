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

> 下面所有 `{PAGE_URL}` 都替换成 `main`（打不开就换 `backup`）。如果两者都访问不了，仍可按下方「方式 C」用用户提供的 `NovaFlare-Lua反射函数-AI索引.json` / `ai-index.json` 检索，或请用户上传该文件。

---

## 1. 怎么检索

文档是一个单文件 SPA（hash 路由），全部内容 + 一份 **724 条**扁平搜索索引（`entries`）。四种方式拿到的是同一份索引，任选能跑通的一种：

| 方式 | 适合的 AI | 是否需要 JS |
|---|---|---|
| **方式 C：纯抓取 JSON 后本地检索** | 对话式 AI / 只能发 HTTP 请求的抓取工具 / 用户给了附件 | **不需要** |
| 方式 A：操作浏览器 | 有浏览器工具的 Agent | 由页面 JS 渲染 |
| 方式 B：页面内执行 JS | 能在页面上下文里跑脚本的 Agent | 需要 |

### 索引长什么样（方式 C 只需要看懂这个）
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
- 检索只用到 `entries` 数组；每条字段：`id` 稳定条目 ID、`cat` 分类、`page` 所属分页、`title` 名称（字段/类·字段/别名/配方需求/指南标题）、`subtitle` 位置（分组/对象/类）、`type` 类型、`writable`（`rw` 读写 / `ro` 只读 / `care` 慎写）、`desc` 说明、`keywords` 额外关键词、`href` 网页定位链接。
- 分类 `cat`：`instance` 140（PlayState 实例字段）· `object` 135（下钻对象字段）· `group` 16（组/数组成员）· `static` 47（类静态成员）· `prefs` 139（ClientPrefs 设置）· `alias` 190（类名别名）· `recipe` 34（写法配方）· `guide` 23（解析机制与坑）。

### 方式 C：没有 JS、不能操作浏览器 —— 纯抓取检索（对话式 AI 默认走这条）
> **不要抓 `{PAGE_URL}/#/search?q=xxx`**：hash 路由由前端 JS 渲染，纯 HTTP 抓到的只是空壳 HTML，拿不到结果列表。正确做法是「拿到索引数据 → 本地过滤」。

**C1. 拿索引数据（按顺序试，成功即停）**
1. `GET {PAGE_URL}/ai-index.json` → 直接得到 724 条 `entries` 的静态 JSON（约 290 KB，无需 JS；主地址失败换备用地址）。
2. 若 404 / 返回的不是 JSON：`GET {PAGE_URL}/`（或 `/index.html`）取页面 HTML 源码，找到 `<script type="application/json" id="nf-doc-index">`，截取它到下一个 `</script>` 之间的文本作为 JSON（其中 `<` 被转义成 `\u003c`，按 JSON 解析会自动还原）。
3. 若页面需要登录或网络不通：不要反复重试，直接请用户上传 `NovaFlare-Lua反射函数-AI索引.json`（或 `ai-index.json`）文件；用户已在对话里贴过 JSON 文本也一样直接用。

**C2. 在 `entries` 上本地过滤（不会写代码也照做）**
1. **提关键词**：从用户问题里挑出字段名、类名、设置名、中文概念；英文统一转小写；多个关键词用空格分开。
   - 例：问「玩家手台第 3 个怎么隐藏」→ `playerStrums visible`
   - 问「怎么改下滚」→ `downScroll`；问「变量遮蔽是什么」→ `变量遮蔽`
   - 问「改 BPM」→ `Conductor bpm`；问「谱面玩家角色」→ `SONG player1`
2. **逐条匹配（AND）**：把每条 entry 的 `title + subtitle + type + desc + keywords` 当成一段文本，判断是否**包含**每个关键词（大小写不敏感；中文按子串）。所有关键词都出现才算命中。
   - 0 条命中：去掉太细的关键词只留核心词重试，或换同义词（`血条`↔`healthBar`、`设置/存档`↔`ClientPrefs`、`音符`↔`Note`、`手台`↔`strum`）。
3. **打分排序**（命中少可跳过，直接保留命中项；命中多时按此排序）：

   | 命中位置 | 加分 |
   |---|---|
   | `title` 与关键词完全相同 | 120 |
   | `title` 以关键词开头 | 60 |
   | `title` 包含关键词 | 35 |
   | `subtitle` 包含关键词 | +12 |
   | `keywords` 包含关键词 | +10 |
   | `type` 包含关键词 | +6 |
   | `desc` 包含关键词 | +5 |
   | 整串查询（未拆词）出现在 `title` | 再 +30 |

   多个关键词的分数相加，按总分降序取前 5～10 条；同分时把 `guide` 排在表单类字段之后即可。
4. **按分类收窄（可选）**：用户说「设置 / 存档 / 下滚」优先 `prefs`；说「类名 / 别名」优先 `alias`；说「怎么写 / 配方」优先 `recipe`；问原因 / 坑优先 `guide`。
5. **输出结果列表**：先列命中条目的 `title`（附 `cat`、`subtitle`、`type`、`writable`），再按第 2、3 节规则给「结论 + Lua 代码 + 注意点」，末尾标注条目 `id`，需要时给可点链接 `{PAGE_URL}/` + `href`（如 `{PAGE_URL}/#/class?focus=class%2Fprefs%2FdownScroll`）。
6. **仍无结果**：明确说「文档未收录，不要编造」，可建议用户提供索引 JSON 或核对仓库源码 `ReflectionFunctions.hx` / `LuaUtils.hx`；不要把猜测写成文档结论。

### 方式 A：能操作浏览器
打开以下地址读取页面可见内容：
- 搜索：`{PAGE_URL}/#/search?q=<URL 编码后的关键词>`，可选 `&cat=<分类>`
- 直接定位：`{PAGE_URL}/#/<分页>?focus=<entry id>`（如 `#/class?focus=class%2Fprefs%2FdownScroll`）
- 接口说明页：`{PAGE_URL}/#/ai`

分页 id：`overview` 总览 / `resolve` 解析机制 / `instance` 实例反射 / `objects` 下钻对象 / `group` 组与数组成员 / `class` 类级反射 / `recipes` 写法配方 / `pitfalls` 限制与坑 / `search` 搜索 / `ai` AI 接口。

### 方式 B：能在页面里执行 JS
```js
NovaFlareDoc.search('playerStrums', {limit: 10})            // 结果数组
NovaFlareDoc.search('downScroll', {category: 'prefs'})
NovaFlareDoc.searchVerbose('animOffsets')                   // {query, tokens, total, results}
NovaFlareDoc.getEntry('class/prefs/downScroll')             // 单条完整记录
NovaFlareDoc.listPages(); NovaFlareDoc.listCategories(); NovaFlareDoc.schema()
```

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