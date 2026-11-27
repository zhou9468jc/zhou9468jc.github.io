# Psych Engine 中文资料站

Friday Night Funkin' **Psych Engine** 官方 Wiki 与 Lua 脚本 API 的中文汉化版，全部资源本地化，可直接部署到 GitHub Pages，国内访问无需翻墙加载图片和附件。

## 在线地址

启用 GitHub Pages 后：

```
https://zhou9468jc.github.io/zhou9468jc/
```

## 目录结构

```
/
├─ index.html                  官方 Wiki 中文单页版（首页）
├─ wiki_zh.html                历史版本，已被 index.html 取代，可删除
├─ psych_api/                  Lua 脚本 API 中文版（24 个函数页面）
│  ├─ index.html
│  ├─ pages/*.html             各函数分类页
│  ├─ css/  js/  assets/       样式、脚本、图标
└─ assets/wiki/
   ├─ img/img_01~29.png        Wiki 全部截图（原 imgur / GitHub 图床）
   └─ files/                   Wiki 与 API 里引用的所有附件
      ├─ TemplateScript.lua           所有回调的示例脚本
      ├─ modTemplate.zip              模组文件夹示例
      ├─ TestCutscenes.zip            Bopeebo 过场脚本示例
      ├─ DragNDropDialogue.zip        拖放式对话脚本
      ├─ OpponentFadeEvent.zip        自定义事件示例
      ├─ StageRecreations.zip         第 1-6 周舞台 Lua 重制
      ├─ Budokai3-LoadingScreen.zip   自定义加载界面示例
      ├─ LoadingScreen.hx             HScript 加载屏源码
      ├─ CustomKey_Snippet.zip        getModSetting 按键用法
      ├─ Orange Note.txt              自定义音符类型示例
      ├─ tween-boyfriend-scale.lua    Tween 示例
      ├─ animated-sprite-dad-clone.lua 动画精灵示例
      ├─ gameover-set-property.lua    setPropertyFromClass 示例
      ├─ loadMultipleFrames-example.lua 多精灵表加载示例
      ├─ achievements.json            成就数据示例
      └─ settings.json                模组设置示例
```

## 部署到 GitHub Pages

```bash
git add .
git commit -m "全站外链本地化，可直接离线浏览"
git push origin main
```

然后在仓库 **Settings → Pages** 里：

- Source 选 `Deploy from a branch`
- Branch 选 `main`，目录选 `/ (root)`
- 保存后等 1-2 分钟即可访问

根目录已放 `.nojekyll`，避免 GitHub 的 Jekyll 处理干扰静态文件。

## 说明

- 正文、教程、FAQ 已汉化；函数名、参数、代码、文件路径一律保留英文原文，方便直接对照游戏代码。
- 原先指向 imgur 图床、Google 网盘、Pastebin 的图片和附件，全部已下载到本地并改为相对路径，站点可以完全离线浏览。
- 仍保留少量**外部文档参考链接**（Haxe 官网、HaxeFlixel API 文档、Discord 开发者后台），这些是查阅用文档站，不是站点资源，不影响页面正常显示。
- 内容基于 [ShadowMario/PsychEngine](https://github.com/ShadowMario/FNF-PsychEngine) 官方 Wiki 与 [psychengine.lua](https://shadowmario.github.io/psychengine.lua/)，版权归原作者所有，本项目仅作中文翻译与本地化整理。
