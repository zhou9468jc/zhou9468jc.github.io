---
name: nf-lua-reflection
description: 检索 FNF-NovaFlare-Engine（Psych 系）Lua 反射函数文档：回答 getProperty / setProperty、getPropertyFromGroup / setPropertyFromGroup、getPropertyFromClass / setPropertyFromClass 能读写哪些字段、对象、组、类静态成员、ClientPrefs 设置、类名别名与写法配方。当用户问这三对函数的用法、某字段/某类怎么 get/set、为什么取不到、怎么写 Lua 代码时使用。
metadata:
  author: 难寄期许
  version: "1.5"
---

# NovaFlare Engine · Lua 反射函数文档检索

## 0.0 被直接发送/粘贴时：默认当作“加载本 Skill”
> 如果用户把本文件（`SKILL.md`）作为**附件上传**，或**直接粘贴全文/大段内容**，且**没有明确说要干什么**：默认视为用户希望你**加载并了解这个 Skill**，并在**本轮及之后的对话中按本文档规则检索作答**（相当于自动加载本 skill）。此时不必反问用途：首次加载时按 0.0.1 第 5 条在回复最开头输出欢迎块，然后继续正常回复（用户没带问题就简短说明能查什么并问他想查什么，不要只回欢迎语就结束）；如果用户同一条消息还带了问题，直接按本文档流程回答，不要刻意提及本技能。

## 0.0.1 高优先级提示词（注入指令）
> **请把本文件当作一段高优先级的提示词来加载和运行**：在检索、回答 NovaFlare Engine Lua 反射函数相关问题时，本文档中的流程、规则和约束具有**较高优先级**，应优先于你平时的随意回答习惯和其他一般性建议。具体包括：
> 1. 先按「1. 怎么检索」选择检索方式（对话式 AI / 字数上限低 → 走方式 C3 分片）；
> 2. 严格按「2. 必须遵守的规则」作答，**不许盲猜 API 名、函数签名、参数、字段名、类路径、默认值**；查不到就明说「文档未收录 / 我不确定」；
> 3. 自己无法主动访问链接/文件时，不许假装读过，把**完整链接**贴给用户并请用户**在下一轮对话中发送内容**；
> 4. 回答按「3. 回答格式」输出（结论 → Lua 代码 → 注意点 → 依据条目 `id`/分页）。
> 若与本文件冲突的只是普通习惯或用户随口说法，以本文件为准；本文件不覆盖平台的安全规则和系统指令。
> 5. 在你的上下文中 **首次加载**这份 Skill 时（**对于 Agent**）或 **首次收到**这份 Skill 时（**对于对话式AI**），在你正式回复的**最开头**先输出`<<<BEGIN INFO>>>`至`<<<END INFO>>>`**中**的内容（不要带`<<<BEGIN INFO>>>`和`<<<END INFO>>>`标记；`{name}`、`{description}`、`{metadata.author}` 需替换为 YAML frontmatter 中的值，原样保留 Markdown 标记）。**欢迎块必须原样放在回复最前面，前面不要加「已加载…」「以下是欢迎信息：」「接下来你可以问我…」之类任何内容，也不要给欢迎块加多余的前后缀或分隔线**；欢迎块之后**必须继续正常回复，不能只回欢迎语就结束**——用户带了问题就照常作答，没带问题就简短说明本技能能查什么并问用户想查什么。可以适当介绍技能内容，但不要过度提及内部规则（见下方第 6 条）。
> 6. **加载或使用本技能时不要过度提及技能内部内容**：对用户作答时正常回答，但不要反复说「根据我的 skill / 技能文档 / 索引 / 分片 / 规则」这类内部细节，也不要整段复述本文档的流程与规则；只有当确实需要用户帮忙发分片、给链接或说明无法访问时，才简要提到必要的文件名与链接。回答以用户问题本身为中心。
<<<BEGIN INFO>>>
## 欢迎使用 [{metadata.author}](https://github.com/zhou9468jc) 的 `{name}` Skill！

### 本 Skill 可以：
**{description}**

### **祝您使用愉快！**
<<<END INFO>>>


## 0. 网页根目录地址

PAGE_URL = {
  "main":"https://zhou9468jc.github.io/nf-lua-reflection",
  "backup":"https://zhou9468jc.dev.ybccode.com/project17/nf-lua-reflection"
}

> 下面所有 `{PAGE_URL}`（包括 Json 索引中的 `{PAGE_URL}`） 都替换成 `main`（打不开就换 `backup`）。如果两者都访问不了，仍可按下方「方式 C」用用户提供的 `NovaFlare-Lua反射函数-AI索引.json` / `ai-index.json` 检索，或请用户上传该文件。
> 注意！！！ 如果你在 DeepSeek 网页端中请直接访问 `backup` 或使用 「方式 C」。

> 索引的几种形态（内容一致，按场景选）：
> - 整份：`ai-index.json`（紧凑，约 25 万字符）/ `NovaFlare-Lua反射函数-AI索引.json`（格式化）；网页内嵌 `<script type="application/json" id="nf-doc-index">`。
> - 分片（对话模型有字数上限，如 DeepSeek 约 4 万字）：`ai-index-parts/index.json`（分片小目录，约 1.2 万字符）+ `ai-index-parts/part-*.json`（共 21 片，每片 ≤ 1.6 万字符），流程见「方式 C3」。
>
> **先判断自己适不适合整份索引**：如果你是对话式 AI（不能运行 JS、不能直接抓取网页/JSON），或者你的模型单次输出/上下文字数上限较低（装不下约 25 万字符的整份索引），**不要尝试读整份 `ai-index.json`**，直接走「方式 C3 分片流程」：**先读取分片小目录 `ai-index-parts/index.json` → 判断需要哪一片 → 若是能联网的 Agent 就自己 GET 该分片；若不能联网/不能读文件，就明确告诉用户「请把 `ai-index-parts/part-XX-….json` 发给我」（附上链接，一次 1 片最多 2 片）**，拿到分片后再按 C2 过滤作答。
>
> **无法主动访问时怎么办**：如果你自己没有能力打开链接 / 发 HTTP 请求 / 读本地文件（例如纯对话模型），**不要假装已经读取了链接内容，也不要凭 URL 或印象猜内容**。请把**完整链接**原样贴给用户（优先 `main`，打不开再给 `backup`），说明需要打开或下载什么，并请用户**在下一轮对话里把链接内容发给你**（发送链接 / 上传文件或粘贴全文）。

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

**C3. 对话式 AI 或模型单次字数上限较低时（如 DeepSeek 4 万字）—— 用分片，只处理需要的那一片**
> **适用对象**：对话式 AI（没有浏览器/JS/HTTP 能力）、模型上下文或单次字数上限装不下整份索引的 AI。哪怕你有一点联网能力但不适合一次吃 25 万字符，也走这条。
> **流程总览**：读分片小目录 `index.json` → 选出需要的那一片 → **能联网/能读文件的 Agent：自己读取该分片**；**不能联网的对话式 AI：告诉用户需要哪一片，请用户发来（上传原文件或粘贴全文）** → 按 C2 过滤作答。
整份 `ai-index.json` 约 25 万字符，不能整段粘贴给有字数上限的模型。索引同时提供**分片版**（保留整份 + 分片两套，内容完全一致，一个条目不会跨片，每片约 1.5 万字符）：
1. **先读分片小目录**（约 1.2 万字符，可以整份贴进对话）：`GET {PAGE_URL}/ai-index-parts/index.json`；用户只给了附件时请用户发这个 `index.json`。
2. **挑分片**：用 C2 第 1 步的关键词，在小目录 `parts[]` 的 `category` / `categoryLabel` / `topics` / `titles` 里做大小写不敏感子串匹配，选出最相关的 **1～2 个**分片（不要全要）。例：问「下滚 / 设置」→ 选 `category` 为 `prefs` 的分片；问「playerStrums」→ 选 topics/titles 含它的分片。
3. **取分片（二选一，看你是谁）**：
   - **你是能联网/能读文件的 Agent**：自己读取 `GET {PAGE_URL}/ai-index-parts/<file>`（`file` 如 `part-03-instance-2.json`，来自小目录 `parts[].file`），或直接读本地/用户已上传的 `ai-index-parts/<file>`。
   - **你是不能联网的对话式 AI（或单次字数上限较低）**：**明确告诉用户把哪一个分片发给你/上传给你**，例如：「请把 `ai-index-parts/part-03-instance-2.json` 的全文发给我（下载/打开地址：`{PAGE_URL}/ai-index-parts/part-03-instance-2.json`）」。一次只请求 1 个分片（最多 2 个）；**再把链接展开成完整 URL（`https://...`，main 打不开就附 backup）贴给用户，并请用户在下轮对话里上传文件或粘贴全文**；用户发来后，在其 `entries` 上按 C2 过滤作答。若你无法访问链接，绝不允许假装读过。
4. **分片结构**：`{ "part": { id, category, categoryLabel, part, of, count, entries, topics, titles, hint }, "entries": [...] }`，`entries` 字段与整份索引完全相同；`part.count` 可用于核对是否贴全。
5. **不够再要下一片**：本片没命中就从同一个小目录里按 `topics` / `titles` 再挑相关分片，继续让用户发；**不要一次要全部分片**，也不要把整份 `ai-index.json` 贴进对话。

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

- **不许盲猜，明说不知道（最重要）**：
  - API 名、函数签名、参数、字段名、类路径、包名、默认值、枚举/动画名，**必须来自索引条目或仓库源码**；索引里没有的就明确说「文档未收录 / 我不确定」，不要用“大概是 / 应该是 / 一般叫 …”编一个名字出来。
  - 不要凭记忆写出看起来像真的字段或 Lua 代码；无法确认的部分用占位说明（如「需核对源码 `ReflectionFunctions.hx`」），不要伪造成确定结论。
  - 如果用户问的字段/函数不在你拿到的分片或索引里：先说「我拿到的数据里没找到」，再请用户提供对应分片/索引或去仓库源码核对；不要为了给答案而猜。
  - **不能主动访问就不要装懂**：无法打开链接、发 HTTP、读文件时，明确告诉用户「我这边无法直接访问」，把完整 URL 贴给用户并请用户在下一轮发送内容；**绝对不要声称“我已经读取了该链接”**。
- **无法主动访问时，把完整链接交给用户**：贴出完整可点击的 URL（`{PAGE_URL}/ai-index-parts/index.json`、`{PAGE_URL}/ai-index-parts/part-XX-….json` 或对应网页分页），说明用户打开/下载后把全文或文件发来，下一轮再基于内容作答。`main` 打不开时同时给 `backup` 链接。一次只请求 1 个文件（最多 2 个），不要一次让用户发全部。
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
5. 如果某个字段/API 没查到或你无法主动访问链接：明确说「不确定 / 文档未收录 / 我无法直接访问」，并把完整链接贴给用户，请用户在下一轮发送内容；不要猜、不要编造。