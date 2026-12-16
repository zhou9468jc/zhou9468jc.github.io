// ===================== 基础工具 =====================
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])); }
let _cbSeq = 0;

function hl(src){
  const re = /(--[^\n]*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|(\b(?:local|function|end|if|then|else|elseif|for|do|while|return|and|or|not|nil|true|false|in)\b)|(\b\d+(?:\.\d+)?\b)/g;
  let out = '', last = 0, m;
  while((m = re.exec(src))){
    out += esc(src.slice(last, m.index));
    if(m[1]) out += '<span class="c">' + esc(m[1]) + '</span>';
    else if(m[2]) out += '<span class="s">' + esc(m[2]) + '</span>';
    else if(m[3]) out += '<span class="k">' + esc(m[3]) + '</span>';
    else out += '<span class="n">' + esc(m[4]) + '</span>';
    last = re.lastIndex;
  }
  out += esc(src.slice(last));
  return out;
}
function codeBlock(lua){
  const id = 'cb' + (++_cbSeq);
  return '<pre><button class="copy-btn" type="button" data-copy="' + id + '">复制</button><code id="' + id + '">' + hl(lua.trim()) + '</code></pre>';
}
function badge(w){
  if(w === 'rw') return '<span class="badge b-rw">读写</span>';
  if(w === 'ro') return '<span class="badge b-ro">只读</span>';
  if(w === 'care') return '<span class="badge b-care">慎写</span>';
  return '<span class="badge b-key">' + esc(w || '—') + '</span>';
}
function fieldRows(items, eidPrefix){
  return items.map((it, i) => '<tr' + (eidPrefix ? ' data-eid="' + esc(eidPrefix + '/' + i) + '"' : '') + ' data-search="' + esc((it.n + ' ' + it.t + ' ' + (it.d || '')).toLowerCase()) + '">' +
    '<td class="name"><code>' + esc(it.n) + '</code></td>' +
    '<td class="type"><code>' + esc(it.t) + '</code></td>' +
    '<td>' + badge(it.w) + '</td>' +
    '<td>' + esc(it.d) + '</td></tr>').join('');
}
function fieldTable(items, opts){
  opts = opts || {};
  const cols = opts.cols || ['字段 / 路径', '类型', '可写性', '说明'];
  return '<div class="tbl-scroll' + (opts.scroll ? '' : ' narrow') + '"><table><thead><tr>' +
    cols.map(x => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' + fieldRows(items, opts.eidPrefix) + '</tbody></table></div>';
}
function groupBlocks(groups, fkey, opts){
  opts = opts || {};
  return groups.map((g, gi) => '<div class="fgroup" data-fg="' + fkey + '">' +
    (g.title || g.g ? '<h3>' + esc(g.title || g.g) + '</h3>' : '') +
    (g.note ? '<p class="muted small">' + esc(g.note) + '</p>' : '') +
    fieldTable(g.items, Object.assign({}, opts, { eidPrefix: opts.eidPrefix ? opts.eidPrefix + '/' + gi : null })) + '</div>').join('');
}
function filterBar(key, placeholder){
  return '<div class="filter-bar"><input type="search" data-filter="' + key + '" placeholder="' + esc(placeholder || '输入字段名 / 类型 / 说明筛选…') + '"><span class="count" data-count="' + key + '"></span></div>';
}
function initFilters(root){
  $$('input[data-filter]', root).forEach(inp => {
    if(inp._bound) return; inp._bound = true;
    const key = inp.dataset.filter;
    const apply = () => {
      const q = inp.value.trim().toLowerCase();
      const rows = $$('.fgroup[data-fg="' + key + '"] tr[data-search], table[data-ft="' + key + '"] tr[data-search]', root);
      let shown = 0;
      rows.forEach(tr => {
        const ok = !q || tr.dataset.search.indexOf(q) > -1;
        tr.style.display = ok ? '' : 'none';
        if(ok) shown++;
      });
      $$('.fgroup[data-fg="' + key + '"]', root).forEach(g => {
        const any = $$('tr[data-search]', g).some(tr => tr.style.display !== 'none');
        g.style.display = any ? '' : 'none';
      });
      $$('[data-count="' + key + '"]', root).forEach(el => { el.textContent = '显示 ' + shown + ' / ' + rows.length + ' 项'; });
    };
    inp.addEventListener('input', apply);
    apply();
  });
}
function bindCopy(root){
  $$('.copy-btn', root).forEach(btn => {
    if(btn._bound) return; btn._bound = true;
    btn.addEventListener('click', () => {
      const el = document.getElementById(btn.dataset.copy);
      if(!el) return;
      const text = el.textContent;
      const done = () => { const old = btn.textContent; btn.textContent = '已复制'; setTimeout(() => btn.textContent = old, 1200); };
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
      else { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); done(); }catch(e){} ta.remove(); }
    });
  });
}
function fnCard(o){
  return '<div class="fn"><h3>' + o.name + (o.tag ? ' ' + o.tag : '') + '</h3>' +
    '<span class="sig">' + esc(o.sig) + '</span>' +
    '<dl>' + o.rows.map(r => '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>').join('') + '</dl>' +
    (o.body || '') + '</div>';
}

// ===================== 页面：总览 =====================
const FN_SUMMARY = [
  ['getProperty(variable, ?allowMaps=false)', 'PlayState 实例对象图', 'a.b.c / a[0] / map.key（需 allowMaps）', '值，取不到为 nil', '单段名先查 setVar 变量表与 Lua 精灵/文本；首段可写 this / instance / game'],
  ['setProperty(variable, value, ?allowMaps=false)', '同上（写入）', '同上', '恒为 true', '本仓库没有第 4 个 allowInstances 参数；中间段为 nil 时静默失败'],
  ['getPropertyFromGroup(variable, index, property, ?allowMaps=false)', 'FlxTypedGroup / Array 的第 index 个成员', '组名或实例字段路径；property 可传整数下标', '成员属性值，失败为 nil', '组名必须是实例字段；组越界不报错'],
  ['setPropertyFromGroup(variable, index, property, value, ?allowMaps=false)', '同上（写入）', '同上', '写回的 value', '数组越界会打日志，FlxTypedGroup 越界静默'],
  ['getPropertyFromClass(classVar, variable, ?allowMaps=false)', '已编译类的静态成员（Class 对象）', 'SONG.player1 / data.downScroll', '值，类或字段不存在为 nil', 'classVar 先过 190 条 Iris 别名；ClientPrefs 自动补 data.'],
  ['setPropertyFromClass(classVar, variable, value, ?allowMaps=false)', '同上（写入）', '同上', '写回的 value；类找不到时返回 nil', 'varRepoint：ClientPrefs 的 noteSplashes → data.showSplash'],
];

function pageOverview(){
  const rows = FN_SUMMARY.map(r => '<tr><td class="name"><code>' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + '</td><td><code>' + esc(r[2]) + '</code></td><td>' + esc(r[3]) + '</td><td>' + esc(r[4]) + '</td></tr>').join('');
  return '<div class="crumb">NovaFlare Engine · Lua 反射文档</div>' +
  '<h1>三对反射函数，到底能读写到哪些东西</h1>' +
  '<p class="lead">依据仓库 <code>FNF-NovaFlare-Engine</code>（<code>e36515b</code>，2026-12-13，Psych 0.7.3 系）源码整理：<code>source/scripts/lua/ReflectionFunctions.hx</code>、<code>LuaUtils.hx</code>、<code>InitScriptData.hx</code> 及相关对象类。把「函数怎么解析路径」和「能摸到的对象 / 字段 / 类」放在一起看。</p>' +
  '<div class="cards">' +
    '<div class="card"><div class="k">反射函数</div><div class="v">6 个</div><p>get / set × Property、FromGroup、FromClass</p></div>' +
    '<div class="card"><div class="k">PlayState 实例字段</div><div class="v">140</div><p>含私有与继承字段，全部可被 Reflect 读写</p></div>' +
    '<div class="card"><div class="k">类名兼容别名</div><div class="v">190 条</div><p>Iris.proxyImports：states.* / backend.* / objects.* …</p></div>' +
    '<div class="card"><div class="k">ClientPrefs 设置项</div><div class="v">139 个</div><p>getPropertyFromClass(\'backend.ClientPrefs\', …)</p></div>' +
  '</div>' +

  '<h2 data-eid="guide/fn-table">六个函数一览</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>函数（本仓库实际签名）</th><th>作用对象</th><th>典型路径</th><th>返回</th><th>关键点</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
  '<div class="callout warn" data-eid="guide/differences"><b class="t">与你贴的官方文档片段有出入，以本仓库源码为准</b>' +
    '<ul><li><code>setProperty</code> / <code>setPropertyFromGroup</code> / <code>setPropertyFromClass</code> 在本仓库<strong>只有 <code>allowMaps</code></strong>，没有 <code>allowInstances</code>；多传的参数会被 Lua 忽略，<code>instanceArg()</code> 只对 <code>callMethod / callMethodFromClass</code> 生效。</li>' +
    '<li><code>setProperty</code> 恒返回 <code>true</code>（不是写入的 value）；FromGroup 返回写回的 <code>value</code>；FromClass 返回 <code>value</code>，类找不到时返回 <code>nil</code>。</li>' +
    '<li>额外存在「类名重定向 + ClientPrefs 自动补 <code>data.</code>」逻辑；<code>getPropertyFromGroup</code> 的第三参数是 <code>Dynamic</code>，传整数会再按数组下标取一层。</li></ul></div>' +

  '<h2>三对函数能摸到的四层东西</h2>' +
  '<div class="nav-cards">' +
    '<a class="nav-card" href="#/resolve"><b><i>01</i>解析机制</b><span>目标实例、首段解析、点号 / 下标路径、allowMaps、variables 变量遮蔽。</span></a>' +
    '<a class="nav-card" href="#/instance"><b><i>02</i>实例反射</b><span>getProperty / setProperty：PlayState 全部字段、Lua 精灵与文本、setVar 变量、死亡时的 GameOverSubstate。</span></a>' +
    '<a class="nav-card" href="#/objects"><b><i>03</i>下钻对象</b><span>Character、FlxSprite、Note、StrumNote、FlxCamera、FlxSound、FlxText、Bar、SONG 谱面结构。</span></a>' +
    '<a class="nav-card" href="#/group"><b><i>04</i>组与数组成员</b><span>getPropertyFromGroup / setPropertyFromGroup：playerStrums、notes、unspawnNotes、eventNotes…</span></a>' +
    '<a class="nav-card" href="#/class"><b><i>05</i>类级反射</b><span>getPropertyFromClass / setPropertyFromClass：静态字段、FlxG、Conductor、ClientPrefs.data 全表、190 条类名别名。</span></a>' +
    '<a class="nav-card" href="#/recipes"><b><i>06</i>写法速查</b><span>34 条「我想… → 就这么写」配方，直接套用。</span></a>' +
    '<a class="nav-card" href="#/pitfalls"><b><i>07</i>限制与坑</b><span>变量遮蔽、静态字段取不到、只读属性、副作用 setter、配套的 callMethod 等。</span></a>' +
    '<a class="nav-card" href="#/search"><b><i>08</i>全局搜索</b><span>跨 8 个分页搜字段、类、设置、配方和机制说明，命中后直接跳到对应行并高亮。</span></a>' +
    '<a class="nav-card" href="#/ai"><b><i>09</i>AI 接口</b><span>给 AI 用的搜索 API（NovaFlareDoc.search）、URL 路由和内嵌 JSON 索引说明。</span></a>' +
  '</div>' +

  '<h2>一句话结论</h2>' +
  '<ul>' +
    '<li><strong>getProperty / setProperty</strong>：沿着「对局实例 → 字段 → 子对象」这条对象图一路读写；起点除 PlayState 自身字段外，还包括 <code>makeLuaSprite / makeLuaText</code> 的 tag 和 <code>setVar</code> 的变量名。</li>' +
    '<li><strong>getPropertyFromGroup / setPropertyFromGroup</strong>：把上面这条路径中的「组 / 数组字段」按 <code>index</code> 取到成员，再读写成员属性；本质是 <code>成员.属性</code> 的批量版。</li>' +
    '<li><strong>getPropertyFromClass / setPropertyFromClass</strong>：把起点换成「类对象」，读写静态字段；配合 <code>instance.xxx</code> 可反向访问实例字段，配合 <code>SONG.xxx</code> 可访问谱面数据。</li>' +
    '<li>凡是 Haxe 里叫得出名的<strong>实例字段 / 静态字段</strong>（含 private），只要路径能走到，反射就能读；写则受 setter、只读属性和类型约束影响。函数不是数据，调用请用 <code>callMethod</code>。</li>' +
  '</ul>';
}

// ===================== 页面：解析机制 =====================
function pageResolve(){
  return '<div class="crumb">总览 / 解析机制</div>' +
  '<h1>解析机制：一次反射调用走了哪条路</h1>' +
  '<p class="lead">三对函数的差别只在「怎么找到对象」；一旦拿到对象，取值 / 赋值都落到 <code>LuaUtils.getVarInArray</code> / <code>setVarInArray</code> 这一对函数上。看懂它们，就知道哪些路径能通、哪些会被截胡。</p>' +

  '<h2 data-eid="guide/target">1. 目标实例：getTargetInstance()</h2>' +
  codeBlock("public static inline function getTargetInstance()\n{\n    var playState = PlayState.instance;\n    return playState != null && playState.isDead && GameOverSubstate.instance != null\n        ? GameOverSubstate.instance : playState;\n}") +
  '<ul>' +
    '<li>正常对局：<code>getTargetInstance()</code> 是 <code>PlayState.instance</code>。</li>' +
    '<li>角色死亡后（<code>PlayState.instance.isDead</code> 为 true 且 <code>GameOverSubstate.instance</code> 存在）：目标切换为 <code>GameOverSubstate.instance</code>。此时 <code>getProperty(\'boyfriend\')</code> 拿到的是死亡角色（默认 <code>bf-dead</code>），不是对局里的玩家角色。</li>' +
    '<li>但关键字 <code>this</code> / <code>instance</code> / <code>game</code> 在 <code>getObjectDirectly</code> 中<strong>始终</strong>返回 <code>PlayState.instance</code>，不受死亡切换影响。</li>' +
  '</ul>' +
  codeBlock("-- 死亡后：\ngetProperty('boyfriend')            -- GameOverSubstate 的 boyfriend（bf-dead）\ngetProperty('this.boyfriend.x')     -- 始终是 PlayState 里的玩家角色\n-- 复现 bf-dead：\ngetProperty('isEnding')             -- GameOverSubstate.isEnding") +

  '<h2 data-eid="guide/first-seg">2. 路径首段：getObjectDirectly(name, true)</h2>' +
  codeBlock("public static function getObjectDirectly(objectName:String, ?checkForTextsToo:Bool = true):Dynamic\n{\n    switch (objectName)\n    {\n        case 'this' | 'instance' | 'game':\n            return PlayState.instance;\n        default:\n            var obj:Dynamic = PlayState.instance.getLuaObject(objectName, checkForTextsToo);\n            if (obj == null)\n                obj = getVarInArray(getTargetInstance(), objectName, allowMaps);\n            return obj;\n    }\n}") +
  '<ol class="steps">' +
    '<li><strong>关键字</strong>：<code>this</code>、<code>instance</code>、<code>game</code> → <code>PlayState.instance</code>。</li>' +
    '<li><strong>Lua 对象表</strong>：<code>PlayState.instance.getLuaObject(name, true)</code> 依次查三张表：<code>modchartSprites</code>（makeLuaSprite / makeAnimatedLuaSprite）→ <code>modchartTexts</code>（makeLuaText）→ <code>variables</code>（setVar / createInstance / makeFlxAnimateSprite）。</li>' +
    '<li><strong>实例字段</strong>：<code>getVarInArray(getTargetInstance(), name)</code>，先查 <code>PlayState.instance.variables</code> 同名键，再 <code>Reflect.getProperty</code> 读实例字段。</li>' +
  '</ol>' +
  '<div class="callout info"><b class="t">注意：只有「首段」查 Lua 精灵 / 文本表</b><p><code>getProperty(\'mysprite.x\')</code> 能直接写 tag 名；<code>getProperty(\'boyfriend.mysprite.x\')</code> 不会去 modchartSprites 里找 <code>mysprite</code>，中间段只走 <code>getVarInArray</code>（仅会查 variables）。</p></div>' +

  '<h2 data-eid="guide/precedence">3. 单段读写：getVarInArray / setVarInArray 的四级优先级</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>顺序</th><th>条件</th><th>读（getVarInArray）</th><th>写（setVarInArray）</th></tr></thead><tbody>' +
    '<tr><td>① 下标分支</td><td>字段名里含 <code>[</code></td><td colspan="2">把字段名按 <code>[</code> 切开：先在「variables 同名键 → Reflect 当前实例字段」中找根对象，再逐级 <code>obj[\'下标\']</code> 取值 / 在最后一级赋值。此分支<strong>无视 allowMaps</strong>，也不管 Map。</td></tr>' +
    '<tr><td>② Map 分支</td><td><code>allowMaps=true</code> 且当前对象是 Map</td><td><code>obj.get(name)</code></td><td><code>obj.set(name, value)</code></td></tr>' +
    '<tr><td>③ 变量表分支</td><td><code>PlayState.instance.variables</code> 存在同名键</td><td>返回该变量（值为 null 时继续往下）</td><td>写入该变量并返回</td></tr>' +
    '<tr><td>④ 反射分支</td><td>兜底</td><td><code>Reflect.getProperty(obj, name)</code></td><td><code>Reflect.setProperty(obj, name, value)</code></td></tr>' +
  '</tbody></table></div>' +
  '<div class="callout danger"><b class="t">最容易踩的坑：variables 会全局遮蔽同名字段</b>' +
    '<p>第 ③ 步只检查 <code>PlayState.instance.variables</code>，<strong>与当前对象是谁无关</strong>——每一段路径都会经过它，<code>getPropertyFromClass</code> 也是。一旦 <code>setVar(\'x\', 999)</code>：</p>' +
    '<ul><li><code>getProperty(\'boyfriend.x\')</code> 返回 999，而不是角色坐标；<code>setProperty(\'boyfriend.x\', 10)</code> 写到变量表里，角色不动。</li><li><code>getPropertyFromClass(\'states.PlayState\', \'SONG.bpm\')</code> 若存在 <code>setVar(\'bpm\', …)</code> 也会被截胡。</li></ul>' +
    '<p>自定义变量请避开常用字段名：<code>x / y / alpha / speed / bpm / volume / time / length / name / data / instance / id</code> 等。</p></div>' +

  '<h2 data-eid="guide/path">4. 点号与下标：路径怎么写</h2>' +
  '<ul>' +
    '<li><code>getProperty</code> / <code>setProperty</code> 先按 <code>.</code> 拆分；只有 1 段时直接 <code>getVarInArray(目标实例, variable)</code>；多段时用 <code>getPropertyLoop</code> 解析前 n−1 段（首段 <code>getObjectDirectly</code>，其余逐段 <code>getVarInArray</code>），最后一段再 <code>getVarInArray</code>。</li>' +
    '<li><code>[]</code> 下标写在某一段的末尾、且必须是独立的段：<code>singAnimations[0]</code>、<code>playerStrums.members[0].x</code>、<code>a[0][1]</code> 都行；<code>boyfriend.scale.x</code> 走的是普通字段。</li>' +
    '<li>Map 取值必须显式传 <code>allowMaps=true</code>，且 <code>getProperty</code> / <code>getPropertyFromClass</code> 会把该开关传到<strong>每一段</strong>。</li>' +
  '</ul>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>写法</th><th>实际链路</th></tr></thead><tbody>' +
    '<tr><td class="name"><code>getProperty(\'boyfriend.scale.x\')</code></td><td>PlayState.boyfriend → Character.scale（FlxPoint）→ x</td></tr>' +
    '<tr><td class="name"><code>getProperty(\'singAnimations[0]\')</code></td><td>PlayState.singAnimations（Array）→ [0]，返回 "singLEFT"</td></tr>' +
    '<tr><td class="name"><code>getProperty(\'playerStrums.members[1].animation.curAnim.name\')</code></td><td>playerStrums → members[1] → animation → curAnim → name</td></tr>' +
    '<tr><td class="name"><code>getProperty(\'boyfriend.animOffsets.idle\', true)</code></td><td>Character.animOffsets（Map）→ Map.get(\'idle\')</td></tr>' +
    '<tr><td class="name"><code>getProperty(\'unspawnNotes[0].tail[0].strumTime\')</code></td><td>unspawnNotes[0] → tail[0] → strumTime；下标可出现在中间段</td></tr>' +
    '<tr><td class="name"><code>getProperty(\'modchartSprites.mysprite.x\', true)</code></td><td>PlayState.modchartSprites（Map）→ get(\'mysprite\') → x；直接 <code>getProperty(\'mysprite.x\')</code> 更短</td></tr>' +
    '<tr><td class="name"><code>getPropertyFromClass(\'states.PlayState\', \'SONG.notes[0].sectionNotes[0][1]\')</code></td><td>Class → 静态 SONG → notes[0] → sectionNotes[0] → [1]</td></tr>' +
  '</tbody></table></div>' +

  '<h2 data-eid="guide/repoint">5. getPropertyFromClass 多出来的两层改写</h2>' +
  '<ol class="steps">' +
    '<li><strong>classRepoint(classVar)</strong>：如果 <code>Iris.proxyImports</code> 里有这个别名，就换成它指向的真实类（<code>Type.getClassName</code>）。例如 <code>states.PlayState → games.PlayState</code>、<code>backend.ClientPrefs → general.backend.ClientPrefs</code>、<code>objects.Character → games.objects.Character</code>。不在表里的名字原样交给 <code>Type.resolveClass</code>，所以真实包名（<code>games.PlayState</code>、<code>flixel.FlxG</code>）也能直接用。</li>' +
    '<li><strong>Type.resolveClass</strong>：找不到类就在调试日志打红字 <code>getPropertyFromClass: Class xxx not found</code> 并返回 <code>nil</code>。工程用 <code>-dce no</code> 编译，已编译进包的类基本都能解析。</li>' +
    '<li><strong>varRepoint(classVar, variable)</strong>：重定向后类名恰为 <code>general.backend.ClientPrefs</code> 时——变量名不含 <code>data.</code> → 自动补 <code>data.</code> 前缀；旧名 <code>noteSplashes</code> 特判映射为 <code>data.showSplash</code>。</li>' +
    '<li><strong>specialKeyCheck</strong>（仅移动端）：虚拟按键可见、类为 <code>flixel.FlxG</code> 且变量名含 <code>key</code> 时，额外检查 <code>extraKeyReturn1..4</code> 对应的虚拟按键状态，命中则直接返回 true。</li>' +
  '</ol>' +

  '<h2 data-eid="guide/group-parse">6. getPropertyFromGroup / setPropertyFromGroup 的解析</h2>' +
  codeBlock("-- 伪代码（合并了源码里的 get/set 两个分支）\nlocal obj = objArg:split('.')\nif #obj > 1 then\n    realObject = getPropertyLoop(obj, true, false, allowMaps)  -- 全段 getVarInArray；首段仍走 getObjectDirectly\nelse\n    realObject = Reflect.getProperty(getTargetInstance(), objArg) -- 单段：直接反射实例字段\nend\nif realObject is FlxTypedGroup then\n    member = realObject.members[index]\n    return getGroupStuff(member, property, allowMaps)  -- 按 '.' 逐段 Reflect，末段支持 allowMaps\nelse\n    local item = realObject[index]\n    if item == nil then log 'Object #index from group: obj doesn’t exist!' ; return nil end\n    if type(property) == 'integer' then return item[property] end  -- 第三参数传整数：再下一层下标\n    return getGroupStuff(item, property, allowMaps)\nend") +
  '<ul>' +
    '<li><strong>单段组名</strong>（<code>playerStrums</code>、<code>unspawnNotes</code>）直接 <code>Reflect.getProperty(目标实例, 组名)</code>：<em>不查</em> variables，也<em>不查</em> Lua 精灵表，必须是实例字段。</li>' +
    '<li><strong>带点路径</strong>（<code>boyfriendGroup.members</code>…）走 <code>getPropertyLoop</code>，此时会经过 variables 检查；但静态字段依然取不到（见「限制与坑」）。</li>' +
    '<li><strong>FlxSpriteGroup 也是 FlxTypedGroup</strong>（继承链 FlxSpriteGroup → FlxTypedSpriteGroup → FlxTypedGroup），所以 <code>boyfriendGroup</code>、<code>comboGroup</code>、<code>uiGroup</code> 和 <code>notes</code> 等一样按 <code>members[index]</code> 取成员。</li>' +
    '<li><strong>property 的解析</strong> <code>getGroupStuff / setGroupStuff</code>：按 <code>.</code> 拆开，中间段直接用 <code>Reflect.getProperty</code>（不查 variables、不认 <code>[]</code>、中间段是 Map 也不行），最后一段若 <code>allowMaps=true</code> 且持有者是 Map 才走 <code>get/set</code>。所以 <code>extraData.testVar</code> 可以，<code>animation.curAnim.name</code> 可以。</li>' +
  '</ul>' +
  '<div class="callout info"><b class="t">allowMaps 的作用域差别</b><p><code>getProperty / setProperty / getPropertyFromClass / setPropertyFromClass</code>：allowMaps 作用于路径上的每一段。<br><code>getPropertyFromGroup / setPropertyFromGroup</code>：只作用于「成员对象属性遍历」的最后一步（如 <code>extraData.testVar</code> 的 <code>testVar</code>）。</p></div>';
}