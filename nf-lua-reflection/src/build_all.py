import os, json, subprocess, sys
BASE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.environ.get('DOC_OUT', os.path.dirname(BASE))
os.makedirs(PROJ, exist_ok=True)
parts = ['data_gen.js','data_hand.js','index_lib.js','app_part1.js','app_part2.js','app_part3.js','app_part4.js']
core_parts = ['data_gen.js','data_hand.js','index_lib.js']

core = '\n'.join(open(os.path.join(BASE,p),encoding='utf-8').read() for p in core_parts)
node_src = core + r'''
const fs = require('fs');
const idx = buildIndexData();
const outPath = process.argv[2];
const projPath = process.argv[3];
fs.writeFileSync(outPath, JSON.stringify(idx), 'utf8');
fs.writeFileSync(projPath, JSON.stringify(idx, null, 2), 'utf8');
console.log('entries=' + idx.entries.length);
const byCat = {};
idx.entries.forEach(e => byCat[e.cat] = (byCat[e.cat]||0)+1);
console.log(JSON.stringify(byCat));
console.log('pages=' + idx.pages.map(p => p.id + ':' + p.count).join(' '));
const ids = new Set(idx.entries.map(e => e.id));
if(ids.size !== idx.entries.length){
  const seen = {}, dups = [];
  idx.entries.forEach(e => { if(seen[e.id]) dups.push(e.id); seen[e.id] = 1; });
  console.error('DUP IDS: ' + dups.slice(0,10).join(', '));
  process.exit(2);
}
// sanity searches
[['playerStrums', 'all'], ['变量遮蔽', 'all'], ['downScroll', 'prefs'], ['animOffsets', 'all'], ['allowInstances', 'all'], ['SONG.bpm', 'all'], ['singAnimations', 'instance'], ['pico-playable', 'all'], ['classVar', 'all'], ['callMethod', 'all']].forEach(([q,cat]) => {
  const r = searchIndex(idx, q, {category: cat, limit: 5});
  console.log('Q', q, cat, '-> total', r.total, '| top:', r.results.slice(0,3).map(x => x.id + ' ' + x.title).join(' || '));
});
'''
open(os.path.join(BASE,'core_check.js'),'w',encoding='utf-8').write(node_src)
embed = os.path.join(BASE,'index_embed.json')
outjson = os.path.join(PROJ, 'NovaFlare-Lua反射函数-AI索引.json')
r = subprocess.run(['node', os.path.join(BASE,'core_check.js'), embed, outjson], capture_output=True, text=True)
print(r.stdout)
if r.returncode != 0:
    print(r.stderr); sys.exit(1)

idx_text = open(embed,encoding='utf-8').read()
idx_text = idx_text.replace('<', '\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
skill_candidates = ['SKILL.md', 'NovaFlare-Lua反射函数检索-skill.md']
skill_path = next((os.path.join(PROJ, n) for n in skill_candidates if os.path.exists(os.path.join(PROJ, n))), None)
skill_md = open(skill_path, encoding='utf-8').read() if skill_path else '# 请把 SKILL.md 放在输出目录一起构建\n'
skill_js = '\nconst SKILL_MD = ' + json.dumps(skill_md, ensure_ascii=False).replace('<', '\\u003c') + ';\n'
js = '\n'.join(open(os.path.join(BASE,p),encoding='utf-8').read() for p in parts) + skill_js
css = open(os.path.join(BASE,'style.css'),encoding='utf-8').read()
tpl = open(os.path.join(BASE,'template.html'),encoding='utf-8').read()
html = tpl.replace('/*{{CSS}}*/', css).replace('/*{{INDEX_JSON}}*/', idx_text).replace('/*{{JS}}*/', js)
out = os.path.join(PROJ, 'NovaFlare-Lua反射函数文档.html')
open(out,'w',encoding='utf-8').write(html)
open(os.path.join(PROJ,'index.html'),'w',encoding='utf-8').write(html)
open(os.path.join(PROJ,'ai-index.json'),'w',encoding='utf-8').write(idx_text)

# ---- 分片索引：给有字数上限的对话式 AI（如 DeepSeek 4 万字）----
ENTRY_BUDGET = 14500
parts_dir = os.path.join(PROJ, 'ai-index-parts')
os.makedirs(parts_dir, exist_ok=True)
idx_obj = json.loads(open(embed, encoding='utf-8').read())
cat_order = [c['id'] for c in idx_obj['categories'] if c['id'] != 'all']
cat_labels = {c['id']: c['label'] for c in idx_obj['categories']}
cat_of = {}
for e in idx_obj['entries']:
    cat_of.setdefault(e['cat'], []).append(e)
def _short(s, n):
    s = str(s or '')
    return s if len(s) <= n else s[:n-1] + '…'
part_files = []
part_meta = []
seq = 0
for cat in cat_order:
    items = cat_of.get(cat, [])
    if not items:
        continue
    chunks, cur, cur_len = [], [], 0
    for e in items:
        el = len(json.dumps(e, ensure_ascii=False, separators=(',', ':')))
        if cur and cur_len + 1 + el > ENTRY_BUDGET:
            chunks.append(cur); cur, cur_len = [], 0
        cur.append(e); cur_len += (1 if cur_len else 0) + el
    if cur:
        chunks.append(cur)
    of = len(chunks)
    for i, chunk in enumerate(chunks, 1):
        seq += 1
        pid = 'part-%02d' % seq
        fname = '%s-%s-%d.json' % (pid, cat, i)
        topics = []
        for e in chunk:
            t = e.get('subtitle', '')
            seg = t.split(' › ')[-1].strip() if t else ''
            if cat == 'alias':
                seg = str(e.get('title', '')).split('.')[0]
            if seg and seg not in topics:
                topics.append(seg)
        if cat in ('recipe', 'guide') or not topics:
            topics = [str(e.get('title', '')) for e in chunk][:12]
        topics = topics[:10]
        titles = '、'.join(str(e.get('title', '')) for e in chunk)
        part_obj = {
            'part': {
                'id': pid, 'category': cat, 'categoryLabel': cat_labels.get(cat, cat),
                'part': i, 'of': of, 'count': len(chunk), 'entries': chunk[0]['id'] + ' ~ ' + chunk[-1]['id'],
                'topics': topics, 'titles': _short(titles, 220),
                'hint': '本文件是 NovaFlare Lua 反射索引 ' + pid + '（category=' + cat + '，第 ' + str(i) + '/' + str(of) + ' 片，entries 为完整索引的子集）。按 SKILL.md 方式 C2 在 entries 上本地过滤；若没有命中，请让用户再从 ai-index-parts/index.json 里取相关分片。'
            },
            'entries': chunk
        }
        text = json.dumps(part_obj, ensure_ascii=False, separators=(',', ':'))
        open(os.path.join(parts_dir, fname), 'w', encoding='utf-8').write(text)
        rec = {
            'id': pid, 'file': fname, 'category': cat, 'categoryLabel': cat_labels.get(cat, cat),
            'part': i, 'of': of, 'count': len(chunk), 'chars': len(text),
            'topics': ' / '.join(topics), 'titles': _short(titles, 220)
        }
        part_meta.append(rec)
        part_files.append(fname)
master = {
    'meta': {
        'title': 'NovaFlare Lua 反射索引 · 分片目录（先读我）',
        'totalEntries': len(idx_obj['entries']), 'totalParts': len(part_meta),
        'charsPerPartMax': ENTRY_BUDGET, 'fullIndex': 'ai-index.json / NovaFlare-Lua反射函数-AI索引.json',
        'note': '整份索引约 25 万字符，超过部分对话模型字数上限（如 DeepSeek 4 万字）。本目录只有几千字符：先读本文件挑分片，再只取需要的分片。'
    },
    'howToUse': [
        '1. 从用户问题提取关键词（字段名/类名/设置名/中文概念），在本文件 parts 的 category / categoryLabel / topics / titles 里做不区分大小写的子串匹配，选出 1~2 个最相关的分片。',
        '2. 自己能发 HTTP：GET {PAGE_URL}/ai-index-parts/<file> 读取分片 JSON（如 {PAGE_URL}/ai-index-parts/part-03-instance-2.json）。',
        '3. 自己不能联网、需要用户在对话里粘贴：明确告诉用户要哪个分片，例如「请把 ai-index-parts/part-03-instance-2.json 的内容发给我（下载地址 {PAGE_URL}/ai-index-parts/part-03-instance-2.json）」。一次只请求 1 个分片，最多 2 个，不要一次索取全部分片。',
        '4. 分片结构：{ "part": {id, category, categoryLabel, part, of, count, entries, topics, titles, hint}, "entries": [...] }；entries 与整份索引的条目字段完全相同，一个条目不会跨片。',
        '5. 拿到 entries 后按 SKILL.md 方式 C2 过滤作答；没命中再根据本文件换下一个相关分片。'
    ],
    'parts': part_meta
}
mtext = json.dumps(master, ensure_ascii=False, separators=(',', ':'))
open(os.path.join(parts_dir, 'index.json'), 'w', encoding='utf-8').write(mtext)
print('parts=%d master_chars=%d part_chars=%s' % (len(part_meta), len(mtext), ','.join(str(p['chars']) for p in part_meta)))
print('html bytes', os.path.getsize(out), 'json bytes', os.path.getsize(outjson))
