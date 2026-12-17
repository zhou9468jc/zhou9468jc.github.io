// ===================== 全局索引 / 搜索 / AI 接口 =====================
const DOC_INDEX = buildIndexData();
const PAGE_TITLE = {};
DOC_INDEX.pages.forEach(p => { PAGE_TITLE[p.id] = p.title; });
// pageTitle 在需要时按 PAGE_TITLE 动态拼接，不写回条目本体（保证下载 JSON 与独立文件一致）

function plainBlock(code){
  const id = 'cb' + (++_cbSeq);
  return '<pre><button class="copy-btn" type="button" data-copy="' + id + '">复制</button><code id="' + id + '">' + esc(code.trim()) + '</code></pre>';
}

function focusEid(eid){
  if(!eid) return false;
  let el = null;
  try { el = document.querySelector('[data-eid="' + CSS.escape(eid) + '"]'); } catch(err) { el = null; }
  if(!el){ try { el = document.querySelector('[data-eid="' + String(eid).replace(/["\\]/g, '') + '"]'); } catch(err) { el = null; } }
  if(!el) return false;
  try { el.scrollIntoView({ block:'center', behavior:'smooth' }); } catch(err) { el.scrollIntoView(); }
  el.classList.add('row-focus');
  setTimeout(() => el.classList.remove('row-focus'), 3200);
  return true;
}

const SUGGESTIONS = ['playerStrums', 'unspawnNotes', 'extraData', 'animOffsets', 'singAnimations', 'allowMaps', '变量遮蔽', 'SONG', 'downScroll', 'ClientPrefs', 'callMethod', 'GameOverSubstate'];

function searchResultHTML(res){
  if(!res.query){
    return '<div class="search-empty"><p>输入关键词开始搜索；多个关键词用空格分隔（取交集）。也可以直接点下面的词：</p>' +
      '<div class="chips">' + SUGGESTIONS.map(s => '<button type="button" class="chip" data-suggest="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' +
      '<p class="muted small">支持搜：PlayState 实例字段、下钻对象的字段、组 / 数组字段、类静态成员、ClientPrefs 设置项、190 条类名别名、34 条写法配方，以及解析机制 / 坑的说明段落。</p></div>';
  }
  if(!res.total){
    return '<div class="search-empty"><p>没有找到匹配「<b>' + esc(res.query) + '</b>」的条目。换个关键词，或减少关键词个数试试。</p></div>';
  }
  const items = res.results.map(r => '<a class="result" href="' + r.href + '">' +
    '<div class="result-head"><span class="badge b-cat cat-' + esc(r.cat) + '">' + esc(r.categoryLabel || r.cat) + '</span>' +
    '<span class="result-title">' + markTokens(r.title, res.tokens) + '</span>' +
    (r.type && r.type !== '指南' ? '<span class="result-type">' + esc(r.type) + '</span>' : '') +
    (r.writable === 'rw' || r.writable === 'ro' || r.writable === 'care' ? ' ' + badge(r.writable) : '') +
    '</div>' +
    '<div class="result-sub">' + markTokens(r.subtitle || '', res.tokens) + ' · <span class="result-page">' + esc(r.pageTitle || PAGE_TITLE[r.page] || r.page) + '</span></div>' +
    (r.desc ? '<div class="result-desc">' + markTokens(r.desc, res.tokens) + '</div>' : '') +
    '</a>').join('');
  const more = res.total > res.results.length
    ? '<div class="search-more">只显示前 ' + res.results.length + ' 条（共 ' + res.total + ' 条）。要更多结果可用 <code>NovaFlareDoc.search(query, {limit: 200})</code> 或缩小分类。</div>'
    : '';
  return '<div class="search-meta">共 <b>' + res.total + '</b> 条结果，显示 ' + res.results.length + ' 条 · 查询：<code>' + esc(res.query) + '</code>' + (res.tokens.length > 1 ? '（关键词：' + res.tokens.map(esc).join(' + ') + '）' : '') + '</div>' +
    '<div class="results">' + items + '</div>' + more;
}

function pageSearch(){
  return '<div class="crumb">总览 / 全局搜索</div>' +
  '<h1>全局搜索</h1>' +
  '<p class="lead">一个输入框搜完全部 <b>' + DOC_INDEX.pages.filter(p => p.id !== 'search' && p.id !== 'ai').length + '</b> 个分页、<b>' + DOC_INDEX.entries.length + '</b> 条条目：PlayState 实例字段、对象字段、组 / 数组、类静态成员、ClientPrefs 设置、类名别名、写法配方、解析机制与坑。点结果直接跳到对应行并高亮。</p>' +
  '<div class="search-box"><input id="searchInput" type="search" autocomplete="off" spellcheck="false" placeholder="搜索字段 / 类 / 设置 / 配方 / 机制：如 singAnimations、playerStrums、downScroll、变量遮蔽…" aria-label="全局搜索"><button type="button" id="searchGo">搜索</button></div>' +
  '<div class="chips" id="searchCats"></div>' +
  '<div id="searchResults" class="search-results"></div>';
}

function initSearchPage(root, params){
  const input = $('#searchInput', root), catsBox = $('#searchCats', root), box = $('#searchResults', root);
  if(!input || !box) return;
  let q = params && params.get('q') ? params.get('q') : '';
  let cat = params && params.get('cat') && CAT_ORDER.indexOf(params.get('cat')) > -1 ? params.get('cat') : 'all';
  input.value = q;
  const top = $('#topSearch'); if(top) top.value = q;
  const counts = {};
  DOC_INDEX.entries.forEach(e => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
  const renderCats = () => {
    catsBox.innerHTML = CAT_ORDER.map(c => '<button type="button" class="chip' + (c === cat ? ' active' : '') + '" data-cat="' + c + '">' +
      (c === 'all' ? '全部' : esc(CAT_LABELS[c])) + ' <span style="opacity:.6">' + (c === 'all' ? DOC_INDEX.entries.length : counts[c] || 0) + '</span></button>').join('');
  };
  const syncHash = () => {
    let h = '#/search';
    if(q || cat !== 'all'){
      const sp = new URLSearchParams();
      if(q) sp.set('q', q);
      if(cat !== 'all') sp.set('cat', cat);
      h += '?' + sp.toString();
    }
    try { history.replaceState(null, '', h); } catch(err) {}
  };
  const run = () => {
    const res = searchIndex(DOC_INDEX, q, { category: cat, limit: 80 });
    box.innerHTML = searchResultHTML(res);
  };
  let timer = null;
  const onInput = () => {
    q = input.value;
    const topEl = $('#topSearch'); if(topEl) topEl.value = q;
    syncHash();
    clearTimeout(timer);
    timer = setTimeout(run, 110);
  };
  input.addEventListener('input', onInput);
  input.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); clearTimeout(timer); q = input.value; syncHash(); run(); } });
  const go = $('#searchGo', root);
  if(go) go.addEventListener('click', () => { clearTimeout(timer); q = input.value; syncHash(); run(); input.focus(); });
  catsBox.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if(!b) return;
    cat = b.dataset.cat; renderCats(); syncHash(); run();
  });
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-suggest]'); if(!b) return;
    input.value = b.dataset.suggest; q = input.value; syncHash(); run();
  });
  renderCats();
  run();
  setTimeout(() => { try { input.focus({ preventScroll: true }); } catch(err) {} }, 30);
}

// ===================== AI 接口 =====================
const AI_PROMPT = [
  '你是 FNF-NovaFlare-Engine 的 Lua 反射函数助手，回答 getProperty / setProperty / getPropertyFromGroup / setPropertyFromGroup / getPropertyFromClass / setPropertyFromClass 能读写什么、怎么写。',
  '',
  '资料：文档索引 JSON（网页内嵌的 <script type="application/json" id="nf-doc-index">，或用户提供的 NovaFlare-Lua反射函数-AI索引.json）。',
  '结构：{ meta, usage, categories, pages, entries: [...] }，每条 entry 含 id / cat / page / title / subtitle / type / writable / desc / keywords / href。',
  '',
  '回答步骤：',
  '1. 从用户问题里提取关键词（字段名、类名、设置名、中文概念），在 entries 里对 title / subtitle / desc / keywords 做大小写不敏感的子串匹配；多个关键词取交集。',
  '2. 优先引用 cat 为 instance（PlayState 字段）、object（下钻对象字段）、group（组/数组）、static（类静态）、prefs（ClientPrefs 设置）、recipe（写法配方）的条目；机制问题参考 guide。',
  '3. 用返回值写可直接复制的 Lua 代码，并按 usage.rules 检查：静态字段（SONG 等）只能 getPropertyFromClass("states.PlayState", ...)；Map（extraData / animOffsets / gameplaySettings 等）需 allowMaps=true；不要用常用字段名做 setVar 变量名（variables 会全局遮蔽）。',
  '4. 索引里没有的字段或类，明确说「文档未收录 / 不确定」，不要编造；必要时提醒读者以仓库源码 e36515b 为准。'
].join('\n');

function pageAi(){
  const total = DOC_INDEX.entries.length;
  const mainPages = DOC_INDEX.pages.filter(p => p.id !== 'search' && p.id !== 'ai').length;
  const jsCode = [
    "// 1) 浏览器控制台 / 自动化浏览器注入 JS",
    "NovaFlareDoc.search('playerStrums', {limit: 5})",
    "NovaFlareDoc.search('变量遮蔽')                 // 中英文都可",
    "NovaFlareDoc.search('downScroll', {category: 'prefs'})",
    "NovaFlareDoc.searchVerbose('animOffsets')        // {query, tokens, total, results}",
    "NovaFlareDoc.getEntry('class/prefs/downScroll')  // 取单条完整记录",
    "NovaFlareDoc.listPages()                         // 分页 + 条目数",
    "NovaFlareDoc.schema()                            // 接口自描述",
    "NovaFlareDoc.dumpIndex()                         // 整份索引 JSON 字符串",
    "NovaFlareDoc.downloadIndex()                     // 下载索引 JSON 文件",
    "NovaFlareDoc.downloadSkill()                     // 下载 Skill Markdown",
    "NovaFlareDoc.open('guide/shadow')                // 跳转并高亮该条目",
    "",
    "// 2) 不执行 JS 也能读：内嵌 JSON / 静态文件",
    "JSON.parse(document.getElementById('nf-doc-index').textContent).entries.length",
    "// 3) 免 JS 静态直链（与 index.html 同目录）：HTTP GET ./ai-index.json"
  ].join('\n');
  const urlCode = [
    "#/search?q=playerStrums                 // 打开搜索页并搜索",
    "#/search?q=extra&cat=recipe             // 限定分类：instance|object|group|static|prefs|alias|recipe|guide",
    "#/instance?focus=instance/ps/0/3        // 跳到条目并高亮（entry.href 即此格式）",
    "#/class?focus=class/prefs/downScroll",
    "#/pitfalls?focus=guide/shadow",
    "#/ai                                    // 本页"
  ].join('\n');
  const fields = [
    ['id', '稳定条目 ID，用于 #/<page>?focus=<id> 定位，如 instance/ps/0/3、class/prefs/downScroll、class/alias/0、guide/shadow'],
    ['cat', '分类：instance 实例字段 | object 对象字段 | group 组/数组 | static 类静态 | prefs ClientPrefs 设置 | alias 类名别名 | recipe 写法配方 | guide 机制与坑'],
    ['page / pageTitle', '所属分页 id 与标题（overview / resolve / instance / objects / group / class / recipes / pitfalls）'],
    ['title', '条目名称：字段名 / 类·字段 / 别名 / 配方需求 / 指南标题'],
    ['subtitle', '所在位置：表单分组 / 对象 / 类'],
    ['type', '类型签名（Haxe 类型或 Lua 类型）'],
    ['writable', 'rw 读写 | ro 只读 | care 慎写；指南与配方为空'],
    ['desc', '说明文字（可能含代码片段与注意事项）'],
    ['keywords', '额外检索关键词'],
    ['href', '文档内跳转链接（hash 路由）']
  ].map(r => '<tr><td class="name"><code>' + r[0] + '</code></td><td>' + esc(r[1]) + '</td></tr>').join('');

  return '<div class="crumb">总览 / AI 接口</div>' +
  '<h1>给 AI 的接口：搜索本文件</h1>' +
  '<p class="lead">这份文档本身就能被 AI 检索：整份数据以扁平索引 <b>' + total + '</b> 条记录内嵌在页面里，并提供四种访问方式——页面内 JS API、URL 路由、内嵌 JSON，以及无需执行 JS 的静态 JSON 直链 <code>ai-index.json</code>。不需要额外服务器。</p>' +
  '<div class="cards">' +
    '<div class="card"><div class="k">索引条目</div><div class="v">' + total + '</div><p>全部 8 个分页的可检索记录</p></div>' +
    '<div class="card"><div class="k">覆盖分页</div><div class="v">' + mainPages + '</div><p>字段 / 对象 / 组 / 类 / 配方 / 坑</p></div>' +
    '<div class="card"><div class="k">分类</div><div class="v">' + (CAT_ORDER.length - 1) + '</div><p>' + CAT_ORDER.slice(1).map(c => CAT_LABELS[c]).join(' / ') + '</p></div>' +
    '<div class="card"><div class="k">API 版本</div><div class="v">' + DOC_INDEX.meta.apiVersion + '</div><p>window.NovaFlareDoc</p></div>' +
  '</div>' +

  '<h2>三种访问方式</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>方式</th><th>怎么做</th><th>适合谁</th></tr></thead><tbody>' +
    '<tr><td class="name"><b>页面内 JS API</b></td><td><code>window.NovaFlareDoc.search(query, opts)</code> 等，见下方 API 说明</td><td>浏览器控制台 / 能注入 JS 的自动化浏览器 / 本页「试一试」</td></tr>' +
    '<tr><td class="name"><b>URL 路由</b></td><td><code>#/search?q=关键词&amp;cat=分类</code>；<code>#/&lt;page&gt;?focus=&lt;entry id&gt;</code></td><td>只能控制地址栏或点击链接的 AI / 用户</td></tr>' +
    '<tr><td class="name"><b>免 JS 静态直链（推荐给 AI）</b></td><td>普通 HTTP GET：<code>{网页根目录}/ai-index.json</code>（与 <code>index.html</code> 同目录）；或 GET 页面 HTML 截取 <code>&lt;script type="application/json" id="nf-doc-index"&gt;</code>，都不需要执行 JS</td><td>只能发 HTTP 请求、不能跑 JS 的 AI / 抓取工具</td></tr>' +
    '<tr><td class="name"><b>内嵌 JSON / 随附 JSON 文件</b></td><td><code>&lt;script type="application/json" id="nf-doc-index"&gt;</code>；或随页面交付的 <code>NovaFlare-Lua反射函数-AI索引.json</code></td><td>能读取 HTML 源码或附件文本的 AI（无需执行 JS）</td></tr>' +
  '</tbody></table></div>' +

  '<h2>JavaScript API：<code>window.NovaFlareDoc</code></h2>' +
  plainBlock(jsCode) +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>方法</th><th>返回</th></tr></thead><tbody>' +
    '<tr><td class="name"><code>search(query, opts?)</code></td><td>结果数组。opts：<code>{category, page, limit=50, offset=0}</code>；每条含 id / cat / categoryLabel / page / pageTitle / title / subtitle / type / writable / desc / keywords / href / score</td></tr>' +
    '<tr><td class="name"><code>searchVerbose(query, opts?)</code></td><td><code>{query, tokens, total, results}</code>，total 为命中去重前总数，results 已按 limit 截断</td></tr>' +
    '<tr><td class="name"><code>getEntry(id)</code></td><td>单条完整记录，找不到返回 <code>null</code></td></tr>' +
    '<tr><td class="name"><code>listPages()</code> / <code>listCategories()</code></td><td>分页（含条目数） / 分类（含条目数）</td></tr>' +
    '<tr><td class="name"><code>schema()</code></td><td>接口自描述（方法、字段、路由、规则）</td></tr>' +
    '<tr><td class="name"><code>dumpIndex()</code></td><td>整份索引 JSON 字符串（与内嵌 JSON 相同）</td></tr>' +
    '<tr><td class="name"><code>open(id)</code></td><td>跳转到该条目并高亮；找不到返回 <code>false</code></td></tr>' +
  '</tbody></table></div>' +
  '<p class="muted small">匹配规则：查询按空格拆成最多 6 个关键词（小写，取交集），对 title / subtitle / type / desc / keywords 做子串匹配；title 精确匹配 120 分、前缀 60 分、包含 35 分，subtitle +12、keywords +10、type +6、desc +5，整串命中 title 再 +30 分。中文同样按子串匹配。</p>' +

  '<h2>条目字段（entry schema）</h2>' +
  '<div class="tbl-scroll narrow"><table><thead><tr><th>字段</th><th>说明</th></tr></thead><tbody>' + fields + '</tbody></table></div>' +

  '<h2>URL 路由</h2>' +
  plainBlock(urlCode) +

  '<h2>下载：Skill 与索引 JSON</h2>' +
  '<p class="muted small">离线使用或交给 AI 时，把这两个文件存到本地同一目录即可：Skill 说明怎么检索与作答，JSON 是全部 724 条索引（与页面内嵌 JSON 逐字节一致）。</p>' +
  '<div class="dl-row">' +
    '<button type="button" class="dl-btn" id="dlSkillBtn"><b>下载 Skill（Markdown）</b><span>SKILL.md · 给 AI 的检索说明，顶部预留 PAGE_URL 待填写</span></button>' +
    '<button type="button" class="dl-btn" id="dlJsonBtn"><b>下载索引 JSON</b><span>NovaFlare-Lua反射函数-AI索引.json · 724 条记录，与内嵌 JSON 一致</span></button>' +
    '<a class="dl-btn dl-link" href="./ai-index.json" download="NovaFlare-Lua反射函数-AI索引.json"><b>静态直链：ai-index.json（无需 JS）</b><span>与 index.html 同目录的静态 JSON；AI 直接 HTTP GET {网页根目录}/ai-index.json 即可，静态托管（GitHub Pages 等）有效</span></a>' +
    '<a class="dl-btn dl-link" href="./ai-index-parts/index.json" download="ai-index-parts-index.json"><b>分片索引目录：ai-index-parts/index.json（字数上限 AI 用）</b><span>给 DeepSeek 等有字数上限的对话模型：先看小目录（约 1.2 万字），再只让用户发/只取需要的 1~2 个分片（每片约 1.5 万字）</span></a>' +
  '</div>' +
  '<p class="muted small">程序化调用同样可以：<code>NovaFlareDoc.downloadSkill()</code> / <code>NovaFlareDoc.downloadIndex()</code>。</p>' +

  '<h2>免 JS 取数：只发 HTTP 请求也能检索</h2>' +
  '<p class="muted small">AI 不能执行 JS 时，不需要打开浏览器：直接 GET 静态文件，拿到 JSON 后本地匹配即可。</p>' +
  plainBlock([
    '# 1) 直接 GET 静态索引（与 index.html 同目录，无需 JS）',
    'GET {PAGE_URL}/ai-index.json',
    '',
    '# 2) 或 GET 页面 HTML，截取内嵌 JSON（同样无需执行 JS）',
    '<script type="application/json" id="nf-doc-index"> … 724 条 entries … <' + '/script>',
    '',
    '# 3) 拿到 JSON 后在本地检索：按空格拆关键词，对 title / subtitle / desc / keywords 做子串匹配，多个关键词取交集',
    '',
    '# 4) 对话 AI 有字数上限（如 DeepSeek 4 万字）：先读分片小目录，再只取需要的分片',
    'GET {PAGE_URL}/ai-index-parts/index.json        # 小目录：每个分片的 category / topics / titles / count / chars',
    'GET {PAGE_URL}/ai-index-parts/<file>           # 例 part-03-instance-2.json（约 1.5 万字/片，或让用户只粘贴该片内容）'
  ].join('\n')) +

  '<h2>试一试：在页面里直接搜并输出 JSON</h2>' +
  '<div class="ai-play">' +
    '<div class="search-box"><input id="aiQueryInput" type="search" autocomplete="off" placeholder="输入关键词，如 playerStrums、变量遮蔽、downScroll…" aria-label="AI 搜索测试"><select id="aiCatSelect" aria-label="分类">' + CAT_ORDER.map(c => '<option value="' + c + '">' + (c === 'all' ? '全部分类' : esc(CAT_LABELS[c])) + '</option>').join('') + '</select><button type="button" id="aiRunBtn">搜索并输出 JSON</button></div>' +
    '<pre class="ai-out"><button class="copy-btn" type="button" id="aiOutCopy" data-copy="aiOut">复制</button><code id="aiOut">// 输入关键词后点「搜索并输出 JSON」，结果格式等同 NovaFlareDoc.searchVerbose(query, {category})</code></pre>' +
  '</div>' +

  '<h2>复制给 AI 的提示词</h2>' +
  '<p class="muted small">把下面这段和 <code>NovaFlare-Lua反射函数-AI索引.json</code>（或本页源码里的内嵌 JSON）一起交给 AI，它就能按索引回答并查证。</p>' +
  plainBlock(AI_PROMPT) +

  '<div class="callout info"><b class="t">说明</b><p>索引由本页脚本根据页面里的同一份数据自动生成（' + DOC_INDEX.meta.repo.replace(/^https:\/\//, '') + ' @ <code>' + DOC_INDEX.meta.commit.slice(0, 7) + '</code>），页面上的表格、搜索页和 AI 看到的内容完全一致。更新文档后重新发布即可，JSON 自动同步。</p></div>';
}

function initAiPage(root){
  const input = $('#aiQueryInput', root), sel = $('#aiCatSelect', root), btn = $('#aiRunBtn', root), out = $('#aiOut', root);
  if(!input || !btn || !out) return;
  const run = () => {
    const q = input.value.trim();
    if(!q){ out.textContent = '// 请先输入关键词'; return; }
    const r = NovaFlareDoc.searchVerbose(q, { category: sel ? sel.value : 'all', limit: 20 });
    out.textContent = JSON.stringify(r, null, 2);
  };
  btn.addEventListener('click', run);
  input.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); run(); } });
  const cp = $('#aiOutCopy', root);
  if(cp){
    cp.addEventListener('click', () => {
      const txt = out.textContent || '';
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(() => { cp.textContent = '已复制'; setTimeout(() => cp.textContent = '复制', 1500); }).catch(() => {});
      }
    });
  }
  const ds = $('#dlSkillBtn', root), dj = $('#dlJsonBtn', root);
  if(ds) ds.addEventListener('click', () => NovaFlareDoc.downloadSkill());
  if(dj) dj.addEventListener('click', () => NovaFlareDoc.downloadIndex());
}

function triggerDownload(filename, content, mime){
  const blob = new Blob([content], { type: mime || 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(() => { try { document.body.removeChild(a); } catch(err) {} URL.revokeObjectURL(url); }, 1200);
}

// ===================== 对外 API =====================
const NovaFlareDoc = {
  apiVersion: DOC_INDEX.meta.apiVersion,
  index: DOC_INDEX,
  searchVerbose(query, opts){
    const r = searchIndex(DOC_INDEX, query, opts);
    return {
      query: r.query, tokens: r.tokens, total: r.total,
      results: r.results.map(x => Object.assign({}, x, { pageTitle: x.pageTitle || PAGE_TITLE[x.page] || x.page }))
    };
  },
  search(query, opts){ return this.searchVerbose(query, opts).results; },
  getEntry(id){ return DOC_INDEX.entries.find(e => e.id === id) || null; },
  listPages(){ return DOC_INDEX.pages.map(p => ({ id:p.id, num:p.num, title:p.title, sub:p.sub, href:p.href, count:p.count })); },
  listCategories(){ return DOC_INDEX.categories.slice(); },
  schema(){
    return {
      apiVersion: DOC_INDEX.meta.apiVersion,
      doc: DOC_INDEX.meta,
      methods: {
        search: 'search(query, {category?, page?, limit?, offset?}) -> Array<entry & {categoryLabel, score, pageTitle}>',
        searchVerbose: 'searchVerbose(query, opts) -> {query, tokens, total, results}',
        getEntry: 'getEntry(id) -> entry | null',
        listPages: 'listPages() -> [{id, num, title, sub, href, count}]',
        listCategories: 'listCategories() -> [{id, label, count}]',
        dumpIndex: 'dumpIndex() -> JSON string',
        downloadIndex: 'downloadIndex() -> 触发下载 NovaFlare-Lua反射函数-AI索引.json',
        downloadSkill: 'downloadSkill() -> 触发下载 SKILL.md',
        open: 'open(id) -> boolean（跳转并高亮）'
      },
      entryFields: DOC_INDEX.usage.entryFields,
      urlRoutes: {
        search: '#/search?q=<关键词>&cat=<分类>',
        focus: '#/<page>?focus=<entry id>（entry.href 即此格式）',
        ai: '#/ai'
      },
      embedding: '<script type="application/json" id="nf-doc-index">',
      rules: DOC_INDEX.usage.rules
    };
  },
  dumpIndex(){ const el = document.getElementById('nf-doc-index'); return el ? el.textContent : JSON.stringify(DOC_INDEX); },
  downloadIndex(){ triggerDownload('NovaFlare-Lua反射函数-AI索引.json', JSON.stringify(DOC_INDEX, null, 2), 'application/json'); return true; },
  downloadSkill(){ triggerDownload('SKILL.md', SKILL_MD, 'text/markdown;charset=utf-8'); return true; },
  open(id){
    const e = this.getEntry(id); if(!e) return false;
    location.hash = e.href.replace(/^#/, '');
    return true;
  }
};
window.NovaFlareDoc = NovaFlareDoc;

// ===================== 顶栏搜索 / 快捷键 =====================
document.addEventListener('DOMContentLoaded', () => {
  const ts = document.getElementById('topSearch');
  if(ts){
    ts.addEventListener('keydown', e => {
      if(e.key === 'Enter'){
        const q = ts.value.trim();
        location.hash = '#/search' + (q ? '?q=' + encodeURIComponent(q) : '');
        ts.blur();
      }
    });
  }
  document.addEventListener('keydown', e => {
    if((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')){
      e.preventDefault();
      const si = document.getElementById('searchInput') || document.getElementById('topSearch');
      if(si){ si.focus(); if(si.select) si.select(); }
    }
  });
});
