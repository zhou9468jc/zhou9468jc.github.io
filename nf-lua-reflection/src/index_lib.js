// ===================== 文档索引 / 搜索内核（浏览器与 Node 通用，不依赖 DOM） =====================
const CAT_LABELS = {
  instance: 'PlayState 字段',
  object: '对象字段',
  group: '组 / 数组',
  static: '类静态成员',
  prefs: 'ClientPrefs 设置',
  alias: '类名别名',
  recipe: '写法配方',
  guide: '机制与坑'
};
const CAT_ORDER = ['all', 'instance', 'object', 'group', 'static', 'prefs', 'alias', 'recipe', 'guide'];

const GUIDE_ENTRIES = [
  { id:'guide/fn-table', page:'overview', title:'六个反射函数一览（签名 / 返回值 / 参数）', subtitle:'总览 › 函数对照', desc:'getProperty / setProperty / getPropertyFromGroup / setPropertyFromGroup / getPropertyFromClass / setPropertyFromClass 的签名、返回值和 allowed 参数对照。', keywords:'签名 参数 返回值 allowMaps allowInstances 函数 一览' },
  { id:'guide/differences', page:'overview', title:'与官方文档（Psych 版）的差异', subtitle:'总览 › 以本仓库源码为准', desc:'本仓库没有 allowInstances 参数；setProperty 恒返回 true；instanceArg 只被 callMethod 解析；FromGroup 的 property 是 Dynamic。', keywords:'allowInstances instanceArg 差异 返回值 psych 官方' },
  { id:'guide/target', page:'resolve', title:'目标实例：getTargetInstance()', subtitle:'解析机制 › 1. 目标实例', desc:'正常时目标是 PlayState.instance；死亡且 GameOverSubstate.instance != null 时 getProperty / setProperty 改读 GameOverSubstate.instance。', keywords:'目标实例 PlayState GameOverSubstate 死亡 getTargetInstance' },
  { id:'guide/first-seg', page:'resolve', title:'路径首段：getObjectDirectly(name, true)', subtitle:'解析机制 › 2. 路径首段', desc:'首段 this / instance / game 恒为 PlayState.instance；其它名字先查 getLuaObject（modchartSprites → modchartTexts → variables），再查 getVarInArray(getTargetInstance(), name)。只有首段查 Lua 精灵 / 文本表。', keywords:'首段 getObjectDirectly getLuaObject modchartSprites modchartTexts this instance game' },
  { id:'guide/precedence', page:'resolve', title:'单段读写优先级：getVarInArray / setVarInArray', subtitle:'解析机制 › 3. 四级优先级', desc:'① 含 [ 走下标分支；② allowMaps 且对象是 Map 走 get/set；③ PlayState.instance.variables 同名键优先（全局遮蔽）；④ 兜底 Reflect.getProperty / setProperty。', keywords:'优先级 getVarInArray setVarInArray 下标 Map variables Reflect' },
  { id:'guide/path', page:'resolve', title:'点号与下标：路径怎么写', subtitle:'解析机制 › 4. 路径写法', desc:'用点号访问字段、[i] 访问数组下标；带 [ 的路径在 getVarInArray 中逐段按下标解析且无视 allowMaps。', keywords:'路径 点号 下标 数组 [index] 写法' },
  { id:'guide/repoint', page:'resolve', title:'getPropertyFromClass 的 classRepoint / varRepoint / specialKeyCheck', subtitle:'解析机制 › 5. 类级改写', desc:'classVar 先按 Iris.proxyImports 别名重定向再 Type.resolveClass；ClientPrefs 自动补 data. 前缀且 noteSplashes → data.showSplash；移动端 FlxG.key 特判 extraKeyReturn1~4。', keywords:'classRepoint varRepoint specialKeyCheck ClientPrefs data. 别名 proxyImports 类名' },
  { id:'guide/group-parse', page:'resolve', title:'FromGroup 的解析：getPropertyLoop / getGroupStuff', subtitle:'解析机制 › 6. 组解析', desc:'variable 单段时 Reflect.getProperty(目标实例, obj)，不查 variables；带点走 getPropertyLoop；成员取 FlxTypedGroup.members[index] 或数组 [index]；property 为整数时再下一层下标，字符串按 . 拆分走 Reflect。', keywords:'FromGroup getGroupStuff setGroupStuff getPropertyLoop members 索引 property' },
  { id:'guide/start-names', page:'instance', title:'getProperty 路径首段可以写什么', subtitle:'实例反射 › 路径首段', desc:'this / instance / game / 字段名 / Lua 精灵 tag / Lua 文本 tag / variables 变量名。', keywords:'首段 起点 this instance game tag luaSprite luaText' },
  { id:'guide/playstate-table', page:'instance', title:'PlayState 实例字段总表（140 项）', subtitle:'实例反射 › 字段总表', desc:'按分组列出 PlayState 实例可读写的字段：角色与站位、手台与音符、镜头、界面与文本框、血条与计时、状态与进度、谱面与变量、舞台与特效等。', keywords:'PlayState 实例 字段 总表 全部 140' },
  { id:'guide/song', page:'objects', title:'谱面数据 SONG / SwagSection / EventNote', subtitle:'下钻对象 › 谱面结构', desc:'SONG 是 PlayState 的静态字段，实例反射取不到，必须用 getPropertyFromClass(\'states.PlayState\', \'SONG.xxx\')；notes 数组可用下标路径。', keywords:'SONG SwagSong SwagSection EventNote 谱面 bpm speed notes sectionNotes 静态字段' },
  { id:'guide/lua-objects', page:'objects', title:'Lua 创建的对象：makeLuaSprite / makeLuaText / makeFlxAnimateSprite', subtitle:'下钻对象 › Lua 对象', desc:'用 tag 直接作 getProperty / setProperty 路径起点；modchartSprites / modchartTexts 作为 Map 访问时需要 allowMaps。', keywords:'makeLuaSprite makeLuaText makeFlxAnimateSprite ModchartSprite ModchartAnimateSprite tag' },
  { id:'guide/clientprefs', page:'class', title:'ClientPrefs.data 字段全表（139 项）', subtitle:'类级反射 › 设置项', desc:'getPropertyFromClass(\'backend.ClientPrefs\', \'data.xxx\') 读写存档设置；字段自动补 data. 前缀，gameplaySettings 是 Map 需 allowMaps；keyBinds / gamepadBinds / modsData 因前缀规则取不到。', keywords:'ClientPrefs data downScroll gameplaySettings keyBinds 设置 存档' },
  { id:'guide/aliases', page:'class', title:'类名别名总表（Iris.proxyImports，190 条）', subtitle:'类级反射 › 类名别名', desc:'classVar 可以写旧 Psych 风格类名或别名，引擎按 proxyImports 重定向到真实类；例如 states.PlayState、backend.ClientPrefs、flixel.FlxG。', keywords:'别名 proxyImports 类名 重定向 190 classVar' },
  { id:'guide/shadow', page:'pitfalls', title:'变量遮蔽：variables 同名键会遮蔽字段', subtitle:'限制与坑 › 1. 变量遮蔽', desc:'PlayState.instance.variables 存在同名键时，任何对象、任何路径段、类级反射都会优先读 / 写这个变量，而不是字段本身。避免用常用字段名做 setVar 变量名。', keywords:'variables 遮蔽 同名 setVar 坑 优先' },
  { id:'guide/static', page:'pitfalls', title:'静态字段不属于实例', subtitle:'限制与坑 › 2. 静态字段', desc:'SONG、curStage、storyPlaylist 等是 PlayState 的静态字段，getProperty(\'SONG.bpm\') 取不到；需 getPropertyFromClass(\'states.PlayState\', \'SONG.bpm\')，或经 instance 访问实例字段。', keywords:'静态字段 SONG curStage storyPlaylist getPropertyFromClass' },
  { id:'guide/maps', page:'pitfalls', title:'Map 必须显式 allowMaps', subtitle:'限制与坑 › 3. allowMaps', desc:'extraData、animOffsets、gameplaySettings、variables、modchartSprites 等 Map 默认走 Reflect 取不到键；传 allowMaps=true 才走 get/set。注意 allowMaps 的作用域差别。', keywords:'allowMaps Map extraData animOffsets gameplaySettings variables' },
  { id:'guide/no-call', page:'pitfalls', title:'不能通过反射调用函数 / 新增字段', subtitle:'限制与坑 › 4. 不能调函数', desc:'反射只能读写字段，不能调用方法或凭空新增字段；调方法用 callMethodFromClass，创建实例用 createInstance。', keywords:'调用函数 方法 新增字段 callMethod createInstance' },
  { id:'guide/setter', page:'pitfalls', title:'只读属性与副作用 setter', subtitle:'限制与坑 › 5. 只读与副作用', desc:'Reflect.setProperty 对不存在字段或只读属性不会生效，但 setProperty 仍返回 true；部分 setter 有副作用（改 x/y 触发 updateHitbox 等）。', keywords:'只读 副作用 setter 返回 true 无效' },
  { id:'guide/values', page:'pitfalls', title:'值转换与返回', subtitle:'限制与坑 › 6. 值转换', desc:'引擎值转 Lua 类型；数组 / 结构体返回的是 table 快照，改 table 不会回写，需 setProperty / setPropertyFromClass / FromGroup 写回。', keywords:'值转换 返回 快照 table 数组 结构体' },
  { id:'guide/perf', page:'pitfalls', title:'性能与边界', subtitle:'限制与坑 › 7. 性能与边界', desc:'反射依赖大量运行时反射，CPU 开销偏高；不要在 update / onUpdatePost 里每帧大量 get/set，可缓存结果。', keywords:'性能 开销 每帧 update 缓存 边界' },
  { id:'guide/failures', page:'pitfalls', title:'各函数的失败行为速查', subtitle:'限制与坑 › 8. 失败行为', desc:'空路径、类找不到、组不存在、成员为 null 时各函数返回什么、是否打红字日志。', keywords:'失败 返回 nil 报错 日志 空路径 越界' },
  { id:'guide/helpers', page:'pitfalls', title:'同一文件里的配套反射工具', subtitle:'限制与坑 › 9. 配套工具', desc:'callMethod / callMethodFromClass / createInstance / removeFromGroup / addInstance / instanceArg，以及与三对 get/set 的分工。', keywords:'callMethod callMethodFromClass createInstance removeFromGroup addInstance instanceArg 配套' }
];

function buildIndexData(){
  const E = [];
  const mkHref = (page, id) => '#/' + page + '?focus=' + encodeURIComponent(id);
  const push = (o) => { o.href = mkHref(o.page, o.id); E.push(o); };

  PS_GROUPS.forEach((g, gi) => {
    const gtitle = g.title || g.g || '';
    const isStaticGroup = gtitle.indexOf('静态') > -1;
    g.items.forEach((it, ii) => push({
      id: 'instance/ps/' + gi + '/' + ii, cat:'instance', page:'instance',
      title: it.n, subtitle: 'PlayState 实例字段 › ' + gtitle, type: it.t, writable: it.w,
      desc: (it.d || '') + (isStaticGroup ? '　（注意：这是 PlayState 的静态字段，getProperty / setProperty 取不到；实例表里列出是为了对照，请改用 getPropertyFromClass(\'states.PlayState\', \'' + it.n + '…\')）' : ''),
      keywords: 'getProperty setProperty playstate 实例字段 ' + gtitle + (isStaticGroup ? ' 静态字段 getPropertyFromClass 取不到 类级反射' : '')
    }));
  });

  CHAR_FIELDS.forEach((it, i) => push({
    id:'objects/char/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › Character（boyfriend / dad / gf）',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'character boyfriend dad gf 角色'
  }));
  SPRITE_FIELDS.forEach((it, i) => push({
    id:'objects/spr/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › FlxSprite / FlxObject 通用字段',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'flxsprite flxobject 精灵 通用'
  }));
  NOTE_FIELDS.forEach((it, i) => push({
    id:'objects/note/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › Note（notes / unspawnNotes 成员）',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'note 音符 strumTime noteData unspawnNotes'
  }));
  STRUM_FIELDS.forEach((it, i) => push({
    id:'objects/strum/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › StrumNote（playerStrums / opponentStrums / strumLineNotes 成员）',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'strumnote 手台 playerStrums opponentStrums strumLineNotes'
  }));
  OTHER_OBJECTS.forEach((g, gi) => {
    const gtitle = g.title || g.g || '';
    g.items.forEach((it, ii) => push({
      id:'objects/oth/' + gi + '/' + ii, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › ' + gtitle,
      type:it.t, writable:it.w, desc:it.d || '', keywords:'对象 ' + gtitle
    }));
  });
  SONG_DOC.song.forEach((it, i) => push({
    id:'objects/song/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › 谱面 SONG 结构',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'SONG 谱面 SwagSong states.PlayState 静态字段'
  }));
  MODCHART_FIELDS.forEach((it, i) => push({
    id:'objects/modchart/' + i, cat:'object', page:'objects', title:it.n, subtitle:'下钻对象 › Lua 创建的对象（ModchartSprite / ModchartAnimateSprite / FlxText）',
    type:it.t, writable:it.w, desc:it.d || '', keywords:'makeLuaSprite makeLuaText modchart 对象'
  }));

  GROUP_LIST.forEach((r, i) => push({
    id:'group/list/' + i, cat:'group', page:'group', title:r[0], subtitle:'组与数组成员 › ' + r[1] + ' → ' + r[2],
    type:r[1], writable:'rw', desc:r[3] + '　示例：' + r[4], keywords:'getPropertyFromGroup setPropertyFromGroup 组 数组 ' + r[0]
  }));

  CLASS_STATICS.forEach((c, ci) => {
    c.items.forEach((it, ii) => push({
      id:'class/st/' + ci + '/' + ii, cat:'static', page:'class', title:c.cls + ' · ' + it.n,
      subtitle:'类静态成员 › ' + c.cls + (c.alias && c.alias !== '—' ? '（别名 ' + c.alias + '）' : ''),
      type:it.t, writable:it.w, desc:it.d || '', keywords:'getPropertyFromClass setPropertyFromClass 类静态 ' + c.cls + ' ' + it.n
    }));
  });

  CLIENTPREFS.forEach(p => push({
    id:'class/prefs/' + p.name, cat:'prefs', page:'class', title:'data.' + p.name,
    subtitle:'ClientPrefs.data › ' + p.g, type:p.type, writable:'rw',
    desc:(p.d || '') + '（默认：' + (p.default == null ? '—' : p.default) + '）',
    keywords:'ClientPrefs 设置 backend.ClientPrefs data.' + p.name + ' ' + p.g
  }));

  CLASS_ALIASES.forEach((a, i) => push({
    id:'class/alias/' + i, cat:'alias', page:'class', title:a[0], subtitle:'类名别名 → ' + a[1],
    type:'class', writable:'', desc:'classVar 可写别名 ' + a[0] + '，classRepoint 重定向到 ' + a[1],
    keywords:'别名 proxyImports classVar ' + a[1]
  }));

  RECIPES.forEach((r, i) => push({
    id:'recipe/' + i, cat:'recipe', page:'recipes', title:r[0], subtitle:'写法速查 › 常用配方',
    type:'Lua', writable:'', desc:r[1].replace(/\n/g, ' ； ') + (r[2] ? '　— ' + r[2] : ''),
    keywords:'写法 配方 示例 recipe ' + r[1]
  }));

  GUIDE_ENTRIES.forEach(g => push({
    id:g.id, cat:'guide', page:g.page, title:g.title, subtitle:g.subtitle, type:'指南',
    writable:'', desc:g.desc, keywords:'机制 指南 坑 ' + (g.keywords || '')
  }));

  const pages = [
    { id:'overview', title:'总览', sub:'六个函数与能力地图' },
    { id:'resolve', title:'解析机制', sub:'路径、目标实例、优先级' },
    { id:'instance', title:'实例反射', sub:'getProperty / setProperty' },
    { id:'objects', title:'下钻对象', sub:'Character / Note / SONG …' },
    { id:'group', title:'组与数组成员', sub:'getPropertyFromGroup 系列' },
    { id:'class', title:'类级反射', sub:'getPropertyFromClass 系列' },
    { id:'recipes', title:'写法速查', sub:'34 条常用配方' },
    { id:'pitfalls', title:'限制与坑', sub:'变量遮蔽、静态字段、失败行为' },
    { id:'search', title:'全局搜索', sub:'跨页搜字段 / 类 / 设置 / 配方' },
    { id:'ai', title:'AI 接口', sub:'给 AI 调用的搜索 API 与索引' }
  ];
  pages.forEach((p, i) => { p.href = '#/' + p.id; p.num = (i < 10 ? '0' : '') + i; p.count = E.filter(e => e.page === p.id).length; });

  return {
    meta: {
      title: 'NovaFlare Engine · Lua 反射函数文档索引',
      repo: 'https://github.com/NovaFlare-Engine-Concentration/FNF-NovaFlare-Engine',
      commit: 'e36515bf6de9ba645b0939176d6429e1d1e9a629',
      version: '4.1 (1.2.5)',
      apiVersion: '1.0',
      entryCount: E.length
    },
    usage: {
      summary: '把 entries 当作扁平记录集合：按 title / subtitle / desc / keywords 做大小写不敏感的子串匹配（多个关键词取交集），命中后按 href 或 page 回到文档对应条目。',
      access: [
        '浏览器控制台 / 自动化浏览器注入 JS：window.NovaFlareDoc.search(query, opts)',
        'URL 路由：#/search?q=<关键词>&cat=<分类>；#/<page>?focus=<entry id> 直接定位并高亮条目；#/ai 查看接口说明',
        'JSON：网页内嵌 <script type="application/json" id="nf-doc-index"> 或随附的 NovaFlare-Lua反射函数-AI索引.json'
      ],
      search: 'search(query, {category?, page?, limit?, offset?}) → [{id, cat, categoryLabel, page, pageTitle, title, subtitle, type, writable, desc, href, score}]',
      entryFields: {
        id: '稳定条目 ID，用于 #/<page>?focus=<id> 定位；如 instance/ps/0/3、class/prefs/downScroll、class/alias/0、guide/shadow',
        cat: '分类：instance | object | group | static | prefs | alias | recipe | guide',
        page: '所属分页 id：overview | resolve | instance | objects | group | class | recipes | pitfalls',
        title: '条目名称（字段名 / 类名 / 配方需求 / 指南标题）',
        subtitle: '所在位置（表单分组 / 对象 / 类）',
        type: '类型签名（Haxe 类型或 Lua 类型）',
        writable: 'rw 读写 | ro 只读 | care 慎写',
        desc: '说明文字（可能含代码片段与注意事项）',
        keywords: '额外检索关键词',
        href: '在文档中的跳转链接（hash 路由）'
      },
      rules: [
        '静态字段（SONG.* / curStage / storyPlaylist）不属于实例，必须用 getPropertyFromClass("states.PlayState", ...)',
        'Map（extraData / animOffsets / gameplaySettings / variables / modchartSprites）需 allowMaps=true',
        '避免用常用字段名做 setVar 变量名，variables 会全局遮蔽同名字段',
        '本仓库没有 allowInstances 参数；setProperty 系列返回写入的 value（getProperty 类返回 nil 表示失败/不存在）'
      ]
    },
    categories: CAT_ORDER.map(id => ({ id, label: id === 'all' ? '全部' : CAT_LABELS[id], count: id === 'all' ? E.length : E.filter(e => e.cat === id).length })),
    pages,
    entries: E
  };
}

function searchIndex(index, query, opts){
  opts = opts || {};
  const q = String(query == null ? '' : query).trim().toLowerCase();
  if(!q) return { query:'', tokens:[], total:0, results:[] };
  const tokens = q.split(/\s+/).filter(Boolean).slice(0, 6);
  const cat = opts.category && opts.category !== 'all' ? opts.category : null;
  const pg = opts.page || null;
  const list = [];
  for(const e of index.entries){
    if(cat && e.cat !== cat) continue;
    if(pg && e.page !== pg) continue;
    const t = String(e.title || '').toLowerCase();
    const sub = String(e.subtitle || '').toLowerCase();
    const ty = String(e.type || '').toLowerCase();
    const d = String(e.desc || '').toLowerCase();
    const kw = String(e.keywords || '').toLowerCase();
    let score = 0, ok = true;
    for(const tok of tokens){
      let s = 0;
      if(t === tok) s = 120;
      else if(t.startsWith(tok)) s = 60;
      else if(t.includes(tok)) s = 35;
      if(sub.includes(tok)) s += 12;
      if(kw.includes(tok)) s += 10;
      if(ty.includes(tok)) s += 6;
      if(d.includes(tok)) s += 5;
      if(!s){ ok = false; break; }
      score += s;
    }
    if(!ok) continue;
    if(t.includes(q)) score += 30;
    list.push({ e, score });
  }
  list.sort((a, b) => b.score - a.score || CAT_ORDER.indexOf(a.e.cat) - CAT_ORDER.indexOf(b.e.cat) || String(a.e.title).localeCompare(String(b.e.title)));
  const total = list.length;
  const offset = Math.max(0, opts.offset || 0);
  const limit = opts.limit == null ? 50 : Math.max(0, opts.limit);
  const results = list.slice(offset, offset + limit).map(x => Object.assign({}, x.e, { categoryLabel: CAT_LABELS[x.e.cat] || x.e.cat, score: x.score }));
  return { query: q, tokens, total, results };
}

function markTokens(text, tokens){
  const raw = String(text == null ? '' : text);
  const escHtml = s => s.replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  if(!tokens || !tokens.length) return escHtml(raw);
  const sorted = tokens.slice().sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  let re;
  try { re = new RegExp('(' + sorted.join('|') + ')', 'ig'); } catch(err) { return escHtml(raw); }
  let out = '', last = 0, m;
  while((m = re.exec(raw))){
    if(m[0] === ''){ re.lastIndex++; continue; }
    out += escHtml(raw.slice(last, m.index)) + '<mark>' + escHtml(m[0]) + '</mark>';
    last = m.index + m[0].length;
  }
  out += escHtml(raw.slice(last));
  return out;
}
