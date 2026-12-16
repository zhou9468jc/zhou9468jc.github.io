// ===================== 页面：实例反射（getProperty / setProperty） =====================
function pageInstance(){
  const startRows = [
    ["'this' / 'instance' / 'game'", 'PlayState.instance（任何时刻，包括死亡后）'],
    ["'boyfriend' / 'dad' / 'gf' / 'playerStrums' / 'camGame' …", 'PlayState 实例字段（死亡后改在 GameOverSubstate 上解析）'],
    ["'mysprite'（makeLuaSprite / makeAnimatedLuaSprite 的 tag）", 'modchartSprites.get(tag) → ModchartSprite（FlxSprite 子类）'],
    ["'mytext'（makeLuaText 的 tag）", 'modchartTexts.get(tag) → FlxText'],
    ["'myanim'（makeFlxAnimateSprite 的 tag）", 'variables.get(tag) → ModchartAnimateSprite（FlxAnimate 子类）'],
    ["'myvar'（setVar / createInstance 的变量名）", 'variables.get(name)；优先级高于 PlayState 同名字段'],
    ["'variables' / 'modchartSprites' / 'modchartTexts' …", 'PlayState 上的 Map 字段本身；继续按 key 取需 allowMaps=true'],
  ].map(r => '<tr><td class="name"><code>' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + '</td></tr>').join('');

  return '<div class="crumb">总览 / 实例反射</div>' +
  '<h1>getProperty / setProperty：对局实例内能读写什么</h1>' +
  '<p class="lead">这对函数以「当前对局实例」为起点：正常时是 <code>PlayState.instance</code>，死亡后目标换成 <code>GameOverSubstate.instance</code>。路径首段还额外识别 Lua 创建的对象与 <code>setVar</code> 变量。</p>' +

  fnCard({
    name:'getProperty', tag:'<span class="badge b-key">读取</span>',
    sig:'getProperty(variable:String, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['variable', '<code>String</code>。点号路径 <code>a.b.c</code>，可带下标 <code>a[0]</code>；不能为空字符串。'],
      ['allowMaps', '<code>Bool=false</code>。开启后路径中遇到 <code>Map</code> 时改用 <code>map.get(key)</code>（不开启时 Map 上的字段访问拿不到值）。'],
      ['返回', '字段值；取不到返回 <code>nil</code>。数组 / 结构体转成 Lua table，对象以 userdata 形式返回（不能直接改字段，要回写）。'],
      ['报错', '空路径：<code>reportRuntimeErrorOnce(\'getProperty:empty-path\', …)</code> 并返回 nil；取到 null 且路径以 <code>.animation.frameName</code> 结尾时，额外提示该精灵没有当前帧（图集缺失或未加载）。']
    ],
    body: codeBlock("getProperty('dad.scale.x')                           -- 如 1.0\ngetProperty('singAnimations[0]')                      -- \"singLEFT\"\ngetProperty('boyfriend.animOffsets.idle', true)       -- {0, 0}（Map → table）\ngetProperty('boyfriend.extraData.testVar', true)      -- 角色 extraData\ngetProperty('mysprite.x')                             -- makeLuaSprite 的 tag\ngetProperty('myvar')                                  -- setVar 的变量")
  }) +

  fnCard({
    name:'setProperty', tag:'<span class="badge b-key">写入</span>',
    sig:'setProperty(variable:String, value:Dynamic, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['variable', '同 getProperty。'],
      ['value', '要写入的值；类型需与字段兼容（数字 / 布尔 / 字符串 / 表）。'],
      ['allowMaps', '同 getProperty；Map 写入 <code>map.set(key, value)</code>。'],
      ['返回', '<strong>恒为 <code>true</code></strong>（不是 value；与官方文档描述不同）。'],
      ['失败行为', '没有空路径检查；路径中间出现 null 时 <code>setVarInArray</code> 静默返回 null；目标是非动态对象且字段不存在时，<code>Reflect.setProperty</code> 写入无效（也不会新增字段）。']
    ],
    body: codeBlock("setProperty('boyfriend.stunned', true)                     -- 玩家眩晕\nsetProperty('singAnimations[3]', 'singLEFT')               -- 第 4 个方向改用 singLEFT\nsetProperty('boyfriend.animOffsets.idle', {-200, 100}, true) -- 改 idle 偏移\nsetProperty('myvar', 123)                                  -- myvar 已由 setVar 创建时，更新该变量")
  }) +
  '<div class="callout info"><b class="t">补充</b><p><code>setProperty(\'myvar\', 123)</code> 只有在 <code>myvar</code> 已存在于 <code>variables</code>（或实例本身有该字段）时才有效；新建自定义变量请直接用 <code>setVar(\'myvar\', 123)</code>。</p></div>' +

  '<h2 data-eid="guide/start-names">路径首段可以写什么</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>首段写法</th><th>解析到</th></tr></thead><tbody>' + startRows + '</tbody></table></div>' +

  '<h2 data-eid="guide/playstate-table">PlayState 实例字段总表 <span class="badge b-key">' + PS_GROUPS.reduce((a, g) => a + g.items.length, 0) + ' 项</span></h2>' +
  '<p class="muted small">所有字段（含 <code>private</code> 与继承自 MusicBeatState / FlxGroup 的字段）都在反射可达范围内：Haxe 的 <code>private</code> 只是编译期约束，<code>Reflect</code> 运行时照样能读能写——官方示例 <code>getProperty(\'singAnimations[0]\')</code> 读的正是私有字段。表中「静态」分组无法用 <code>getProperty</code> 直接取，需改用 <code>getPropertyFromClass(\'states.PlayState\', …)</code>。</p>' +
  filterBar('ps', '筛选 PlayState 字段：如 health / cam / modchart…') +
  groupBlocks(PS_GROUPS, 'ps', {eidPrefix:'instance/ps'}) +
  '<div class="nav-cards" style="margin-top:22px">' +
    '<a class="nav-card" href="#/objects"><b><i>→</i>继续下钻</b><span>boyfriend / dad / gf → Character 字段；camGame → FlxCamera；inst → FlxSound；SONG → 谱面结构</span></a>' +
    '<a class="nav-card" href="#/group"><b><i>→</i>按成员访问</b><span>playerStrums、notes、unspawnNotes 等组 / 数组成员用 getPropertyFromGroup / setPropertyFromGroup</span></a>' +
  '</div>';
}

// ===================== 页面：下钻对象 =====================
function pageObjects(){
  return '<div class="crumb">总览 / 下钻对象</div>' +
  '<h1>下钻对象字段速查</h1>' +
  '<p class="lead">从 PlayState 的字段继续用点号往下走，能读写的子对象字段。除特别标注外，以下字段都同时适用于 <code>getProperty</code> / <code>setProperty</code> 与 FromGroup 的 property 参数。</p>' +

  '<h2>Character（boyfriend / dad / gf，以及 GameOverSubstate.boyfriend）</h2>' +
  '<p class="muted small"><code>games.objects.Character extends FlxSprite</code>，因此下面字段之外还有整张 FlxSprite 通用表。</p>' +
  filterBar('char', '筛选 Character 字段…') +
  '<div class="fgroup" data-fg="char">' + fieldTable(CHAR_FIELDS, {eidPrefix:'objects/char'}) + '</div>' +

  '<h2>FlxSprite / FlxObject 通用字段（所有精灵类子对象）</h2>' +
  '<p class="muted small">手柄、角色、音符、手台、HUD 文本、Lua 精灵都继承这套字段。</p>' +
  filterBar('spr', '筛选 FlxSprite 字段…') +
  '<div class="fgroup" data-fg="spr">' + fieldTable(SPRITE_FIELDS, {eidPrefix:'objects/spr'}) + '</div>' +

  '<h2>Note（notes / unspawnNotes 的成员）</h2>' +
  filterBar('note', '筛选 Note 字段…') +
  '<div class="fgroup" data-fg="note">' + fieldTable(NOTE_FIELDS, {eidPrefix:'objects/note'}) + '</div>' +

  '<h2>StrumNote（playerStrums / opponentStrums / strumLineNotes 的成员）</h2>' +
  filterBar('strum', '筛选 StrumNote 字段…') +
  '<div class="fgroup" data-fg="strum">' + fieldTable(STRUM_FIELDS, {eidPrefix:'objects/strum'}) + '</div>' +

  '<h2>镜头 · 音频 · 文本 · 血条 · 头像 · 计时 · 死亡界面</h2>' +
  filterBar('oth', '筛选：如 zoom / time / text / percent…') +
  groupBlocks(OTHER_OBJECTS, 'oth', {eidPrefix:'objects/oth'}) +
  '<div class="callout info"><b class="t">Bar 的继承关系</b><p><code>games.objects.Bar extends FlxSpriteGroup</code>，所以 <code>healthBar</code> / <code>timeBar</code> 除了上表的 <code>percent / valueFunction / bounds / leftBar / rightBar / bg</code>，还有 FlxSpriteGroup 的 <code>members</code>、<code>visible</code>、<code>alpha</code> 等字段，并且可以整体交给 <code>getPropertyFromGroup</code> 取成员。</p></div>' +

  '<h2 data-eid="guide/song">谱面数据 SONG（SwagSong / SwagSection / EventNote）</h2>' +
  '<p class="muted small"><code>PlayState.SONG</code> 是<strong>静态字段</strong>：<code>getProperty(\'SONG.bpm\')</code> 取不到，必须 <code>getPropertyFromClass(\'states.PlayState\', \'SONG.bpm\')</code>；带下标的路径也支持，如 <code>getPropertyFromClass(\'states.PlayState\', \'SONG.notes[0].sectionNotes[0][1]\')</code>。</p>' +
  filterBar('song', '筛选 SONG 字段…') +
  '<div class="fgroup" data-fg="song">' + fieldTable(SONG_DOC.song, {eidPrefix:'objects/song'}) + '</div>' +

  '<h2 data-eid="guide/lua-objects">Lua 创建的对象（makeLuaSprite / makeLuaText / makeFlxAnimateSprite）</h2>' +
  fieldTable(MODCHART_FIELDS, {eidPrefix:'objects/modchart'}) +
  '<div class="callout ok"><b class="t">直接用 tag 当路径起点</b><p><code>makeLuaSprite(\'box\', \'box\', 100, 100)</code> 之后写 <code>getProperty(\'box.x\')</code> / <code>setProperty(\'box.x\', 200)</code> 即可；无需写 <code>modchartSprites.box.x</code>（后者要 <code>allowMaps=true</code>）。<br><code>makeLuaText(\'txt\', \'hello\', 500, 0, 0)</code> 之后 <code>getProperty(\'txt.text\')</code>、<code>setProperty(\'txt.size\', 32)</code> 同理。</p></div>' +
  '<div class="callout warn"><b class="t">返回的 table 是快照，不是引用</b><p><code>getProperty(\'SONG.notes\', true)</code> 之类的数组 / 结构体返回值转成 Lua table 后，改 table 不会回写引擎；请用 <code>setProperty</code> / <code>setPropertyFromClass</code> 或 FromGroup 系列写回。</p></div>';
}

// ===================== 页面：组 / 数组成员 =====================
function pageGroup(){
  const groups = GROUP_LIST.map((r, i) => '<tr data-eid="group/list/' + i + '" data-search="' + esc((r[0] + ' ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + r[4]).toLowerCase()) + '"><td class="name"><code>' + esc(r[0]) + '</code></td><td class="type"><code>' + esc(r[1]) + '</code></td><td class="type"><code>' + esc(r[2]) + '</code></td><td>' + esc(r[3]) + '</td><td><code>' + esc(r[4]) + '</code></td></tr>').join('');

  return '<div class="crumb">总览 / 组与数组成员</div>' +
  '<h1>getPropertyFromGroup / setPropertyFromGroup：组与数组成员</h1>' +
  '<p class="lead">把「组 / 数组字段」按 <code>index</code> 定位到第几个成员，再读写它的属性。等价于 <code>成员.属性</code>，只是不用写 <code>组名.members[index]</code>。第三参数 <code>property</code> 在本仓库是 <code>Dynamic</code>：字符串按属性路径处理，整数则直接对成员再做一层下标。</p>' +

  fnCard({
    name:'getPropertyFromGroup', tag:'<span class="badge b-key">读取</span>',
    sig:'getPropertyFromGroup(variable:String, index:Int, property:Dynamic, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['variable', '<code>String</code>。组 / 数组字段名；可以是单段 <code>playerStrums</code>，也可以是实例字段路径 <code>boyfriendGroup.members</code>。'],
      ['index', '<code>Int</code>。成员下标（从 0 开始）。'],
      ['property', '<code>Dynamic</code>。成员的属性路径，如 <code>animation.curAnim.name</code>、<code>extraData.testVar</code>；<strong>传 Lua 整数</strong>时会取 <code>成员[property]</code>（再下一层下标）。'],
      ['allowMaps', '<code>Bool=false</code>。只作用于属性遍历的最后一段：成员属性是 Map 时用 <code>get(key)</code>。'],
      ['返回', '成员属性值；组不存在 / 数组成员为 null 时返回 <code>nil</code> 并在调试日志打红字（需开启 <code>luaDebugMode</code>）。']
    ],
    body: codeBlock("getPropertyFromGroup('playerStrums', 1, 'animation.curAnim.name')  -- 玩家「下」音符当前动画名\ngetPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true)     -- 等价 unspawnNotes[0].extraData.get('testVar')\ngetPropertyFromGroup('eventNotes', 0, 'value1')\ngetPropertyFromGroup('some2dArray', 0, 2)                             -- 整数：成员[2]")
  }) +

  fnCard({
    name:'setPropertyFromGroup', tag:'<span class="badge b-key">写入</span>',
    sig:'setPropertyFromGroup(variable:String, index:Int, property:Dynamic, value:Dynamic, ?allowMaps:Bool = false):Dynamic',
    rows:[
      ['variable / index', '同 getPropertyFromGroup。'],
      ['property / value', '要写的成员属性与值；property 为整数时写 <code>成员[property] = value</code>。'],
      ['allowMaps', '同 getPropertyFromGroup（仅最后一段 Map 写 <code>set</code>）。'],
      ['返回', '写回的 <code>value</code>；组不存在时也返回 value（只是没写进去）。'],
      ['越界', '<code>FlxTypedGroup</code> 直接 <code>members[index]</code>，越界不报错；普通数组有 null 检查并打日志。']
    ],
    body: codeBlock("setPropertyFromGroup('playerStrums', 2, 'visible', false)                     -- 隐藏玩家「上」音符\nsetPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true, true)       -- 等价 unspawnNotes[0].extraData.set('testVar', true)\nsetPropertyFromGroup('notes', i, 'hitHealth', 0.05)\nsetPropertyFromGroup('playerStrums', 0, 'x', 100)")
  }) +

  '<h2>可交给 FromGroup 的组 / 数组字段</h2>' +
  '<div class="filter-bar"><input type="search" id="grpSearch" placeholder="筛选组名 / 类型 / 示例…"><span class="count" id="grpCount"></span></div>' +
  '<div class="tbl-scroll narrow"><table id="grpTable"><thead><tr><th>variable（组 / 数组字段）</th><th>容器类型</th><th>成员类型</th><th>说明</th><th>示例</th></tr></thead><tbody>' + groups + '</tbody></table></div>' +

  '<h2>使用要点</h2>' +
  '<ul>' +
    '<li><strong>组名必须是实例字段且用 Reflect 直取</strong>：单段写法 <code>Reflect.getProperty(getTargetInstance(), obj)</code>，所以 <code>SONG.notes</code>、<code>storyPlaylist</code> 这类静态字段不行；<code>playerStrums</code> 被同名的 setVar 变量遮住也不受影响（因为这里不查 variables）。</li>' +
    '<li><strong>带点路径会走 getPropertyLoop</strong>：像 <code>getPropertyFromGroup(\'father.group\', …)</code> 的首段仍会先查 Lua 精灵 / 变量表，中间段也受 variables 遮蔽影响。</li>' +
    '<li><strong>数到第几个成员</strong>：长度用 <code>getProperty(\'notes.length\')</code>（FlxTypedGroup 的 <code>length</code> getter）或 <code>getProperty(\'unspawnNotes.length\')</code>（Array 的 length 字段）。</li>' +
    '<li><strong>属性里不能带 <code>[]</code></strong>：<code>getGroupStuff</code> 只按 <code>.</code> 拆并用 Reflect 走字段；需要下标时改用 <code>getProperty(\'unspawnNotes[0].tail[1].strumTime\')</code>，或第三参数传整数对成员再下一层。</li>' +
    '<li><strong>静态数组的替代写法</strong>：<code>SONG.notes</code> 不能直接喂给 FromGroup，用类级反射 + 下标路径：<code>getPropertyFromClass(\'states.PlayState\', \'SONG.notes[0].sectionNotes[0][1]\')</code>。</li>' +
    '<li><strong>写值返回</strong>：set 系列返回你传入的 value，不代表一定写成功；需要确认就再 get 一次。</li>' +
  '</ul>' +
  '<div class="callout info"><b class="t">FromGroup 与 getProperty 的对应关系</b><p><code>getPropertyFromGroup(\'playerStrums\', i, \'x\')</code> ≈ <code>getProperty(\'playerStrums.members[i].x\')</code>（仅限 FlxTypedGroup）。<br><code>getPropertyFromGroup(\'unspawnNotes\', i, \'strumTime\')</code> ≈ <code>getProperty(\'unspawnNotes[i].strumTime\')</code>。</p></div>';
}