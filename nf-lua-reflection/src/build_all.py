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
print('html bytes', os.path.getsize(out), 'json bytes', os.path.getsize(outjson))
