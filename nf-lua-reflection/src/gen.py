#!/usr/bin/env python3
# Generates data_gen.js (class aliases + ClientPrefs fields) from the cloned repo.
import json, re, os

REPO = '/home/user/Doubao/chats/38460689759729154/src-repo/repo'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data_gen.js')

# ---------- class aliases (Iris.proxyImports) ----------
txt = open(os.path.join(REPO, 'source/scripts/init/InitScriptData.hx'), encoding='utf-8').read()
aliases = []
for line in txt.splitlines():
    s = line.strip()
    if s.startswith('//'):
        continue
    m = re.search(r'proxyImports\.set\("([^"]+)",\s*([^)]+)\);', s)
    if m:
        aliases.append([m.group(1), m.group(2).strip()])

# ---------- ClientPrefs SaveVariables ----------
lines = open(os.path.join(REPO, 'source/general/backend/ClientPrefs.hx'), encoding='utf-8').read().splitlines()
start = next(i for i, l in enumerate(lines) if 'class SaveVariables' in l)
end = next(i for i, l in enumerate(lines) if 'class ClientPrefs' in l)
prefs = []
group = ''
pending_group = ''
in_block = None
for raw in lines[start + 1:end]:
    s = raw.strip()
    if s.startswith('//'):
        c = s.strip('/').strip()
        if c:
            pending_group = c
        continue
    if s.startswith('@:') or not s:
        continue
    m = re.match(r'(?:#if (\w+)\s+)?public var (\w+):([^=]+?)(?: = (.+))?;', s)
    if m:
        cond, name, typ, default = m.groups()
        if pending_group:
            group = pending_group
            pending_group = ''
        prefs.append({'name': name, 'type': typ.strip(), 'default': (default or '').strip(), 'cond': cond or '', 'g': group})
        continue
    # multi-line fields like arrowRGB:Array<Array<FlxColor>> = [ ... ];
    m2 = re.match(r'public var (\w+):(.+?) = (.*)$', s)
    if m2:
        name, typ, rest = m2.groups()
        if pending_group:
            group = pending_group
            pending_group = ''
        prefs.append({'name': name, 'type': typ.strip(), 'default': '[…]' if rest.strip().startswith('[') else rest.strip(), 'cond': '', 'g': group})

# drop fields that were picked up twice (multi-line arrays end up once, but guard anyway)
seen = set(); uniq = []
for p in prefs:
    if p['name'] in seen: continue
    seen.add(p['name']); uniq.append(p)
prefs = uniq

DESC = {
 'prefsVersion':'设置存档版本号','performanceDefaultsVersion':'性能默认值版本',
 'framerate':'逻辑帧率上限(TPS)','stableUpdatePacing':'稳定更新步进','drawFramerate':'渲染帧率上限','lockRender':'锁定渲染帧率','renderThread':'启用渲染线程','vsync':'垂直同步',
 'resolution':'分辨率模式','colorblindMode':'色盲模式','lowQuality':'低画质模式','gameQuality':'画质档位(0/1)','minImageCompressionSize':'图片压缩最小尺寸','imageCompressionRatio':'图片压缩比例',
 'antialiasing':'全局抗锯齿','flashing':'闪烁/闪屏特效','shaders':'启用着色器','cacheOnGPU':'GP 缓存','autoPause':'失焦自动暂停','gcFreeZone':'GC 免扫区','generationalGC':'分代 GC',
 'androidPerformanceHints':'安卓性能提示','autoOrientation':'自动横竖屏','autoShaderConversion':'自动着色器转换','mouseTrailEffect':'鼠标拖尾特效',
 'downScroll':'下滚(Downscroll)','middleScroll':'中置手台(Middlescroll)','flipChart':'镜像谱面','ghostTapping':'幽灵点击','guitarHeroSustains':'长条需按住(GH 模式)','noReset':'禁用 R 键重开',
 'playOpponent':'接管对手轨','opponentCodeFix':'对手判定修正','botOpponentFix':'对手 Bot 修正','healthDrainOPPOMult':'对手掉血倍率','healthDrainOPPO':'对手掉血',
 'fixLNL':'长条长度修正','saveScoreBase':'分数存档键前缀','mainMusic':'主菜单音乐','optionMusic':'选项菜单音乐','pauseMusic':'暂停音乐','hitsoundType':'打击音类型','hitsoundVolume':'打击音音量',
 'oldHscriptVersion':'旧版 HScript 语法','pauseButton':'显示暂停按钮','compulsionPause':'强制暂停','compulsionPauseNumber':'强制暂停次数','gameOverVibration':'GameOver 震动',
 'ratingOffset':'判定偏移','noteOffset':'音符偏移(ms)','replayQuality':'回放画质','showReplayWatermark':'显示回放水印',
 'marvelousWindow':'Marvelous 判定窗口(ms)','sickWindow':'Sick 判定窗口(ms)','goodWindow':'Good 判定窗口(ms)','badWindow':'Bad 判定窗口(ms)','safeFrames':'安全帧数',
 'marvelousRating':'启用 Marvelous 评级','marvelousSprite':'Marvelous 评级图',
 'discordRPC':'Discord 状态展示','checkForUpdates':'检查更新','screensaver':'屏保','githubCheck':'GitHub 检查','filesCheck':'文件检查','quotaGCIncreace':'GC 配额增量',
 'hideHud':'隐藏 HUD','showComboNum':'显示连击数字','showRating':'显示评级','opponentStrums':'显示对手手台','judgementCounter':'判定计数器','keyboardViewer':'按键显示器',
 'timeBarType':'时间条类型','healthBarAlpha':'血条不透明度','oldHealthBarVersion':'旧版血条','comboStacking':'连击堆叠','comboColor':'连击染色','comboOffsetFix':'连击偏移修正',
 'keyboardAlpha':'按键显示透明度','keyboardTimeDisplay':'按键显示计时','keyboardTime':'按键高亮时长(ms)','keyboardBGColor':'按键显示背景色','keyboardTextColor':'按键显示文字色',
 'camZooms':'节拍镜头缩放','scoreZoom':'分数缩放动画',
 'noteSkin':'音符皮肤','noteRGB':'音符 RGB','noteColorSwap':'音符改色','splashSkin':'溅射皮肤','splashRGB':'溅射 RGB','showSplash':'显示音符溅射','splashAlpha':'溅射透明度',
 'dynamicColors':'动态配色','needMobileControl':'显示移动端虚拟按键(桌面也生效)','hitboxLocation':'虚拟按键位置','controlsAlpha':'虚拟按键透明度','playControlsAlpha':'游戏中按键透明度',
 'chartEditorPadSize':'谱面编辑器虚拟键尺寸','hideHitboxHints':'隐藏虚拟键提示','extraKey':'额外按键数量(1-4)','extraKeyReturn1':'额外键 1','extraKeyReturn2':'额外键 2','extraKeyReturn3':'额外键 3','extraKeyReturn4':'额外键 4',
 'uiScale':'界面缩放','customFade':'转场样式','customFadeSound':'转场音量','customFadeText':'转场文字','skipTitleVideo':'跳过标题视频','audioDisplayQuality':'音频显示质量','audioDisplayUpdate':'音频刷新间隔',
 'resultsScreen':'显示结算界面','loadingScreen':'显示加载界面','loadThreads':'加载线程数','useFlixelCoords':'使用 Flixel 坐标',
 'showFPS':'显示 FPS/TPS','rainbowFPS':'彩虹 FPS','fpsDisplayMode':'FPS 显示模式','fpsRefreshInterval':'FPS 刷新间隔(ms)','memoryType':'内存显示类型','fpsScale':'FPS 文字缩放','watermarkScale':'水印缩放','showWatermark':'显示水印',
 'comboOffset':'连击显示偏移数组','language':'语言','storageFolder':'存档目录名','developerMode':'开发者模式','devConScale':'开发者控制台缩放','deepDebug':'深度调试','moreLuaErrors':'更多 Lua 报错(去重)','hideLuaDebugText':'隐藏 Lua 调试文本',
 'showKeybinds':'显示按键提示','enableRecordRotation':'录制旋转','enableBpmZoom':'BPM 镜头缩放','theme':'主题样式','songInfo':'歌曲信息显示位置',
 'arrowRGB':'音符箭头 RGB(三色)','arrowRGBPixel':'像素箭头 RGB','arrowHSV':'箭头 HSV',
 'gameplaySettings':'玩法参数表(Map)：scrollspeed/songspeed/healthgain/healthloss/instakill/practice/botplay/opponentplay',
}
for p in prefs:
    p['d'] = DESC.get(p['name'], '')

# ---------- normalized groups by source order ----------
_RANGES = [
 (0,24,'常规 · 性能 · 画面'),(25,30,'玩法'),(31,35,'对手'),(36,43,'判定 · 音频 · HScript'),
 (44,58,'游戏流程后端'),(59,64,'应用后端'),(65,70,'HUD 显示'),(71,71,'时间条'),(72,73,'血条'),
 (74,76,'连击'),(77,81,'按键显示'),(82,83,'镜头'),(84,86,'音符皮肤'),(87,90,'音符溅射'),
 (91,102,'输入与移动端控制'),(103,113,'用户界面 / 转场 / 加载'),(114,121,'水印 · FPS · 内存'),
 (122,132,'其他界面与开发选项'),(133,134,'主题'),(135,137,'箭头颜色'),(138,138,'玩法参数表 (Map)'),
]
for a,b,gname in _RANGES:
    for i in range(a, min(b, len(prefs)-1)+1):
        prefs[i]['g'] = gname

out = 'const CLASS_ALIASES = ' + json.dumps(aliases, ensure_ascii=False) + ';\n\n'
out += 'const CLIENTPREFS = ' + json.dumps(prefs, ensure_ascii=False) + ';\n'
open(OUT, 'w', encoding='utf-8').write(out)
print('aliases:', len(aliases), 'prefs:', len(prefs))
print('prefs without desc:', [p['name'] for p in prefs if not p['d']])