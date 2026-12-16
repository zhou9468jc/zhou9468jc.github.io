// ===================== 页面：类级反射 =====================
function cpBlocks(){
  const map = new Map();
  CLIENTPREFS.forEach(p => { if(!map.has(p.g)) map.set(p.g, []); map.get(p.g).push(p); });
  let html = '';
  map.forEach((items, g) => {
    const rows = items.map(p => '<tr data-eid="class/prefs/' + esc(p.name) + '" data-search="' + esc((p.name + ' ' + p.type + ' ' + (p.d || '') + ' ' + p.default).toLowerCase()) + '">' +
      '<td class="name"><code>data.' + esc(p.name) + '</code></td>' +
      '<td class="type"><code>' + esc(p.type) + '</code></td>' +
      '<td class="type"><code>' + esc(p.default || '—') + '</code></td>' +
      '<td>' + esc(p.d || '') + '</td></tr>').join('');
    html += '<div class="fgroup" data-fg="cp"><h3>' + esc(g) + '</h3><div class="tbl-scroll narrow"><table><thead><tr><th>字段</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  });
  return html;
}

function staticsHTML(){
  return CLASS_STATICS.map((c, ci) => '<div class="fgroup" data-fg="st">' +
    '<h3><code>' + esc(c.cls) + '</code></h3>' +
    '<p class="muted small">兼容别名：' + esc(c.alias) + (c.note ? '　·　' + esc(c.note) : '') + '</p>' +
    fieldTable(c.items, {eidPrefix:'class/st/' + ci}) + '</div>').join('');
}

function pageClass(){
  return '<div class="crumb">总览 / 类级反射</div>' +
  '<h1>getPropertyFromClass / setPropertyFromClass：类级能读写什么</h1>' +
  '<p class="lead">起点是一个「类对象」（<code>Type.resolveClass(classVar)</code> 的结果）。能读写的是它的<strong>静态字段</strong>，或者从静态字段继续下钻到的对象字段（例如 <code>FlxG.sound.music.time</code>、<code>SONG.notes[0]</code>、<code>instance.boyfriend.x</code>）。实例字段本身不在类上，记得写 <code>instance.xxx</code>。</p>' +

  fnCard({
    name:'getPropertyFromClass', tag:'<span class="badge b-key">读取</span>',
    sig:'getPropertyFromClass(classVar:String, variable:String, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['classVar', '类名。先经 190 条 Iris 别名重定向（<code>states.PlayState</code> → <code>games.PlayState</code>、<code>backend.ClientPrefs</code> → <code>general.backend.ClientPrefs</code>…），不在表里的按真实包名解析（<code>flixel.FlxG</code>、<code>games.PlayState</code>）。'],
      ['variable', '静态字段名或点号 / 下标路径：<code>SONG.player1</code>、<code>instance.boyfriend.x</code>、<code>sound.music.time</code>、<code>SONG.notes[0].sectionNotes[0][1]</code>。'],
      ['allowMaps', '路径每一段遇到 Map 时用 <code>get(key)</code>；如 <code>data.gameplaySettings.scrollspeed</code>、<code>weeksLoaded.week1</code>。'],
      ['返回', '字段值；类找不到时在调试日志打红字并返回 <code>nil</code>；字段取不到为 <code>nil</code>。'],
      ['特殊改写', '<code>general.backend.ClientPrefs</code>（所有 ClientPrefs 别名最终都会指向它）：变量名不含 <code>data.</code> 时自动补前缀；<code>noteSplashes</code> → <code>data.showSplash</code>。']
    ],
    body: codeBlock("getPropertyFromClass('states.PlayState', 'SONG.player1')          -- 玩家角色名\ngetPropertyFromClass('states.PlayState', 'SONG.song')             -- 歌名\ngetPropertyFromClass('backend.ClientPrefs', 'data.downScroll')    -- true / false\ngetPropertyFromClass('backend.ClientPrefs', 'downScroll')         -- 同上（自动补 data.）\ngetPropertyFromClass('flixel.FlxG', 'sound.music.time')           -- 当前音乐时间(ms)\ngetPropertyFromClass('backend.Conductor', 'bpm')                  -- 当前 BPM\ngetPropertyFromClass('states.PlayState', 'instance.boyfriend.x')  -- 借类拿实例字段")
  }) +

  fnCard({
    name:'setPropertyFromClass', tag:'<span class="badge b-key">写入</span>',
    sig:'setPropertyFromClass(classVar:String, variable:String, value:Dynamic, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['classVar / variable', '同 getPropertyFromClass（同样经过别名重定向、ClientPrefs 自动补 <code>data.</code>）。'],
      ['value', '要写入的值。'],
      ['allowMaps', '同 getPropertyFromClass。'],
      ['返回', '写回的 <code>value</code>；<strong>类找不到时返回 <code>nil</code></strong>（不是 value）。'],
      ['副作用', '带 setter 的属性（如 <code>Conductor.bpm</code>、<code>FlxG.fullscreen</code>）由 Reflect 赋值是否触发 setter 取决于 hxcpp 实现；涉及联动字段时建议把关联字段也一起写（如 bpm 连同 crochet / stepCrochet）。']
    ],
    body: codeBlock("setPropertyFromClass('states.PlayState', 'SONG.player1', 'pico-playable')\nsetPropertyFromClass('backend.ClientPrefs', 'downScroll', true)\nsetPropertyFromClass('backend.Conductor', 'bpm', 150)\nsetPropertyFromClass('flixel.FlxG', 'sound.volume', 0.5)")
  }) +

  '<h2>常用类目标与静态成员</h2>' +
  '<p class="muted small">类级反射能触达的远不止下表——任何编译进包的类的公有 / 私有静态字段都在射程内（工程 <code>-dce no</code>，<code>Type.resolveClass</code> 能解析到全部已编译类）。下表是游戏 / Mod 脚本最常打交道的入口。</p>' +
  filterBar('st', '筛选类 / 字段：如 FlxG / Conductor / ClientPrefs…') +
  staticsHTML() +

  '<h2 data-eid="guide/clientprefs">ClientPrefs.data 字段全表 <span class="badge b-key">' + CLIENTPREFS.length + ' 项</span></h2>' +
  '<p class="muted small">源码 <code>general/backend/ClientPrefs.hx</code> 的 <code>SaveVariables</code> 结构，<code>ClientPrefs.data</code> 为其单例。写法：<code>getPropertyFromClass(\'backend.ClientPrefs\', \'data.downScroll\')</code> 或省略 <code>data.</code> 的简写；写入用 <code>setPropertyFromClass</code>。<code>keyBinds / gamepadBinds / modsData</code> 三张静态表因为自动补前缀而取不到。</p>' +
  filterBar('cp', '筛选设置项：如 scroll / volume / skin / fps…') +
  cpBlocks() +

  '<h2 data-eid="guide/aliases">类名别名总表（Iris.proxyImports）<span class="badge b-key">' + CLASS_ALIASES.length + ' 条</span></h2>' +
  '<p class="muted small">来自 <code>source/scripts/init/InitScriptData.hx</code>。左边别名可直接写进 <code>getPropertyFromClass(classVar, …)</code> / <code>callMethodFromClass</code> / <code>createInstance</code>；右边是重定向后的真实类。不在表里的真实包名（<code>games.PlayState</code>、<code>general.backend.ClientPrefs</code>、<code>flixel.FlxG</code>、<code>openfl.Lib</code>…）同样可用。</p>' +
  '<div class="filter-bar"><input type="search" id="aliasSearch" placeholder="搜索别名或真实类名：如 PlayState / ClientPrefs / backend…"><span class="count" id="aliasCount"></span></div>' +
  '<div class="chips" id="aliasChips" style="margin-bottom:10px"></div>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>别名（classVar 可写）</th><th>重定向到的真实类</th></tr></thead><tbody id="aliasBody"></tbody></table></div>';
}

function initAliasPage(root){
  const body = $('#aliasBody', root); if(!body) return;
  const search = $('#aliasSearch', root), chips = $('#aliasChips', root), count = $('#aliasCount', root);
  const catOf = a => { const i = a.indexOf('.'); return i > -1 ? a.slice(0, i) : '（无前缀）'; };
  const cats = {}; CLASS_ALIASES.forEach(([a]) => { const c = catOf(a); cats[c] = (cats[c] || 0) + 1; });
  let cur = '全部';
  body.innerHTML = CLASS_ALIASES.map(([a, t], ai) => '<tr data-eid="class/alias/' + ai + '" data-cat="' + esc(catOf(a)) + '" data-search="' + esc((a + ' ' + t).toLowerCase()) + '"><td class="name"><code>' + esc(a) + '</code></td><td class="type"><code>' + esc(t) + '</code></td></tr>').join('');
  const chipList = ['全部'].concat(Object.keys(cats).sort((x, y) => cats[y] - cats[x]));
  chips.innerHTML = chipList.map(c => '<button type="button" class="chip' + (c === '全部' ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c) + ' <span style="opacity:.6">' + (c === '全部' ? CLASS_ALIASES.length : cats[c]) + '</span></button>').join('');
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    $$('tr', body).forEach(tr => {
      const ok = (cur === '全部' || tr.dataset.cat === cur) && (!q || tr.dataset.search.indexOf(q) > -1);
      tr.style.display = ok ? '' : 'none';
      if(ok) shown++;
    });
    count.textContent = '显示 ' + shown + ' / ' + CLASS_ALIASES.length + ' 条';
  };
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if(!b) return;
    cur = b.dataset.cat;
    $$('.chip', chips).forEach(x => x.classList.toggle('active', x === b));
    apply();
  });
  search.addEventListener('input', apply);
  apply();
}

// ===================== 页面：写法速查 =====================

function pageRecipes(){
  const rows = RECIPES.map((r, i) => '<tr data-eid="recipe/' + i + '" data-search="' + esc((r[0] + ' ' + r[1] + ' ' + r[2]).toLowerCase()) + '"><td class="name"><b>' + esc(r[0]) + '</b></td><td><code>' + esc(r[1]).replace(/\n/g, '<br>') + '</code></td><td>' + esc(r[2]) + '</td></tr>').join('');
  return '<div class="crumb">总览 / 写法速查</div>' +
  '<h1>写法速查：我想…… 就这么写</h1>' +
  '<p class="lead">按「需求 → 写法」整理的常用配方，全部对应本仓库的解析规则。Lua 字符串同时支持单引号 / 双引号，表用花括号。</p>' +
  '<div class="filter-bar"><input type="search" id="recipeSearch" placeholder="搜索需求 / 写法：如 血量 / playerStrums / SONG…"><span class="count" id="recipeCount"></span></div>' +
  '<div class="tbl-scroll narrow"><table id="recipeTable"><thead><tr><th style="width:22%">需求</th><th style="width:42%">写法</th><th>说明</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
  '<div class="callout warn"><b class="t">三条通用原则</b><ul>' +
    '<li>静态字段（<code>SONG.*</code>、<code>curStage</code>、<code>storyPlaylist</code>）只能 <code>getPropertyFromClass</code>；实例字段走 <code>getProperty</code>。</li>' +
    '<li>遇到 <code>Map</code>（<code>extraData</code>、<code>animOffsets</code>、<code>gameplaySettings</code>、<code>variables</code>…）记得传 <code>true</code> 开 <code>allowMaps</code>。</li>' +
    '<li>数组 / 组内成员用 <code>getPropertyFromGroup</code>，或直接在路径里写 <code>[i]</code> / <code>.members[i]</code>。</li>' +
  '</ul></div>';
}

function initRecipePage(root){
  const inp = $('#recipeSearch', root); if(!inp) return;
  const apply = () => {
    const q = inp.value.trim().toLowerCase();
    let shown = 0, total = 0;
    $$('#recipeTable tbody tr', root).forEach(tr => {
      total++;
      const ok = !q || tr.textContent.toLowerCase().indexOf(q) > -1;
      tr.style.display = ok ? '' : 'none';
      if(ok) shown++;
    });
    $('#recipeCount', root).textContent = '显示 ' + shown + ' / ' + total + ' 条';
  };
  inp.addEventListener('input', apply); apply();
}

// ===================== 页面：限制与坑 =====================
function pagePitfalls(){
  const helpers = [
    ['removeFromGroup(obj, index, dontDestroy=false)', '从组 / 数组移除成员；FlxTypedGroup 会 remove 并按需 destroy'],
    ['callMethod(funcToRun, ?args=null)', '在 PlayState.instance 上按点号路径找方法并调用'],
    ['callMethodFromClass(className, funcToRun, ?args=null)', '在类（静态方法）上按路径找方法并调用'],
    ['createInstance(variableToSave, className, ?args=null)', '创建实例并存入 PlayState.variables，之后 getProperty(\'变量名.xxx\') 可访问'],
    ['addInstance(objectName, inFront=false)', '把 variables 里的对象加入舞台（插在角色组前或最前）'],
    ['instanceArg(instanceName, ?className=null)', '生成 \'##PSYCHLUA_STRINGTOOBJ::name[::class]\' 占位串；仅 callMethod / callMethodFromClass 的 parseInstances 会解析（setProperty* 没有 allowInstances）'],
  ].map(r => '<tr><td class="name"><code>' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + '</td></tr>').join('');

  const failures = [
    ['getProperty 空路径', '调试日志红字（reportRuntimeErrorOnce，去重）', 'nil'],
    ['getProperty 字段 / 中间段不存在', '无', 'nil'],
    ['getProperty 以 .animation.frameName 结尾且为 null', '额外提示「精灵没有当前帧（图集缺失 / 未加载）」', 'nil'],
    ['setProperty 路径中间为 null', '无（静默）', 'true'],
    ['setProperty 写入不存在的字段 / 只读属性', '无', 'true（实际未生效）'],
    ['getPropertyFromClass 类找不到', '红字 luaTrace（需开启 luaDebugMode）', 'nil'],
    ['getPropertyFromGroup 组 / 数组不存在', '红字 luaTrace', 'nil'],
    ['getPropertyFromGroup 数组成员为 null / 成员属性中间为 null', '红字 luaTrace（数组成员 null 时）', 'nil'],
    ['setPropertyFromGroup 组不存在', '红字 luaTrace', '写回的 value'],
    ['setPropertyFromClass 类找不到', '红字 luaTrace', 'nil'],
  ].map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td><code>' + esc(r[2]) + '</code></td></tr>').join('');

  return '<div class="crumb">总览 / 限制与坑</div>' +
  '<h1>限制、坑与配套工具</h1>' +
  '<p class="lead">反射函数很强，但它的边界由「Haxe 反射 + 本仓库的路径解析代码」决定。下面是最容易翻车的点与对应的正确做法。</p>' +

  '<h2 data-eid="guide/shadow">1. 变量遮蔽（最优先记住）</h2>' +
  '<p><code>getVarInArray</code> / <code>setVarInArray</code> 的第三优先级会检查全局的 <code>PlayState.instance.variables</code>，而且对<strong>每一段</strong>路径都生效。自定义变量名撞上任何对象的常用字段名，就会把那个字段「挡住」：</p>' +
  codeBlock("setVar('x', 999)\ngetProperty('boyfriend.x')        -- 999，而不是角色坐标！\nsetProperty('boyfriend.x', 10)    -- 只改了变量 x，角色不动\ngetProperty('x')                  -- 999\ngetProperty('boyfriend.y')        -- 正常，因为 y 没被占用") +
  '<p>规避：变量加前缀（<code>mod_xxx</code>），或不用 setVar 存扁平名。若确实需要排查，<code>getVar(\'x\')</code> 可读变量表。</p>' +

  '<h2 data-eid="guide/static">2. 静态字段不属于实例</h2>' +
  '<ul>' +
    '<li><code>getProperty(\'SONG.bpm\')</code>、<code>getProperty(\'curStage\')</code>、<code>getProperty(\'storyPlaylist\')</code> → <code>nil</code>。它们定义在 <code>PlayState</code> 类上而非实例上，<code>Reflect.getProperty(实例, …)</code> 读不到。</li>' +
    '<li><code>getPropertyFromGroup(\'SONG.notes\', …)</code> 同理取不到（<code>getPropertyLoop</code> 对首段 <code>SONG</code> 同样只反射实例）。</li>' +
    '<li>正确写法：<code>getPropertyFromClass(\'states.PlayState\', \'SONG.bpm\')</code>、<code>setPropertyFromClass(\'states.PlayState\', \'SONG.player1\', \'pico-playable\')</code>。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/maps">3. Map 必须显式 allowMaps</h2>' +
  '<ul>' +
    '<li><code>getProperty</code> / <code>setProperty</code> / <code>getPropertyFromClass</code> / <code>setPropertyFromClass</code>：<code>allowMaps=true</code> 作用于路径<strong>每一段</strong>。</li>' +
    '<li><code>getPropertyFromGroup</code> / <code>setPropertyFromGroup</code>：<code>allowMaps=true</code> 只作用于成员属性遍历的<strong>最后一段</strong>；<code>extraData.a.b</code> 里若 <code>a</code> 是 Map 仍然取不到。</li>' +
    '<li>Map 判定：对象同时具备 <code>exists</code> 与 <code>keyValueIterator</code> 字段（<code>LuaUtils.isMap</code>）。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/no-call">4. 不能通过反射调用函数 / 新增字段</h2>' +
  '<ul>' +
    '<li><code>getProperty(\'boyfriend.playAnim\')</code> 只能拿到方法引用（Lua 侧不可调用）；调用请用 <code>callMethod</code> / <code>callMethodFromClass</code>。</li>' +
    '<li>对 typed 对象（角色、PlayState、类等）写一个不存在的字段：<code>Reflect.setProperty</code> 写不进去，也不会动态长出新字段——返回的 <code>true</code> 不代表成功。</li>' +
    '<li>要挂自定义数据：<code>setVar</code>（全局变量表），或角色的 <code>extraData</code> / 音符的 <code>extraData</code>（Map，<code>allowMaps=true</code>），或 <code>createInstance</code> 创建的 Lua 对象。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/setter">5. 只读属性与副作用 setter</h2>' +
  '<ul>' +
    '<li><strong>只读</strong>：<code>PlayState.isPixelStage</code>（get, never）、<code>MusicBeatState.controls</code>（get, never）、<code>Bar.barCenter</code>（default, null）、<code>Character.isAnimateAtlas</code>（default, null）——写入无效。</li>' +
    '<li><strong>慎写（会联动）</strong>：<code>health</code>（setter 刷新血条与头像）、<code>songSpeed</code>（缩放 notes / unspawnNotes 长条）、<code>playbackRate</code>（改 pitch 并缩放音符）、<code>Character.noteType</code>、<code>Conductor.bpm</code>（setter 重算 crochet / stepCrochet）。</li>' +
    '<li><strong>不要乱动</strong>：<code>isDead</code>（源码注释 Don\'t mess with this on Lua!!!）。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/values">6. 值转换与返回</h2>' +
  '<ul>' +
    '<li>Lua → Haxe：数字传整型字段时请传整数（如 <code>noteData</code>、下标），浮点字段可传小数；表 <code>{a, b}</code> 可传给 <code>animOffsets.idle</code> 这类数组字段。</li>' +
    '<li>Haxe → Lua：<code>Array</code> / 匿名结构体转为 Lua table（<strong>快照</strong>，改了不回写）；对象实例是 userdata，不能直接改字段。</li>' +
    '<li>反射拿不到 <code>null</code> 以外的「未找到」信号，nil 既可能是字段为 null，也可能是路径写错——配合 <code>luaDebugMode</code> 看日志。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/perf">7. 性能与边界</h2>' +
  '<ul>' +
    '<li>源码开头注释直言：这些函数依赖大量反射、<em>somewhat CPU intensive</em>。不要在 <code>onUpdate</code> 里对长数组逐项反复反射；能缓存的路径 / 值放 Lua 局部变量，或合并成少量调用。</li>' +
    '<li><code>FlxTypedGroup</code> 的 <code>members[index]</code> 没有越界保护（越界得到 null，随后静默返回 nil）；普通数组分支有 null 检查并打红字日志（<code>luaTrace</code> 需 <code>luaDebugMode</code> 才显示）。</li>' +
    '<li><code>getProperty</code> 仅对<strong>首段</strong>查 Lua 精灵 / 文本 / 变量表；中间段不会去 <code>modchartSprites</code> 里找，只会受 variables 遮蔽影响。</li>' +
    '<li><code>getPropertyFromGroup</code> 单段组名直接反射实例，不查 variables；带点路径则走 <code>getPropertyLoop</code>，会经过 variables。</li>' +
    '<li>下标语法 <code>[]</code> 只存在于 <code>getVarInArray</code> / <code>setVarInArray</code>；<code>getGroupStuff</code> 的 property 不支持 <code>[]</code>。</li>' +
    '<li>ClientPrefs 的 <code>keyBinds / gamepadBinds / modsData</code> 被 <code>data.</code> 自动补全挡住，类级反射取不到。</li>' +
  '</ul>' +

  '<h2 data-eid="guide/failures">8. 各函数的失败行为速查</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>场景</th><th>日志 / 提示</th><th>返回</th></tr></thead><tbody>' + failures + '</tbody></table></div>' +

  '<h2 data-eid="guide/helpers">9. 同一文件里的配套反射工具</h2>' +
  '<p class="muted small"><code>ReflectionFunctions.hx</code> 除三对函数外还注册了这些入口，用于补足「反射不能调方法 / 建对象」的短板：</p>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>函数</th><th>作用</th></tr></thead><tbody>' + helpers + '</tbody></table></div>' +
  '<div class="callout info"><b class="t">版本依据</b><p>本页结论基于 2026-12-13 的 <code>e36515b</code>。若后续提交修改了 <code>ReflectionFunctions.hx</code> / <code>LuaUtils.hx</code>（例如补回 <code>allowInstances</code>），以新源码为准。</p></div>';
}

// ===================== 路由与初始化 =====================
const PAGES = [
  { id:'overview', num:'00', title:'总览', sub:'六个函数与能力地图', render: pageOverview },
  { id:'resolve',  num:'01', title:'解析机制', sub:'路径、目标实例、优先级', render: pageResolve },
  { id:'instance', num:'02', title:'实例反射', sub:'getProperty / setProperty', render: pageInstance },
  { id:'objects',  num:'03', title:'下钻对象', sub:'Character / Note / SONG …', render: pageObjects },
  { id:'group',    num:'04', title:'组与数组成员', sub:'getPropertyFromGroup 系列', render: pageGroup },
  { id:'class',    num:'05', title:'类级反射', sub:'getPropertyFromClass 系列', render: pageClass, after: initAliasPage },
  { id:'recipes',  num:'06', title:'写法速查', sub:'34 条常用配方', render: pageRecipes, after: initRecipePage },
  { id:'pitfalls', num:'07', title:'限制与坑', sub:'变量遮蔽、静态字段、失败行为', render: pagePitfalls },
  { id:'search',   num:'08', title:'全局搜索', sub:'跨页搜字段 / 类 / 设置 / 配方', render: pageSearch },
  { id:'ai',       num:'09', title:'AI 接口', sub:'给 AI 调用的搜索 API 与索引', render: pageAi, after: initAiPage },
];

function initGroupPage(root){
  const inp = $('#grpSearch', root); if(!inp) return;
  const apply = () => {
    const q = inp.value.trim().toLowerCase();
    let shown = 0, total = 0;
    $$('#grpTable tbody tr', root).forEach(tr => {
      total++;
      const ok = !q || tr.textContent.toLowerCase().indexOf(q) > -1;
      tr.style.display = ok ? '' : 'none';
      if(ok) shown++;
    });
    $('#grpCount', root).textContent = '显示 ' + shown + ' / ' + total + ' 项';
  };
  inp.addEventListener('input', apply); apply();
}

function buildNav(){
  const side = $('#sideNav');
  side.innerHTML = PAGES.map(p => '<a href="#/' + p.id + '" data-page="' + p.id + '"><span class="num">' + p.num + '</span><span>' + esc(p.title) + '</span></a>').join('');
  const top = $('#topLinks');
  top.innerHTML = ['resolve','instance','group','class'].map(id => { const p = PAGES.find(x => x.id === id); return '<a href="#/' + id + '" data-page="' + id + '">' + esc(p.title) + '</a>'; }).join('');
}
function parseHash(){
  const raw = (location.hash || '#/overview').replace(/^#\/?/, '');
  const qi = raw.indexOf('?');
  return { path: (qi > -1 ? raw.slice(0, qi) : raw) || 'overview', params: new URLSearchParams(qi > -1 ? raw.slice(qi + 1) : '') };
}
function renderPage(){
  const { path, params } = parseHash();
  const page = PAGES.find(p => p.id === path) || PAGES[0];
  const app = $('#app');
  _cbSeq = 0;
  app.innerHTML = '<div class="page">' + page.render(params) + '<div class="footer"><span>NovaFlare Engine · Lua 反射函数文档</span><span>基于仓库 e36515b（2026-12-13）</span></div></div>';
  $$('[data-page]').forEach(a => a.classList.toggle('active', a.dataset.page === page.id));
  document.title = page.title + ' · NovaFlare Lua 反射文档';
  initFilters(app);
  bindCopy(app);
  if(page.id === 'group') initGroupPage(app);
  if(page.id === 'search') initSearchPage(app, params);
  if(page.after) page.after(app);
  document.body.classList.remove('nav-open');
  const focus = params.get('focus');
  if(focus){
    requestAnimationFrame(() => setTimeout(() => focusEid(focus), 30));
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}
window.addEventListener('hashchange', renderPage);
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  renderPage();
  const btn = $('#menuBtn');
  if(btn) btn.addEventListener('click', () => document.body.classList.toggle('nav-open'));
  const ov = $('#overlay');
  if(ov) ov.addEventListener('click', () => document.body.classList.remove('nav-open'));
});