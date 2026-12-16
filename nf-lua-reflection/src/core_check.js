const CLASS_ALIASES = [["psychlua.CallbackHandler", "scripts.lua.CallbackHandler"], ["psychlua.CustomSubstate", "scripts.lua.CustomSubstate"], ["psychlua.DebugLuaText", "scripts.lua.DebugLuaText"], ["psychlua.DeprecatedFunctions", "scripts.lua.DeprecatedFunctions"], ["psychlua.ExtraFunctions", "scripts.lua.ExtraFunctions"], ["psychlua.FlxAnimateFunctions", "scripts.lua.FlxAnimateFunctions"], ["psychlua.FunkinLua", "scripts.lua.FunkinLua"], ["psychlua.LuaUtils", "scripts.lua.LuaUtils"], ["psychlua.ModchartAnimateSprite", "scripts.lua.ModchartAnimateSprite"], ["psychlua.ModchartSprite", "scripts.lua.ModchartSprite"], ["psychlua.ReflectionFunctions", "scripts.lua.ReflectionFunctions"], ["psychlua.ShaderFunctions", "scripts.lua.ShaderFunctions"], ["psychlua.TextFunctions", "scripts.lua.TextFunctions"], ["vlc.MP4Handler", "MP4Handler"], ["VideoHandler", "VideoHandler"], ["hxcodec.VideoHandler", "VideoHandler"], ["hxcodec.flixel.FlxVideo", "FlxVideo"], ["backend.animation.PsychAnimationController", "general.backend.animation.PsychAnimationController"], ["backend.Achievements", "general.backend.Achievements"], ["backend.ClientPrefs", "general.backend.ClientPrefs"], ["backend.Conductor", "general.backend.Conductor"], ["backend.Controls", "general.backend.Controls"], ["backend.CoolUtil", "general.backend.CoolUtil"], ["backend.CustomFadeTransition", "general.backend.CustomFadeTransition"], ["backend.InputFormatter", "general.backend.InputFormatter"], ["backend.Mods", "general.backend.Mods"], ["backend.MusicBeatState", "general.backend.MusicBeatState"], ["backend.MusicBeatSubstate", "general.backend.MusicBeatSubstate"], ["backend.Paths", "general.backend.Paths"], ["backend.PsychCamera", "general.backend.PsychCamera"], ["backend.BaseStage", "games.stages.base.BaseStage"], ["backend.Difficulty", "games.backend.Difficulty"], ["backend.Highscore", "games.backend.Highscore"], ["backend.NoteTypesConfig", "games.backend.NoteTypesConfig"], ["backend.Rating", "games.backend.Rating"], ["backend.Section", "games.backend.Section"], ["backend.Song", "games.backend.Song"], ["backend.StageData", "games.backend.StageData"], ["backend.WeekData", "games.backend.WeekData"], ["cutscenes.CutsceneHandler", "games.cutscenes.CutsceneHandler"], ["cutscenes.DialogueBox", "games.cutscenes.DialogueBox"], ["cutscenes.DialogueBoxPsych", "games.cutscenes.DialogueBoxPsych"], ["cutscenes.DialogueCharacter", "games.cutscenes.DialogueCharacter"], ["debug.FPSCounter", "developer.display.FPSCounter"], ["objects.AchievementPopup", "general.objects.AchievementPopup"], ["objects.Alphabet", "general.objects.Alphabet"], ["objects.AttachedSprite", "general.objects.AttachedSprite"], ["objects.AttachedText", "general.objects.AttachedText"], ["objects.BGSprite", "general.objects.BGSprite"], ["objects.CheckboxThingie", "general.objects.CheckboxThingie"], ["objects.MenuCharacter", "general.objects.MenuCharacter"], ["objects.MenuItem", "general.objects.MenuItem"], ["objects.TypedAlphabet", "general.objects.TypedAlphabet"], ["objects.Bar", "games.objects.Bar"], ["objects.Character", "games.objects.Character"], ["objects.HealthIcon", "games.objects.HealthIcon"], ["objects.Note", "games.objects.Note"], ["objects.NoteSplash", "games.objects.NoteSplash"], ["objects.StrumNote", "games.objects.StrumNote"], ["options.BaseOptionsMenu", "options.base.BaseOptionsMenu"], ["options.ControlsSubState", "options.base.ControlsSubState"], ["options.ModSettingsSubState", "options.base.ModSettingsSubState"], ["options.NoteOffsetState", "options.base.NoteOffsetState"], ["options.NotesSubState", "options.base.NotesSubState"], ["options.Option", "options.base.OptionBase"], ["options.OptionsMenu", "options.base.BaseOptionsMenu"], ["options.OptionsState", "options.OptionsState"], ["shaders.BlendModeEffect", "general.shaders.BlendModeEffect"], ["shaders.ColorSwap", "general.shaders.ColorSwap"], ["shaders.OverlayShader", "general.shaders.OverlayShader"], ["shaders.RGBPalette", "general.shaders.RGBPalette"], ["shaders.WiggleEffect", "general.shaders.WiggleEffect"], ["states.AchievementsMenuState", "states.achievementsMenuState.AchievementsMenuState"], ["states.CreditsState", "states.creditsState.CreditsState"], ["states.FlashingState", "states.backend.flashingState.FlashingState"], ["states.LoadingState", "states.loadingState.LoadingState"], ["states.MainMenuState", "states.mainMenuState.MainMenuState"], ["states.ModsMenuState", "states.modsMenuState.ModsMenuState"], ["states.OutdatedState", "states.backend.outdatedState.OutdatedState"], ["states.ScaleSimulationState", "states.backend.scaleSimulationState.ScaleSimulationState"], ["states.StoryMenuState", "states.storyMenuState.StoryMenuState"], ["states.TitleState", "states.titleState.TitleState"], ["states.PlayState", "games.PlayState"], ["editors.CharacterEditorState", "developer.editors.CharacterEditorState"], ["editors.ChartingState", "developer.editors.ChartingState"], ["editors.DialogueCharacterEditorState", "developer.editors.DialogueCharacterEditorState"], ["editors.DialogueEditorState", "developer.editors.DialogueEditorState"], ["editors.EditorPlayState", "developer.editors.EditorPlayState"], ["editors.MasterEditorMenu", "developer.editors.MasterEditorMenu"], ["editors.MenuCharacterEditorState", "developer.editors.MenuCharacterEditorState"], ["editors.NoteSplashEditorState", "developer.editors.NoteSplashEditorState"], ["editors.WeekEditorState", "developer.editors.WeekEditorState"], ["stages.Limo", "games.stages.Limo"], ["stages.Mall", "games.stages.Mall"], ["stages.MallEvil", "games.stages.MallEvil"], ["stages.Philly", "games.stages.Philly"], ["stages.School", "games.stages.School"], ["stages.SchoolEvil", "games.stages.SchoolEvil"], ["stages.Spooky", "games.stages.Spooky"], ["stages.StageWeek1", "games.stages.StageWeek1"], ["stages.Tank", "games.stages.Tank"], ["stages.objects.BackgroundDancer", "games.stages.objects.BackgroundDancer"], ["stages.objects.BackgroundGirls", "games.stages.objects.BackgroundGirls"], ["stages.objects.BackgroundTank", "games.stages.objects.BackgroundTank"], ["stages.objects.DadBattleFog", "games.stages.objects.DadBattleFog"], ["stages.objects.MallCrowd", "games.stages.objects.MallCrowd"], ["stages.objects.PhillyGlowGradient", "games.stages.objects.PhillyGlowGradient"], ["stages.objects.PhillyGlowParticle", "games.stages.objects.PhillyGlowParticle"], ["stages.objects.PhillyTrain", "games.stages.objects.PhillyTrain"], ["stages.objects.TankmenBG", "games.stages.objects.TankmenBG"], ["substates.GameOverSubstate", "substates.GameOverSubstate"], ["substates.GameplayChangersSubstate", "substates.GameplayChangersSubstate"], ["substates.PauseSubState", "substates.PauseSubState"], ["substates.Prompt", "substates.Prompt"], ["substates.ResetScoreSubState", "substates.ResetScoreSubState"], ["Achievements", "general.backend.Achievements"], ["ClientPrefs", "general.backend.ClientPrefs"], ["Conductor", "general.backend.Conductor"], ["Controls", "general.backend.Controls"], ["CoolUtil", "general.backend.CoolUtil"], ["CustomFadeTransition", "general.backend.CustomFadeTransition"], ["InputFormatter", "general.backend.InputFormatter"], ["MusicBeatState", "general.backend.MusicBeatState"], ["MusicBeatSubstate", "general.backend.MusicBeatSubstate"], ["Paths", "general.backend.Paths"], ["PlayerSettings", "general.backend.ClientPrefs"], ["Highscore", "games.backend.Highscore"], ["Section", "games.backend.Section"], ["Song", "games.backend.Song"], ["StageData", "games.backend.StageData"], ["WeekData", "games.backend.WeekData"], ["Mods", "general.backend.Mods"], ["CutsceneHandler", "games.cutscenes.CutsceneHandler"], ["DialogueBox", "games.cutscenes.DialogueBox"], ["DialogueBoxPsych", "games.cutscenes.DialogueBoxPsych"], ["Alphabet", "general.objects.Alphabet"], ["AttachedSprite", "general.objects.AttachedSprite"], ["AttachedText", "general.objects.AttachedText"], ["BGSprite", "general.objects.BGSprite"], ["CheckboxThingie", "general.objects.CheckboxThingie"], ["MenuCharacter", "general.objects.MenuCharacter"], ["MenuItem", "general.objects.MenuItem"], ["TypedAlphabet", "general.objects.TypedAlphabet"], ["Boyfriend", "games.objects.Character"], ["Character", "games.objects.Character"], ["HealthIcon", "games.objects.HealthIcon"], ["Note", "games.objects.Note"], ["NoteSplash", "games.objects.NoteSplash"], ["StrumNote", "games.objects.StrumNote"], ["TankmenBG", "games.stages.objects.TankmenBG"], ["BackgroundDancer", "games.stages.objects.BackgroundDancer"], ["BackgroundGirls", "games.stages.objects.BackgroundGirls"], ["BaseOptionsMenu", "options.base.BaseOptionsMenu"], ["ControlsSubState", "options.base.ControlsSubState"], ["LatencyState", "options.base.NoteOffsetState"], ["NoteOffsetState", "options.base.NoteOffsetState"], ["NotesSubState", "options.base.NotesSubState"], ["Option", "options.base.OptionBase"], ["OptionsState", "options.OptionsState"], ["BlendModeEffect", "general.shaders.BlendModeEffect"], ["ColorSwap", "general.shaders.ColorSwap"], ["OverlayShader", "general.shaders.OverlayShader"], ["PhillyGlow", "general.shaders.BlendModeEffect"], ["WiggleEffect", "general.shaders.WiggleEffect"], ["AchievementsMenuState", "states.achievementsMenuState.AchievementsMenuState"], ["CreditsState", "states.creditsState.CreditsState"], ["FlashingState", "states.backend.flashingState.FlashingState"], ["FreeplayState", "states.freeplayState.FreeplayState"], ["LoadingState", "states.loadingState.LoadingState"], ["MainMenuState", "states.mainMenuState.MainMenuState"], ["ModsMenuState", "states.modsMenuState.ModsMenuState"], ["OutdatedState", "states.backend.outdatedState.OutdatedState"], ["StoryMenuState", "states.storyMenuState.StoryMenuState"], ["TitleState", "states.titleState.TitleState"], ["PlayState", "games.PlayState"], ["editors.CharacterEditorState", "developer.editors.CharacterEditorState"], ["editors.ChartingState", "developer.editors.ChartingState"], ["editors.DialogueCharacterEditorState", "developer.editors.DialogueCharacterEditorState"], ["editors.DialogueEditorState", "developer.editors.DialogueEditorState"], ["editors.EditorLua", "scripts.lua.FunkinLua"], ["editors.EditorPlayState", "developer.editors.EditorPlayState"], ["editors.MasterEditorMenu", "developer.editors.MasterEditorMenu"], ["editors.MenuCharacterEditorState", "developer.editors.MenuCharacterEditorState"], ["editors.WeekEditorState", "developer.editors.WeekEditorState"], ["GameOverSubstate", "substates.GameOverSubstate"], ["GameplayChangersSubstate", "substates.GameplayChangersSubstate"], ["GitarooPause", "substates.PauseSubState"], ["PauseSubState", "substates.PauseSubState"], ["Prompt", "substates.Prompt"], ["ResetScoreSubState", "substates.ResetScoreSubState"]];

const CLIENTPREFS = [{"name": "prefsVersion", "type": "Int", "default": "120", "cond": "", "g": "常规 · 性能 · 画面", "d": "设置存档版本号"}, {"name": "performanceDefaultsVersion", "type": "Int", "default": "8", "cond": "", "g": "常规 · 性能 · 画面", "d": "性能默认值版本"}, {"name": "framerate", "type": "Int", "default": "1000", "cond": "", "g": "常规 · 性能 · 画面", "d": "逻辑帧率上限(TPS)"}, {"name": "stableUpdatePacing", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "稳定更新步进"}, {"name": "drawFramerate", "type": "Int", "default": "1000", "cond": "", "g": "常规 · 性能 · 画面", "d": "渲染帧率上限"}, {"name": "lockRender", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "锁定渲染帧率"}, {"name": "renderThread", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "启用渲染线程"}, {"name": "vsync", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "垂直同步"}, {"name": "resolution", "type": "String", "default": "'Native'", "cond": "", "g": "常规 · 性能 · 画面", "d": "分辨率模式"}, {"name": "colorblindMode", "type": "String", "default": "'None'", "cond": "", "g": "常规 · 性能 · 画面", "d": "色盲模式"}, {"name": "lowQuality", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "低画质模式"}, {"name": "gameQuality", "type": "Int", "default": "#if mobile 0 #else 1 #end", "cond": "", "g": "常规 · 性能 · 画面", "d": "画质档位(0/1)"}, {"name": "minImageCompressionSize", "type": "Int", "default": "0", "cond": "", "g": "常规 · 性能 · 画面", "d": "图片压缩最小尺寸"}, {"name": "imageCompressionRatio", "type": "Float", "default": "1.0", "cond": "", "g": "常规 · 性能 · 画面", "d": "图片压缩比例"}, {"name": "antialiasing", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "全局抗锯齿"}, {"name": "flashing", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "闪烁/闪屏特效"}, {"name": "shaders", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "启用着色器"}, {"name": "cacheOnGPU", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "GP 缓存"}, {"name": "autoPause", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "失焦自动暂停"}, {"name": "gcFreeZone", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "GC 免扫区"}, {"name": "generationalGC", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "分代 GC"}, {"name": "androidPerformanceHints", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "安卓性能提示"}, {"name": "autoOrientation", "type": "Bool", "default": "false", "cond": "", "g": "常规 · 性能 · 画面", "d": "自动横竖屏"}, {"name": "autoShaderConversion", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "自动着色器转换"}, {"name": "mouseTrailEffect", "type": "Bool", "default": "true", "cond": "", "g": "常规 · 性能 · 画面", "d": "鼠标拖尾特效"}, {"name": "downScroll", "type": "Bool", "default": "false", "cond": "", "g": "玩法", "d": "下滚(Downscroll)"}, {"name": "middleScroll", "type": "Bool", "default": "false", "cond": "", "g": "玩法", "d": "中置手台(Middlescroll)"}, {"name": "flipChart", "type": "Bool", "default": "false", "cond": "", "g": "玩法", "d": "镜像谱面"}, {"name": "ghostTapping", "type": "Bool", "default": "true", "cond": "", "g": "玩法", "d": "幽灵点击"}, {"name": "guitarHeroSustains", "type": "Bool", "default": "true", "cond": "", "g": "玩法", "d": "长条需按住(GH 模式)"}, {"name": "noReset", "type": "Bool", "default": "false", "cond": "", "g": "玩法", "d": "禁用 R 键重开"}, {"name": "playOpponent", "type": "Bool", "default": "false", "cond": "", "g": "对手", "d": "接管对手轨"}, {"name": "opponentCodeFix", "type": "Bool", "default": "false", "cond": "", "g": "对手", "d": "对手判定修正"}, {"name": "botOpponentFix", "type": "Bool", "default": "true", "cond": "", "g": "对手", "d": "对手 Bot 修正"}, {"name": "healthDrainOPPOMult", "type": "Float", "default": "0.5", "cond": "", "g": "对手", "d": "对手掉血倍率"}, {"name": "healthDrainOPPO", "type": "Bool", "default": "false", "cond": "", "g": "对手", "d": "对手掉血"}, {"name": "fixLNL", "type": "Int", "default": "0", "cond": "", "g": "判定 · 音频 · HScript", "d": "长条长度修正"}, {"name": "saveScoreBase", "type": "String", "default": "'Score'", "cond": "", "g": "判定 · 音频 · HScript", "d": "分数存档键前缀"}, {"name": "mainMusic", "type": "String", "default": "'None'", "cond": "", "g": "判定 · 音频 · HScript", "d": "主菜单音乐"}, {"name": "optionMusic", "type": "String", "default": "'None'", "cond": "", "g": "判定 · 音频 · HScript", "d": "选项菜单音乐"}, {"name": "pauseMusic", "type": "String", "default": "'Tea Time'", "cond": "", "g": "判定 · 音频 · HScript", "d": "暂停音乐"}, {"name": "hitsoundType", "type": "String", "default": "'Default'", "cond": "", "g": "判定 · 音频 · HScript", "d": "打击音类型"}, {"name": "hitsoundVolume", "type": "Float", "default": "0", "cond": "", "g": "判定 · 音频 · HScript", "d": "打击音音量"}, {"name": "oldHscriptVersion", "type": "Bool", "default": "false", "cond": "", "g": "判定 · 音频 · HScript", "d": "旧版 HScript 语法"}, {"name": "pauseButton", "type": "Bool", "default": "#if mobile true #else false #end", "cond": "", "g": "游戏流程后端", "d": "显示暂停按钮"}, {"name": "compulsionPause", "type": "Bool", "default": "false", "cond": "", "g": "游戏流程后端", "d": "强制暂停"}, {"name": "compulsionPauseNumber", "type": "Int", "default": "3", "cond": "", "g": "游戏流程后端", "d": "强制暂停次数"}, {"name": "gameOverVibration", "type": "Bool", "default": "false", "cond": "", "g": "游戏流程后端", "d": "GameOver 震动"}, {"name": "ratingOffset", "type": "Int", "default": "0", "cond": "", "g": "游戏流程后端", "d": "判定偏移"}, {"name": "noteOffset", "type": "Int", "default": "0", "cond": "", "g": "游戏流程后端", "d": "音符偏移(ms)"}, {"name": "replayQuality", "type": "Bool", "default": "true", "cond": "", "g": "游戏流程后端", "d": "回放画质"}, {"name": "showReplayWatermark", "type": "Bool", "default": "true", "cond": "", "g": "游戏流程后端", "d": "显示回放水印"}, {"name": "marvelousWindow", "type": "Int", "default": "15", "cond": "", "g": "游戏流程后端", "d": "Marvelous 判定窗口(ms)"}, {"name": "sickWindow", "type": "Int", "default": "45", "cond": "", "g": "游戏流程后端", "d": "Sick 判定窗口(ms)"}, {"name": "goodWindow", "type": "Int", "default": "90", "cond": "", "g": "游戏流程后端", "d": "Good 判定窗口(ms)"}, {"name": "badWindow", "type": "Int", "default": "135", "cond": "", "g": "游戏流程后端", "d": "Bad 判定窗口(ms)"}, {"name": "safeFrames", "type": "Float", "default": "10", "cond": "", "g": "游戏流程后端", "d": "安全帧数"}, {"name": "marvelousRating", "type": "Bool", "default": "true", "cond": "", "g": "游戏流程后端", "d": "启用 Marvelous 评级"}, {"name": "marvelousSprite", "type": "Bool", "default": "true", "cond": "", "g": "游戏流程后端", "d": "Marvelous 评级图"}, {"name": "discordRPC", "type": "Bool", "default": "true", "cond": "", "g": "应用后端", "d": "Discord 状态展示"}, {"name": "checkForUpdates", "type": "Bool", "default": "true", "cond": "", "g": "应用后端", "d": "检查更新"}, {"name": "screensaver", "type": "Bool", "default": "false", "cond": "", "g": "应用后端", "d": "屏保"}, {"name": "githubCheck", "type": "Bool", "default": "false", "cond": "", "g": "应用后端", "d": "GitHub 检查"}, {"name": "filesCheck", "type": "Bool", "default": "true", "cond": "", "g": "应用后端", "d": "文件检查"}, {"name": "quotaGCIncreace", "type": "Float", "default": "1", "cond": "", "g": "应用后端", "d": "GC 配额增量"}, {"name": "hideHud", "type": "Bool", "default": "false", "cond": "", "g": "HUD 显示", "d": "隐藏 HUD"}, {"name": "showComboNum", "type": "Bool", "default": "true", "cond": "", "g": "HUD 显示", "d": "显示连击数字"}, {"name": "showRating", "type": "Bool", "default": "true", "cond": "", "g": "HUD 显示", "d": "显示评级"}, {"name": "opponentStrums", "type": "Bool", "default": "true", "cond": "", "g": "HUD 显示", "d": "显示对手手台"}, {"name": "judgementCounter", "type": "Bool", "default": "false", "cond": "", "g": "HUD 显示", "d": "判定计数器"}, {"name": "keyboardViewer", "type": "Bool", "default": "true", "cond": "", "g": "HUD 显示", "d": "按键显示器"}, {"name": "timeBarType", "type": "String", "default": "'Time Left'", "cond": "", "g": "时间条", "d": "时间条类型"}, {"name": "healthBarAlpha", "type": "Float", "default": "1", "cond": "", "g": "血条", "d": "血条不透明度"}, {"name": "oldHealthBarVersion", "type": "Bool", "default": "false", "cond": "", "g": "血条", "d": "旧版血条"}, {"name": "comboStacking", "type": "Bool", "default": "true", "cond": "", "g": "连击", "d": "连击堆叠"}, {"name": "comboColor", "type": "Bool", "default": "true", "cond": "", "g": "连击", "d": "连击染色"}, {"name": "comboOffsetFix", "type": "Bool", "default": "true", "cond": "", "g": "连击", "d": "连击偏移修正"}, {"name": "keyboardAlpha", "type": "Float", "default": "0.8", "cond": "", "g": "按键显示", "d": "按键显示透明度"}, {"name": "keyboardTimeDisplay", "type": "Bool", "default": "true", "cond": "", "g": "按键显示", "d": "按键显示计时"}, {"name": "keyboardTime", "type": "Float", "default": "500", "cond": "", "g": "按键显示", "d": "按键高亮时长(ms)"}, {"name": "keyboardBGColor", "type": "String", "default": "'WHITE'", "cond": "", "g": "按键显示", "d": "按键显示背景色"}, {"name": "keyboardTextColor", "type": "String", "default": "'BLACK'", "cond": "", "g": "按键显示", "d": "按键显示文字色"}, {"name": "camZooms", "type": "Bool", "default": "true", "cond": "", "g": "镜头", "d": "节拍镜头缩放"}, {"name": "scoreZoom", "type": "Bool", "default": "true", "cond": "", "g": "镜头", "d": "分数缩放动画"}, {"name": "noteSkin", "type": "String", "default": "'Default'", "cond": "", "g": "音符皮肤", "d": "音符皮肤"}, {"name": "noteRGB", "type": "Bool", "default": "true", "cond": "", "g": "音符皮肤", "d": "音符 RGB"}, {"name": "noteColorSwap", "type": "Bool", "default": "false", "cond": "", "g": "音符皮肤", "d": "音符改色"}, {"name": "splashSkin", "type": "String", "default": "'Psych'", "cond": "", "g": "音符溅射", "d": "溅射皮肤"}, {"name": "splashRGB", "type": "Bool", "default": "true", "cond": "", "g": "音符溅射", "d": "溅射 RGB"}, {"name": "showSplash", "type": "Bool", "default": "true", "cond": "", "g": "音符溅射", "d": "显示音符溅射"}, {"name": "splashAlpha", "type": "Float", "default": "0.6", "cond": "", "g": "音符溅射", "d": "溅射透明度"}, {"name": "dynamicColors", "type": "Bool", "default": "true", "cond": "", "g": "输入与移动端控制", "d": "动态配色"}, {"name": "needMobileControl", "type": "Bool", "default": "true", "cond": "", "g": "输入与移动端控制", "d": "显示移动端虚拟按键(桌面也生效)"}, {"name": "hitboxLocation", "type": "String", "default": "'Bottom'", "cond": "", "g": "输入与移动端控制", "d": "虚拟按键位置"}, {"name": "controlsAlpha", "type": "Float", "default": "0.6", "cond": "", "g": "输入与移动端控制", "d": "虚拟按键透明度"}, {"name": "playControlsAlpha", "type": "Float", "default": "0.2", "cond": "", "g": "输入与移动端控制", "d": "游戏中按键透明度"}, {"name": "chartEditorPadSize", "type": "Int", "default": "96", "cond": "", "g": "输入与移动端控制", "d": "谱面编辑器虚拟键尺寸"}, {"name": "hideHitboxHints", "type": "Bool", "default": "false", "cond": "", "g": "输入与移动端控制", "d": "隐藏虚拟键提示"}, {"name": "extraKey", "type": "Int", "default": "4", "cond": "", "g": "输入与移动端控制", "d": "额外按键数量(1-4)"}, {"name": "extraKeyReturn1", "type": "String", "default": "'Space'", "cond": "", "g": "输入与移动端控制", "d": "额外键 1"}, {"name": "extraKeyReturn2", "type": "String", "default": "'Space'", "cond": "", "g": "输入与移动端控制", "d": "额外键 2"}, {"name": "extraKeyReturn3", "type": "String", "default": "'Shift'", "cond": "", "g": "输入与移动端控制", "d": "额外键 3"}, {"name": "extraKeyReturn4", "type": "String", "default": "'Shift'", "cond": "", "g": "输入与移动端控制", "d": "额外键 4"}, {"name": "uiScale", "type": "Float", "default": "1", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "界面缩放"}, {"name": "customFade", "type": "String", "default": "'Move'", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "转场样式"}, {"name": "customFadeSound", "type": "Float", "default": "0.5", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "转场音量"}, {"name": "customFadeText", "type": "Bool", "default": "true", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "转场文字"}, {"name": "skipTitleVideo", "type": "Bool", "default": "false", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "跳过标题视频"}, {"name": "audioDisplayQuality", "type": "Int", "default": "1", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "音频显示质量"}, {"name": "audioDisplayUpdate", "type": "Int", "default": "50", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "音频刷新间隔"}, {"name": "resultsScreen", "type": "Bool", "default": "true", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "显示结算界面"}, {"name": "loadingScreen", "type": "Bool", "default": "false", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "显示加载界面"}, {"name": "loadThreads", "type": "Int", "default": "#if mobile 2 #else 4 #end", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "加载线程数"}, {"name": "useFlixelCoords", "type": "Bool", "default": "true", "cond": "", "g": "用户界面 / 转场 / 加载", "d": "使用 Flixel 坐标"}, {"name": "showFPS", "type": "Bool", "default": "true", "cond": "", "g": "水印 · FPS · 内存", "d": "显示 FPS/TPS"}, {"name": "rainbowFPS", "type": "Bool", "default": "true", "cond": "", "g": "水印 · FPS · 内存", "d": "彩虹 FPS"}, {"name": "fpsDisplayMode", "type": "String", "default": "'TPS'", "cond": "", "g": "水印 · FPS · 内存", "d": "FPS 显示模式"}, {"name": "fpsRefreshInterval", "type": "Int", "default": "ClientPrefs.MIN_FPS_REFRESH_INTERVAL_MS", "cond": "", "g": "水印 · FPS · 内存", "d": "FPS 刷新间隔(ms)"}, {"name": "memoryType", "type": "String", "default": "'Usage'", "cond": "", "g": "水印 · FPS · 内存", "d": "内存显示类型"}, {"name": "fpsScale", "type": "Float", "default": "1", "cond": "", "g": "水印 · FPS · 内存", "d": "FPS 文字缩放"}, {"name": "watermarkScale", "type": "Float", "default": "1", "cond": "", "g": "水印 · FPS · 内存", "d": "水印缩放"}, {"name": "showWatermark", "type": "Bool", "default": "true", "cond": "", "g": "水印 · FPS · 内存", "d": "显示水印"}, {"name": "comboOffset", "type": "Array<Int>", "default": "[0, 0, 0, 0, 530, 470]", "cond": "", "g": "其他界面与开发选项", "d": "连击显示偏移数组"}, {"name": "language", "type": "String", "default": "'English'", "cond": "", "g": "其他界面与开发选项", "d": "语言"}, {"name": "storageFolder", "type": "String", "default": "'NovaFlare Engine'", "cond": "", "g": "其他界面与开发选项", "d": "存档目录名"}, {"name": "developerMode", "type": "Bool", "default": "false", "cond": "", "g": "其他界面与开发选项", "d": "开发者模式"}, {"name": "devConScale", "type": "Float", "default": "#if mobile 1.8 #else 1.5 #end", "cond": "", "g": "其他界面与开发选项", "d": "开发者控制台缩放"}, {"name": "deepDebug", "type": "Bool", "default": "false", "cond": "", "g": "其他界面与开发选项", "d": "深度调试"}, {"name": "moreLuaErrors", "type": "Bool", "default": "false", "cond": "", "g": "其他界面与开发选项", "d": "更多 Lua 报错(去重)"}, {"name": "hideLuaDebugText", "type": "Bool", "default": "false", "cond": "", "g": "其他界面与开发选项", "d": "隐藏 Lua 调试文本"}, {"name": "showKeybinds", "type": "Bool", "default": "false", "cond": "", "g": "其他界面与开发选项", "d": "显示按键提示"}, {"name": "enableRecordRotation", "type": "Bool", "default": "true", "cond": "", "g": "其他界面与开发选项", "d": "录制旋转"}, {"name": "enableBpmZoom", "type": "Bool", "default": "true", "cond": "", "g": "其他界面与开发选项", "d": "BPM 镜头缩放"}, {"name": "theme", "type": "String", "default": "\"Circle\"", "cond": "", "g": "主题", "d": "主题样式"}, {"name": "songInfo", "type": "String", "default": "\"None\"", "cond": "", "g": "主题", "d": "歌曲信息显示位置"}, {"name": "arrowRGB", "type": "Array<Array<FlxColor>>", "default": "[…]", "cond": "", "g": "箭头颜色", "d": "音符箭头 RGB(三色)"}, {"name": "arrowRGBPixel", "type": "Array<Array<FlxColor>>", "default": "[…]", "cond": "", "g": "箭头颜色", "d": "像素箭头 RGB"}, {"name": "arrowHSV", "type": "Array<Array<Float>>", "default": "[[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]", "cond": "", "g": "箭头颜色", "d": "箭头 HSV"}, {"name": "gameplaySettings", "type": "Map<String, Dynamic>", "default": "[…]", "cond": "", "g": "玩法参数表 (Map)", "d": "玩法参数表(Map)：scrollspeed/songspeed/healthgain/healthloss/instakill/practice/botplay/opponentplay"}];

// ===== 手写目录数据（一）：PlayState 实例字段 =====
const PS_GROUPS = [
{ title: '角色与站位', note: '通过 boyfriend / dad / gf 可继续下钻到角色对象，字段见「下钻对象」页。', items: [
  { n:'boyfriend', t:'Character', w:'rw', d:'玩家角色对象。例：boyfriend.x、boyfriend.animation.curAnim.name、boyfriend.animOffsets（需 allowMaps）' },
  { n:'dad', t:'Character', w:'rw', d:'对手角色对象。例：dad.stunned、dad.extraData（需 allowMaps）' },
  { n:'gf', t:'Character', w:'rw', d:'女友角色对象' },
  { n:'boyfriendGroup / dadGroup / gfGroup', t:'FlxSpriteGroup', w:'rw', d:'三个角色的显示容器，可配合 FromGroup 取成员（成员通常就是角色本体）' },
  { n:'boyfriendMap / dadMap / gfMap', t:'Map<String, Character>', w:'rw', d:'角色名 → 实例的映射。按名取值需 allowMaps=true，如 boyfriendMap.bf' },
  { n:'BF_X / BF_Y / DAD_X / DAD_Y / GF_X / GF_Y', t:'Float', w:'rw', d:'关卡 JSON 配置的默认站位坐标（角色创建前/重开时使用）' },
  { n:'boyfriendCameraOffset / opponentCameraOffset / girlfriendCameraOffset', t:'Array<Float>', w:'rw', d:'镜头聚焦偏移 [x, y]，例：boyfriendCameraOffset[0]' },
]},
{ title: '音符 · 手台与音符层', note: 'FlxTypedGroup 用 getPropertyFromGroup(组名, 下标, 属性)；普通数组同样支持。', items: [
  { n:'notes', t:'FlxTypedGroup<Note>', w:'rw', d:'当前已生成（在场）的音符组。例：getPropertyFromGroup(\'notes\', i, \'strumTime\')' },
  { n:'unspawnNotes', t:'Array<Note>', w:'rw', d:'尚未生成的音符队列；提前修改属性/extraData 的主战场' },
  { n:'eventNotes', t:'Array<EventNote>', w:'rw', d:'事件列表，元素为结构体 {strumTime, event, value1, value2}' },
  { n:'tempNotes', t:'Array<Note>', w:'rw', d:'临时音符缓存' },
  { n:'killNotes', t:'Array<Note>', w:'rw', d:'待销毁音符队列；killNotesBudget 控制每帧处理量' },
  { n:'killNotesBudget', t:'Int', w:'rw', d:'每帧最多销毁的音符数量' },
  { n:'strumLineNotes', t:'FlxTypedGroup<StrumNote>', w:'rw', d:'全部手台音符（对手 + 玩家）' },
  { n:'opponentStrums', t:'FlxTypedGroup<StrumNote>', w:'rw', d:'对手手台' },
  { n:'playerStrums', t:'FlxTypedGroup<StrumNote>', w:'rw', d:'玩家手台。例：getPropertyFromGroup(\'playerStrums\', 1, \'animation.curAnim.name\')' },
  { n:'grpNoteSplashes', t:'FlxTypedGroup<NoteSplash>', w:'rw', d:'音符打击溅射对象' },
  { n:'sustainLayer / tapLayer', t:'FlxTypedGroup<Note>', w:'rw', d:'长条层 / 单点音符层的显示组' },
  { n:'NoteMs / NoteTime', t:'Array<Float>', w:'rw', d:'按轨的判定毫秒 / 时间数组' },
  { n:'singAnimations', t:'Array<String>', w:'rw', d:'私有；四向唱歌动画名 [singLEFT, singDOWN, singUP, singRIGHT]。例：getProperty(\'singAnimations[0]\')' },
  { n:'spawnTime', t:'Float', w:'rw', d:'音符提前生成时间（毫秒）' },
  { n:'noteKillOffset', t:'Float', w:'rw', d:'音符错过后的销毁延迟' },
  { n:'songSpeed', t:'Float', w:'care', d:'音符流速。setter 会按比例缩放 notes / unspawnNotes 长条，写入即生效但需谨慎' },
  { n:'songSpeedType', t:'String', w:'rw', d:'流速叠加类型（如 "multiplicative"）' },
  { n:'playbackRate', t:'Float', w:'care', d:'歌曲播放速率。setter 会同步 music/vocals 的 pitch 并缩放音符' },
  { n:'keysArray', t:'Array<String>', w:'rw', d:'键位动作名数组（按 mania 生成）；长度 = 轨数' },
  { n:'strumsBlocked', t:'Array<Bool>', w:'rw', d:'每轨是否屏蔽输入' },
  { n:'skipArrowStartTween', t:'Bool', w:'rw', d:'跳过手台开场缓动（源码注释 for lua）' },
  { n:'_hold / _press / _release', t:'Array<Bool>', w:'rw', d:'私有；每轨按住 / 按下 / 抬起 状态标记' },
]},
{ title: '音频与时间', items: [
  { n:'inst', t:'FlxSound', w:'rw', d:'主音乐音轨。例：inst.time、inst.volume、inst.pitch' },
  { n:'vocals', t:'FlxSound', w:'rw', d:'人声音轨' },
  { n:'opponentVocals', t:'FlxSound', w:'rw', d:'对手人声（splitVocals 为 true 时独立）' },
  { n:'splitVocals', t:'Bool', w:'rw', d:'人声是否分离' },
  { n:'songLength', t:'Float', w:'rw', d:'歌曲时长（毫秒）' },
  { n:'timing', t:'TimingSystem', w:'rw', d:'时间基准。字段：isPlaying、tickEnabled、ratePrimary、rateSecondary' },
  { n:'timingDebug', t:'FlxText', w:'rw', d:'时间调试文本对象' },
  { n:'songSpeedTween', t:'FlxTween', w:'rw', d:'songSpeed 缓动引用' },
]},
{ title: '镜头与相机', items: [
  { n:'camGame', t:'FlxCamera', w:'rw', d:'游戏主镜头。例：camGame.zoom、camGame.scroll.x、camGame.target' },
  { n:'camHUD', t:'FlxCamera', w:'rw', d:'HUD 镜头（血条、分数、手台等所在）' },
  { n:'camOther', t:'FlxCamera', w:'rw', d:'其他镜头（常用于叠加层）' },
  { n:'camPause', t:'FlxCamera', w:'rw', d:'暂停界面镜头' },
  { n:'luaVpadCam', t:'FlxCamera', w:'rw', d:'Lua 虚拟按键镜头' },
  { n:'camFollow', t:'FlxObject', w:'rw', d:'镜头跟随目标（通常是 dad/boyfriend 的 Focus 点）' },
  { n:'cameraSpeed', t:'Float', w:'rw', d:'镜头跟随速度' },
  { n:'defaultCamZoom', t:'Float', w:'rw', d:'默认镜头缩放' },
  { n:'camZooming', t:'Bool', w:'rw', d:'是否随节拍自动缩放' },
  { n:'camZoomingMult / camZoomingDecay', t:'Float', w:'rw', d:'节拍缩放倍率 / 衰减' },
  { n:'isCameraOnForcedPos', t:'Bool', w:'rw', d:'私有；镜头是否锁在强制位置' },
  { n:'freezeCamera', t:'Bool', w:'rw', d:'私有；冻结镜头跟随' },
  { n:'cameraTwn', t:'FlxTween', w:'rw', d:'私有；镜头缓动引用' },
  { n:'camControls / vpadCam', t:'FlxCamera', w:'rw', d:'继承自 MusicBeatState 的虚拟按键镜头' },
]},
{ title: 'HUD 与界面对象', items: [
  { n:'healthBar / healthBarBG', t:'Bar / AttachedSprite', w:'rw', d:'血条与其背景。Bar 字段见下钻页（percent、enabled、leftBar、rightBar…）' },
  { n:'timeBar / timeBarBG', t:'Bar / AttachedSprite', w:'rw', d:'时间条与其背景' },
  { n:'scoreTxt', t:'FlxText', w:'rw', d:'分数文本。例：scoreTxt.text、scoreTxt.visible' },
  { n:'botplayTxt / replayTxt', t:'FlxText', w:'rw', d:'BOTPLAY / REPLAY 标识文本' },
  { n:'timeTxt', t:'FlxText', w:'rw', d:'私有；时间文本对象' },
  { n:'iconP1 / iconP2', t:'HealthIcon', w:'rw', d:'玩家 / 对手血条头像（iconKey、autoAdjustOffset 等）' },
  { n:'judgementCounter_S', t:'JudgementCounter', w:'rw', d:'判定计数器组件' },
  { n:'keyboardViewer', t:'KeyboardViewer', w:'rw', d:'按键显示器（KeyViewer）' },
  { n:'pauseButton_menu', t:'TouchSpriteButton', w:'rw', d:'移动端暂停按钮' },
  { n:'luaVirtualPad', t:'FlxVirtualPad', w:'rw', d:'Lua 虚拟键盘；同时被写入 variables' },
  { n:'virtualPad / mobileControls', t:'FlxVirtualPad / MobileControls', w:'rw', d:'虚拟按键 / 移动端控制层（未启用时为 null）' },
  { n:'psychDialogue', t:'DialogueBoxPsych', w:'rw', d:'当前对话盒引用' },
  { n:'countdownReady / countdownSet / countdownGo', t:'FlxSprite', w:'rw', d:'倒计时 Ready / Set / Go 贴图' },
  { n:'videoCutscene', t:'VideoSprite', w:'rw', d:'过场视频对象' },
  { n:'comboGroup / uiGroup', t:'FlxSpriteGroup', w:'rw', d:'连击评分数字组 / HUD 组合容器' },
  { n:'noteGroup', t:'FlxTypedGroup<FlxBasic>', w:'rw', d:'音符显示层容器' },
  { n:'ratingName / ratingFC / ratingPercent', t:'String / String / Float', w:'rw', d:'当前评级名 / FC 标识 / 准确率（结算与 HUD 使用）' },
  { n:'txtSine', t:'Float', w:'rw', d:'BOTPLAY 文本正弦动画相位' },
  { n:'songPercent', t:'Float', w:'ro', d:'私有；当前进度 0–1（由更新逻辑覆盖）' },
  { n:'formattedTime / formattedTimeSeconds', t:'String / Int', w:'ro', d:'私有；时间文本缓存' },
]},
{ title: '判定 · 分数与玩法状态', items: [
  { n:'health', t:'Float', w:'care', d:'血量（0–2）。setter 会同步血条 percent 与头像动画' },
  { n:'healthGain / healthLoss', t:'Float', w:'rw', d:'回血 / 掉血倍率' },
  { n:'combo / highestCombo', t:'Int', w:'rw', d:'当前连击 / 最高连击' },
  { n:'songScore / songHits / songMisses', t:'Int', w:'rw', d:'分数 / 命中数 / Miss 数（HUD 文本在 update 中刷新）' },
  { n:'totalPlayed / totalNotesHit', t:'Int / Float', w:'rw', d:'累计判定次数 / 命中权重（用于准确率结算）' },
  { n:'ratingsData', t:'Array<Rating>', w:'rw', d:'判定档位数据（名称、命中窗口等）' },
  { n:'showCombo / showComboNum / showRating', t:'Bool', w:'rw', d:'是否显示连击 / 连击数字 / 评级' },
  { n:'nps / maxNPS / npsCheck', t:'Int', w:'ro', d:'私有；每秒音符统计' },
  { n:'notesHitArray', t:'Array<Date>', w:'ro', d:'私有；近期命中时间戳数组' },
  { n:'iconsAnimations', t:'Bool', w:'rw', d:'私有；血条头像是否播放动画' },
  { n:'comboOffsetFix', t:'Array<Array<Int>>', w:'rw', d:'私有；连击偏移修正表' },
  { n:'endingSong / startingSong', t:'Bool', w:'rw', d:'是否正在结束 / 开始歌曲' },
  { n:'inCutscene / skipCountdown', t:'Bool', w:'rw', d:'是否处于过场 / 跳过倒计时' },
  { n:'practiceMode', t:'Bool', w:'rw', d:'练习模式' },
  { n:'cpuControlled', t:'Bool', w:'rw', d:'玩家侧 BotPlay（自动打歌）' },
  { n:'cpuControlled_opponent', t:'Bool', w:'rw', d:'对手侧自动打歌' },
  { n:'instakillOnMiss', t:'Bool', w:'rw', d:'Miss 即死' },
  { n:'guitarHeroSustains', t:'Bool', w:'rw', d:'长条需要按住（吉他英雄式）' },
  { n:'gfSpeed', t:'Int', w:'rw', d:'女友跳舞节奏倍率' },
  { n:'paused / canReset / canPause', t:'Bool', w:'rw', d:'暂停中 / 允许重开 / 允许暂停' },
  { n:'transitioning', t:'Bool', w:'rw', d:'是否处于转场' },
  { n:'isDead', t:'Bool', w:'ro', d:'是否已死亡。源码注释：Don\'t mess with this on Lua!!!' },
  { n:'pausedTimePos', t:'Float', w:'rw', d:'暂停时的歌曲时间位置' },
  { n:'startedCountdown / updateTime / generatedMusic', t:'Bool', w:'rw', d:'私有；倒计时已开始 / 刷新时间文本 / 谱面已生成' },
  { n:'introSoundsSuffix / songName', t:'String', w:'rw', d:'开场音效后缀 / 当前歌曲路径化名称' },
  { n:'dialogueCount / debugNum / diffBotplay', t:'Int / Int / Bool', w:'rw', d:'私有；对话计数 / 调试计数 / 难度 BotPlay' },
  { n:'fixDesyncedStep', t:'Int', w:'rw', d:'失步修正的 Step 偏移' },
  { n:'autoUpdateRPC', t:'Bool', w:'rw', d:'是否自动更新 Discord RPC' },
  { n:'startCallback / endCallback', t:'Void->Void', w:'ro', d:'开场 / 结束回调函数引用（反射不能调用，仅能读/覆盖引用）' },
]},
{ title: '类静态字段（getProperty 取不到，改用 getPropertyFromClass）', note: '静态字段不属于实例。写法：getPropertyFromClass(\'states.PlayState\', \'SONG.player1\')。把实例字段带进类路径也常见：\'instance.boyfriend.x\'。', items: [
  { n:'SONG', t:'SwagSong', w:'rw', d:'当前谱面数据。例：SONG.player1、SONG.bpm、SONG.notes[0].sectionNotes[0][1]' },
  { n:'curStage / stageUI', t:'String', w:'rw', d:'当前舞台名 / 舞台 UI 风格（normal、pixel 等）' },
  { n:'isPixelStage', t:'Bool', w:'ro', d:'是否像素舞台（get, never）' },
  { n:'isStoryMode / storyWeek / storyDifficulty', t:'Bool / Int / Int', w:'rw', d:'故事模式开关 / 周索引 / 难度索引' },
  { n:'storyPlaylist', t:'Array<String>', w:'rw', d:'故事模式歌曲列表' },
  { n:'changedDifficulty / chartingMode / replayMode', t:'Bool', w:'rw', d:'切过难度 / 谱面编辑模式 / 回放模式' },
  { n:'campaignScore / campaignMisses / deathCounter', t:'Int', w:'rw', d:'周目累计分数 / Miss / 死亡次数' },
  { n:'seenCutscene', t:'Bool', w:'rw', d:'是否已看过过场' },
  { n:'daPixelZoom', t:'Float', w:'rw', d:'像素舞台缩放（默认 6）' },
  { n:'startOnTime', t:'Float', w:'rw', d:'从指定时间（毫秒）开始歌曲' },
  { n:'STRUM_X / STRUM_X_MIDDLESCROLL', t:'Float', w:'rw', d:'手台 X 基准（普通 / 中置）' },
  { n:'ratingStuff', t:'Array<Dynamic>', w:'rw', d:'评级阈值表' },
  { n:'instance', t:'PlayState', w:'rw', d:'当前对局实例；类路径里写 instance.xxx 即可访问实例字段' },
]},
{ title: 'Lua / 脚本注册表', items: [
  { n:'variables', t:'Map<String, Dynamic>', w:'rw', d:'setVar / createInstance 写入的全局变量表；单段名可直接作为 getProperty 起点' },
  { n:'modchartSprites', t:'Map<String, ModchartSprite>', w:'rw', d:'makeLuaSprite / makeAnimatedLuaSprite 创建的精灵' },
  { n:'modchartTexts', t:'Map<String, FlxText>', w:'rw', d:'makeLuaText 创建的文本' },
  { n:'modchartTweens', t:'Map<String, FlxTween>', w:'rw', d:'startTween / doTween* 创建的缓动' },
  { n:'modchartTimers', t:'Map<String, FlxTimer>', w:'rw', d:'runTimer 创建的计时器' },
  { n:'modchartSounds', t:'Map<String, FlxSound>', w:'rw', d:'脚本播放的音效对象' },
  { n:'modchartSaves', t:'Map<String, FlxSave>', w:'rw', d:'initSaveData 创建的存档对象' },
  { n:'modchartShader', t:'Map<String, Effect>', w:'rw', d:'着色器效果表' },
  { n:'shaderUpdates', t:'Array<Float->Void>', w:'rw', d:'每帧更新的着色器回调列表' },
  { n:'runtimeShaders', t:'Map<String, Array<String>>', w:'rw', d:'运行时着色器登记表' },
  { n:'luaArray', t:'Array<FunkinLua>', w:'ro', d:'已加载的 Lua 脚本对象（LUA_ALLOWED 时）' },
  { n:'luaDebugGroup', t:'FlxTypedGroup<DebugLuaText>', w:'ro', d:'私有；调试文本对象池' },
  { n:'hscriptArray / hscriptGrp', t:'Array<HScript> / HScriptPack', w:'ro', d:'已加载的 HScript 列表 / 包' },
  { n:'hscriptInitialized / scriptedStrumPositions', t:'Bool / Map<String, Float>', w:'rw', d:'私有；HScript 初始化标记 / 手台自定义位置' },
  { n:'instancesExclude', t:'Array<String>', w:'rw', d:'createInstance 排除名单' },
  { n:'storyDifficultyText / detailsText / detailsPausedText', t:'String', w:'rw', d:'私有；Discord 状态文案' },
]},
{ title: '继承自 MusicBeatState / FlxGroup 的字段', items: [
  { n:'curStep / curBeat', t:'Int', w:'rw', d:'私有；当前 Step / Beat（MusicBeatState 维护）。Lua 里也有同名全局变量，注意区分' },
  { n:'curDecStep / curDecBeat', t:'Float', w:'rw', d:'私有；带小数的 Step / Beat' },
  { n:'curSection / stepsToDo', t:'Int', w:'rw', d:'私有；当前小节索引 / 小节步数' },
  { n:'catchUpRhythmSteps / rhythmStepDiscontinuous', t:'Bool', w:'rw', d:'私有；节奏追赶 / 不连续标记' },
  { n:'controls', t:'Controls', w:'ro', d:'只读 getter，返回 Controls.instance' },
  { n:'stages', t:'Array<BaseStage>', w:'rw', d:'当前舞台脚本对象列表（BaseStage 只读 getter 可反向取 PlayState 字段）' },
  { n:'allowMinorGc', t:'Bool', w:'rw', d:'是否允许小 GC' },
  { n:'members', t:'Array<FlxBasic>', w:'rw', d:'FlxGroup 成员数组（显示/更新顺序）；可用 members[0] 等下标访问' },
  { n:'length', t:'Int', w:'ro', d:'FlxTypedGroup 当前成员数（get_length）' },
  { n:'keysPressed', t:'Array<Int>', w:'rw', d:'私有；已按下的键码记录' },
  { n:'timePassedOnState', t:'Float', w:'ro', d:'静态（MusicBeatState）；本状态已存在的时间' },
]},
];

// ===== 手写目录数据（二）：下钻对象字段 =====
const CHAR_FIELDS = [
  { n:'animOffsets', t:'Map<String, Array<Dynamic>>', w:'rw', d:'动画名 → [x, y] 偏移。需 allowMaps=true：getProperty(\'boyfriend.animOffsets.idle\', true)' },
  { n:'extraData', t:'Map<String, Dynamic>', w:'rw', d:'角色自定义数据。需 allowMaps=true：getProperty(\'dad.extraData.testVar\', true)' },
  { n:'isPlayer', t:'Bool', w:'rw', d:'是否玩家侧角色' },
  { n:'curCharacter', t:'String', w:'rw', d:'当前角色 ID（如 bf、dad、pico-playable）' },
  { n:'holdTimer / heyTimer', t:'Float', w:'rw', d:'长按计时 / hey 动画计时' },
  { n:'specialAnim', t:'Bool', w:'rw', d:'是否正在播放特殊动画' },
  { n:'animationNotes', t:'Array<Dynamic>', w:'rw', d:'按音符数据触发动画的配置' },
  { n:'stunned', t:'Bool', w:'rw', d:'眩晕状态。setProperty(\'boyfriend.stunned\', true) 可让玩家眩晕' },
  { n:'singDuration', t:'Float', w:'rw', d:'唱歌姿势保持时长倍率' },
  { n:'idleSuffix / danceIdle / skipDance', t:'String / Bool / Bool', w:'rw', d:'待机动画后缀 / 用 danceLeft·Right 代替 idle / 跳过待机舞' },
  { n:'healthIcon', t:'String', w:'rw', d:'血条头像图标名' },
  { n:'animationsArray', t:'Array<AnimArray>', w:'rw', d:'动画定义数组；元素结构 {anim, name, fps, loop, indices, offsets}' },
  { n:'positionArray / cameraPosition', t:'Array<Float>', w:'rw', d:'初始位置偏移 [x, y] / 镜头聚焦偏移 [x, y]' },
  { n:'healthColorArray', t:'Array<Int>', w:'rw', d:'血条配色' },
  { n:'missingCharacter', t:'Bool', w:'ro', d:'是否加载失败（用占位角色）' },
  { n:'hasMissAnimations', t:'Bool', w:'rw', d:'是否存在 miss 动画' },
  { n:'vocalsFile / imageFile', t:'String', w:'rw', d:'人声文件名 / 贴图名' },
  { n:'jsonScale / noAntialiasing / originalFlipX', t:'Float / Bool / Bool', w:'rw', d:'JSON 缩放 / 关闭抗锯齿 / 原始 flipX' },
  { n:'editorIsPlayer', t:'Null<Bool>', w:'rw', d:'角色编辑器标记' },
  { n:'danced / danceEveryNumBeats', t:'Bool / Int', w:'rw', d:'当前待机舞步状态 / 每几拍跳一次' },
  { n:'animPaused', t:'Bool', w:'rw', d:'动画是否暂停（get, set 属性）' },
  { n:'isAnimateAtlas / atlas', t:'Bool / FlxAnimate', w:'ro / rw', d:'是否为 FlxAnimate 图集角色（只读）/ 图集动画对象' },
];

const SPRITE_FIELDS = [
  { n:'x / y', t:'Float', w:'rw', d:'位置' },
  { n:'alpha', t:'Float', w:'rw', d:'不透明度 0–1' },
  { n:'angle', t:'Float', w:'rw', d:'旋转角度' },
  { n:'visible / active / exists / alive', t:'Bool', w:'rw', d:'可见 / 参与更新 / 存在 / 存活' },
  { n:'flipX / flipY', t:'Bool', w:'rw', d:'水平 / 垂直翻转' },
  { n:'scale.x / scale.y', t:'Float', w:'rw', d:'缩放（FlxPoint）；也可以 fill / set 方法改，但反射用 scale.x' },
  { n:'offset.x / offset.y', t:'Float', w:'rw', d:'贴图偏移' },
  { n:'origin.x / origin.y', t:'Float', w:'rw', d:'旋转 / 缩放原点' },
  { n:'scrollFactor.x / scrollFactor.y', t:'Float', w:'rw', d:'视差滚动系数（HUD 对象一般为 0）' },
  { n:'color', t:'FlxColor (Int)', w:'rw', d:'颜色染色' },
  { n:'colorTransform.*', t:'Float', w:'rw', d:'redOffset / greenOffset / blueOffset / redMultiplier / greenMultiplier / blueMultiplier 等' },
  { n:'antialiasing / blend / shader', t:'Bool / BlendMode / FlxShader', w:'rw', d:'抗锯齿 / 混合模式 / 着色器' },
  { n:'animation.curAnim.name', t:'String', w:'rw', d:'当前动画名（未播放时 curAnim 可能为 null）' },
  { n:'animation.curAnim.curFrame', t:'Int', w:'rw', d:'当前动画帧索引' },
  { n:'animation.curAnim.finished / loop / delay', t:'Bool / Bool / Float', w:'ro / rw / rw', d:'当前动画是否播完 / 是否循环 / 帧间隔（秒）' },
  { n:'animation.paused / animation.frameIndex', t:'Bool / Int', w:'rw', d:'动画控制器暂停 / 当前帧索引' },
  { n:'frameWidth / frameHeight / numFrames', t:'Int', w:'rw / ro', d:'单帧宽高 / 总帧数' },
  { n:'width / height', t:'Float', w:'rw', d:'显示宽高（依赖 scale / frameSize）' },
  { n:'cameras', t:'Array<FlxCamera>', w:'rw', d:'渲染该对象使用的镜头数组' },
  { n:'velocity.x / acceleration.x / maxVelocity.x / drag.x', t:'Float', w:'rw', d:'物理运动参数（y 轴对称）' },
  { n:'immovable / moves / mass / facing', t:'Bool / Bool / Float / Int', w:'rw', d:'物理属性' },
  { n:'graphic / frames / frame', t:'FlxGraphic / FlxFramesCollection / FlxFrame', w:'rw', d:'贴图 / 帧集合 / 当前帧' },
  { n:'updateHitbox 等方法', t:'Function', w:'ro', d:'方法不是数据：getProperty 只能拿到函数引用，调用请用 callMethod' },
];

const NOTE_FIELDS = [
  { n:'strumTime', t:'Float', w:'rw', d:'音符应被击中的时间（毫秒）' },
  { n:'noteData', t:'Int', w:'rw', d:'轨道 / 箭头编号（多键下是 mania 轨编号）' },
  { n:'mustPress', t:'Bool', w:'rw', d:'是否属于玩家（否则为对手）' },
  { n:'canBeHit / tooLate / wasGoodHit / missed', t:'Bool', w:'rw', d:'可命中 / 已太晚 / 已命中 / 已 Miss' },
  { n:'ignoreNote / hitByOpponent / noteWasHit', t:'Bool', w:'rw', d:'忽略此音符 / 被对手击中 / 已被击中' },
  { n:'blockHit / missHealth / hitHealth', t:'Bool / Float / Float', w:'rw', d:'阻断命中 / Miss 扣血 / 命中回血' },
  { n:'prevNote / nextNote / parent / tail', t:'Note / Note / Note / Array<Note>', w:'rw', d:'相邻音符 / 父音符 / 长条子音符列表' },
  { n:'spawned / isSustainNote / canHold / sustainLength', t:'Bool / Bool / Bool / Float', w:'rw', d:'已生成 / 是否长条 / 可按住 / 长条长度' },
  { n:'killTail', t:'Bool', w:'rw', d:'是否销毁整条长条' },
  { n:'noteType', t:'String', w:'rw', d:'音符类型（default, alt 等；setter 存在）' },
  { n:'eventName / eventLength / eventVal1 / eventVal2', t:'String / Int / String / String', w:'rw', d:'音符上挂载的事件数据' },
  { n:'extraData', t:'Map<String, Dynamic>', w:'rw', d:'音符自定义数据。需 allowMaps：getPropertyFromGroup(\'unspawnNotes\', 0, \'extraData.testVar\', true)' },
  { n:'animSuffix / gfNote', t:'String / Bool', w:'rw', d:'动画后缀 / 是否 gf 音符' },
  { n:'earlyHitMult / lateHitMult / lowPriority', t:'Float / Float / Bool', w:'rw', d:'早按窗口倍率 / 晚按窗口倍率 / 低优先级' },
  { n:'trackedScale / offsetX / offsetY / offsetAngle', t:'Float', w:'rw', d:'缩放跟踪 / 位置与角度偏移' },
  { n:'multAlpha / multSpeed', t:'Float', w:'rw', d:'透明度倍率 / 速度倍率' },
  { n:'copyX / copyY / copyAngle / copyAlpha', t:'Bool', w:'rw', d:'是否跟随手台的位置 / 角度 / 透明度' },
  { n:'rating / ratingMod / ratingDisabled', t:'String / Float / Bool', w:'rw', d:'评级名 / 评级修正 / 禁用评级' },
  { n:'texture / noteSplashTexture / noteSplashData', t:'String / String / NoteSplashData', w:'rw', d:'贴图名 / 溅射贴图 / 溅射配置' },
  { n:'noAnimation / noMissAnimation / hitCausesMiss', t:'Bool', w:'rw', d:'不播动画 / 无 Miss 动画 / 命中致 Miss' },
  { n:'distance / hitsound / hitsoundDisabled / hitsoundChartEditor', t:'Float / String / Bool / Bool', w:'rw', d:'距离参数 / 打击音 / 禁用打击音 / 编辑器打击音' },
  { n:'noteSplashBrt / noteSplashSat / noteSplashHue', t:'Float', w:'rw', d:'溅射亮度 / 饱和度 / 色相' },
  { n:'rgbShader / colorSwap', t:'RGBShaderReference / ColorSwap', w:'rw', d:'RGB 着色器引用 / 改色对象' },
  { n:'inEditor', t:'Bool', w:'rw', d:'编辑器中标记（避免特效）' },
  { n:'静态：SUSTAIN_SIZE / swagWidth / swagWidthUnscaled', t:'Int / Float / Float', w:'rw', d:'静态（用 FromClass）：长条尺寸 / 手台宽度 / 原始手台宽度 160' },
  { n:'静态：colArray / defaultNoteSkin / defaultNoteTypes', t:'Array / String / Array', w:'rw', d:'静态：颜色名数组 / 默认皮肤 / 默认类型列表' },
  { n:'静态：globalRgbShaders / loadedNote', t:'Array / Map', w:'rw', d:'静态：RGB 调色板 / 已加载音符贴图缓存' },
];

const STRUM_FIELDS = [
  { n:'noteData', t:'Int', w:'rw', d:'私有；该手台对应的轨道编号' },
  { n:'player', t:'Int', w:'rw', d:'0=对手，1=玩家（部分逻辑使用）' },
  { n:'resetAnim / direction / downScroll / sustainReduce', t:'Float / Float / Bool / Bool', w:'rw', d:'重置动画计时 / 滚动方向 / 下滚 / 长条缩短' },
  { n:'trackedScale / useRGBShader', t:'Float / Bool', w:'rw', d:'缩放跟踪 / 使用 RGB 着色器' },
  { n:'texture / rgbShader / colorSwap', t:'String / RGBShaderReference / ColorSwap', w:'rw', d:'贴图名 / RGB 着色器 / 改色对象' },
  { n:'background / keyText / keyCodes', t:'FlxSprite / FlxText / Array<Int>', w:'rw', d:'按键背景 / 键名文本 / 键码数组' },
  { n:'keystart1Timer / keystart2Timer / keytween1~3', t:'FlxTimer / FlxTimer / FlxTween', w:'rw', d:'按键提示动画相关引用' },
  { n:'静态：minBoundaryOpponent / maxBoundaryOpponent', t:'FlxPoint', w:'rw', d:'静态（用 FromClass）：对手手台边界点' },
];

const OTHER_OBJECTS = [
  { title:'FlxCamera（camGame / camHUD / camOther…）', items:[
    { n:'zoom', t:'Float', w:'rw', d:'镜头缩放（例：setProperty(\'camGame.zoom\', 1.2)）' },
    { n:'scroll.x / scroll.y', t:'Float', w:'rw', d:'镜头滚动位置' },
    { n:'offset.x / offset.y', t:'Float', w:'rw', d:'镜头偏移' },
    { n:'target', t:'FlxObject', w:'rw', d:'镜头跟随目标（可改 target.x / target.y）' },
    { n:'x / y / width / height', t:'Float / Int', w:'rw', d:'视口位置与尺寸' },
    { n:'angle / alpha / visible', t:'Float / Float / Bool', w:'rw', d:'旋转 / 不透明度 / 是否渲染' },
    { n:'bgColor', t:'FlxColor', w:'rw', d:'背景色（bgColor.alpha 常被设为 0 做透明 HUD）' },
    { n:'followLerp', t:'Float', w:'rw', d:'跟随平滑系数' },
    { n:'bounds', t:'FlxRect', w:'rw', d:'镜头活动边界（minX 等）' },
  ]},
  { title:'FlxSound（inst / vocals / 音效）', items:[
    { n:'time', t:'Float', w:'rw', d:'当前播放位置（毫秒）' },
    { n:'volume / pitch', t:'Float', w:'rw', d:'音量 / 音高（速率）' },
    { n:'length', t:'Float', w:'ro', d:'音频总时长（毫秒）' },
    { n:'playing / paused', t:'Bool', w:'ro', d:'是否在播放 / 暂停' },
    { n:'looped / mute', t:'Bool', w:'rw', d:'是否循环 / 静音' },
    { n:'fadeTween', t:'FlxTween', w:'rw', d:'当前淡入淡出缓动' },
  ]},
  { title:'FlxText（Lua 文本 / scoreTxt / botplayTxt…）', items:[
    { n:'text', t:'String', w:'rw', d:'文本内容' },
    { n:'size', t:'Int', w:'rw', d:'字号' },
    { n:'color / borderColor / borderSize / borderStyle', t:'FlxColor / FlxColor / Float / Enum', w:'rw', d:'文字颜色 / 描边色 / 描边宽度 / 描边样式' },
    { n:'alignment / font / wordWrap', t:'Enum / String / Bool', w:'rw', d:'对齐 / 字体路径 / 自动换行' },
    { n:'x / y / width / height / alpha / visible', t:'Float / Bool', w:'rw', d:'其余继承自 FlxSprite 的显示字段' },
  ]},
  { title:'Bar（healthBar / timeBar）', items:[
    { n:'percent', t:'Float', w:'rw', d:'当前百分比（setter 会刷新左右条）' },
    { n:'valueFunction', t:'Void->Float', w:'rw', d:'每帧取值函数（例如 health 条返回 PlayState.health）' },
    { n:'bounds', t:'Dynamic {min,max}', w:'rw', d:'取值范围映射' },
    { n:'leftToRight / enabled', t:'Bool', w:'rw', d:'方向 / 是否启用' },
    { n:'barWidth / barHeight / barCenter / barOffset', t:'Int / Int / Float / FlxPoint', w:'rw / ro', d:'尺寸、中心与偏移' },
    { n:'leftBar / rightBar / bg', t:'FlxSprite', w:'rw', d:'左右条与背景贴图' },
  ]},
  { title:'HealthIcon（iconP1 / iconP2）', items:[
    { n:'iconKey', t:'String', w:'rw', d:'头像图标键' },
    { n:'autoAdjustOffset', t:'Bool', w:'rw', d:'自动调整偏移' },
    { n:'sprTracker', t:'FlxSprite', w:'rw', d:'跟随的屏幕对象' },
  ]},
  { title:'TimingSystem（PlayState.timing）', items:[
    { n:'isPlaying / tickEnabled', t:'Bool', w:'rw', d:'是否运行 / 是否对外输出' },
    { n:'ratePrimary / rateSecondary', t:'Float', w:'rw', d:'主速率 / 次速率' },
  ]},
  { title:'GameOverSubstate（死亡后 getTargetInstance() 切到这里）', items:[
    { n:'boyfriend', t:'Character', w:'rw', d:'死亡角色（默认 bf-dead）' },
    { n:'overlay / overlayConfirmOffsets', t:'FlxSprite / FlxPoint', w:'rw', d:'死亡遮罩 / 确认按钮偏移' },
    { n:'stagePostfix', t:'String', w:'rw', d:'舞台名后缀' },
    { n:'moveCamera / startedDeath / playingDeathSound / isEnding', t:'Bool', w:'rw', d:'镜头移动 / 开始死亡 / 播死亡音 / 正在结束' },
    { n:'camFollow', t:'FlxObject', w:'rw', d:'私有；死亡镜头跟随对象' },
    { n:'静态：instance / characterName / deathSoundName / loopSoundName / endSoundName / deathDelay', t:'/ String / String / String / String / Float', w:'rw', d:'用 getPropertyFromClass(\'substates.GameOverSubstate\', ...) 访问' },
  ]},
];

const SONG_DOC = {
  song:[
    { n:'song / bpm / speed', t:'String / Float / Float', w:'rw', d:'歌名 / BPM / 音符流速' },
    { n:'player1 / player2 / gfVersion', t:'String', w:'rw', d:'玩家角色 / 对手角色 / 女友版本' },
    { n:'stage', t:'String', w:'rw', d:'舞台名' },
    { n:'notes', t:'Array<SwagSection>', w:'rw', d:'小节数组；用下标：SONG.notes[0].sectionNotes' },
    { n:'events', t:'Array<Dynamic>', w:'rw', d:'全局事件数组' },
    { n:'needsVoices / format / offset', t:'Bool / String / Float', w:'rw', d:'需要人声 / 谱面格式 / 偏移' },
    { n:'mania / keyCount / mapper / musican', t:'Int / Int / String / String', w:'rw', d:'键数 / 轨道数 / 谱师 / 作曲' },
    { n:'gameOverChar / gameOverSound / gameOverLoop / gameOverEnd', t:'String', w:'rw', d:'GameOver 角色 / 音效 / 循环 / 结束音' },
    { n:'arrowSkin / splashSkin / disableNoteRGB', t:'String / String / Bool', w:'rw', d:'箭头皮肤 / 溅射皮肤 / 禁用音符 RGB' },
    { n:'SwagSection：sectionNotes', t:'Array<Array<Dynamic>>', w:'rw', d:'小节音符 [[时间, 轨, 长条…]…]；例：SONG.notes[0].sectionNotes[0][1]' },
    { n:'SwagSection：sectionBeats / mustHitSection', t:'Float / Bool', w:'rw', d:'小节拍数 / 是否玩家小节' },
    { n:'SwagSection：gfSection / bpm / changeBPM / altAnim', t:'Bool / Float / Bool / Bool', w:'rw', d:'女友小节 / 小节 BPM / 变 BPM / 替代动画' },
    { n:'EventNote：strumTime / event / value1 / value2', t:'Float / String / String / String', w:'rw', d:'PlayState.eventNotes 元素结构' },
  ]
};

// ===== 类级（getPropertyFromClass / setPropertyFromClass）常用目标 =====
const CLASS_STATICS = [
  { cls:'flixel.FlxG', alias:'—（真实类名）', note:'全局入口。静态字段可直接读，再沿对象继续下钻；带 Setter 的属性赋值会走 setter。', items:[
    { n:'width / height', t:'Int', w:'rw', d:'游戏逻辑宽高（默认 1280×720）' },
    { n:'state', t:'FlxState', w:'rw', d:'当前状态（游戏中即 PlayState）' },
    { n:'camera', t:'FlxCamera', w:'rw', d:'默认相机（即 camGame）' },
    { n:'cameras.list', t:'Array<FlxCamera>', w:'rw', d:'全部相机列表；cameras.list[1].zoom 可访问第二个相机' },
    { n:'sound.music', t:'FlxSound', w:'rw', d:'当前背景音乐；sound.music.time / volume / pitch / playing' },
    { n:'sound.volume', t:'Float', w:'rw', d:'全局音量' },
    { n:'keys.pressed / keys.justPressed / keys.justReleased', t:'FlxKeyManager', w:'rw', d:'键盘状态；如 keys.pressed.A、keys.justPressed.SPACE' },
    { n:'mouse.x / mouse.y / mouse.pressed', t:'Float / Bool', w:'rw', d:'鼠标位置与按键' },
    { n:'save.data', t:'Dynamic', w:'rw', d:'FlxSave 存档数据（按路径下钻，如 save.data.xxx）' },
    { n:'stage', t:'openfl.display.Stage', w:'rw', d:'原生舞台，可读 stageWidth / stageHeight 等' },
    { n:'fullscreen', t:'Bool', w:'rw', d:'全屏开关' },
    { n:'autoPause', t:'Bool', w:'rw', d:'失焦自动暂停' },
    { n:'gamepads', t:'FlxGamepadManager', w:'rw', d:'手柄管理器' },
    { n:'log', t:'FlxLog', w:'ro', d:'日志对象（方法不能直接调，仅读字段）' },
  ]},
  { cls:'backend.ClientPrefs（真实：general.backend.ClientPrefs）', alias:'ClientPrefs / PlayerSettings', note:'专门适配：变量名不含 data. 时自动补 data. 前缀；旧名 noteSplashes 自动映射到 data.showSplash。', items:[
    { n:'downScroll', t:'Bool', w:'rw', d:'例：getPropertyFromClass(\'backend.ClientPrefs\', \'data.downScroll\') 或简写 \'downScroll\' 都行' },
    { n:'（全部 SaveVariables 字段）', t:'—', w:'rw', d:'139 个设置字段见本页下方「ClientPrefs.data 字段全表」；必须经 data. 访问' },
    { n:'data.gameplaySettings', t:'Map<String, Dynamic>', w:'rw', d:'玩法参数 Map，读取需 allowMaps=true：getPropertyFromClass(\'backend.ClientPrefs\',\'data.gameplaySettings.scrollspeed\',true)' },
    { n:'静态键位表 keyBinds / gamepadBinds / modsData', t:'Map', w:'ro', d:'因自动补 data. 前缀，这三张静态 Map 用 FromClass 取不到（会变成 data.keyBinds → nil）' },
  ]},
  { cls:'backend.Conductor（真实：general.backend.Conductor）', alias:'Conductor', items:[
    { n:'bpm', t:'Float', w:'care', d:'BPM（带 setter，正常赋值会重算 crochet / stepCrochet）' },
    { n:'crochet / stepCrochet', t:'Float', w:'rw', d:'每拍 / 每步毫秒数' },
    { n:'songPosition', t:'Float', w:'rw', d:'当前歌曲位置（毫秒）' },
    { n:'offset / safeZoneOffset', t:'Float', w:'rw', d:'全局偏移 / 安全判定窗口' },
    { n:'bpmChangeMap', t:'Array<BPMChangeEvent>', w:'rw', d:'变速表；元素 {stepTime, songTime, bpm, stepCrochet}' },
  ]},
  { cls:'objects.Note（真实：games.objects.Note）', alias:'Note', items:[
    { n:'swagWidth / swagWidthUnscaled', t:'Float', w:'rw', d:'手台宽度 / 原始宽度 160' },
    { n:'SUSTAIN_SIZE', t:'Int', w:'rw', d:'长条尺寸（默认 44）' },
    { n:'colArray', t:'Array<String>', w:'rw', d:'颜色名 [purple, blue, green, red]' },
    { n:'defaultNoteSkin / defaultNoteTypes', t:'String / Array', w:'rw', d:'默认皮肤 / 默认类型列表' },
    { n:'loadedNote / globalRgbShaders', t:'Map / Array', w:'rw', d:'已加载音符缓存 / 全局 RGB 调色板' },
  ]},
  { cls:'objects.StrumNote（真实：games.objects.StrumNote）', alias:'StrumNote', items:[
    { n:'minBoundaryOpponent / maxBoundaryOpponent', t:'FlxPoint', w:'rw', d:'对手手台边界点（x / y）' },
  ]},
  { cls:'backend.MusicBeatState（真实：general.backend.MusicBeatState）', alias:'MusicBeatState', items:[
    { n:'instance', t:'MusicBeatState', w:'rw', d:'当前状态实例' },
    { n:'timePassedOnState', t:'Float', w:'rw', d:'本状态经过的时间' },
  ]},
  { cls:'backend.Controls / Controls.instance', alias:'Controls', items:[
    { n:'instance', t:'Controls', w:'ro', d:'输入控制单例；下钻如 instance.keyboardScheme 等' },
  ]},
  { cls:'games.backend.ExtraKeysHandler（无别名，用真实类名）', alias:'—', items:[
    { n:'instance', t:'ExtraKeysHandler', w:'ro', d:'多键数据入口；instance.data.keys / pixelScales 等（需要多键信息时用）' },
  ]},
  { cls:'backend.Difficulty（真实：games.backend.Difficulty）', alias:'Difficulty', items:[
    { n:'list / defaultList', t:'Array<String>', w:'rw', d:'全部难度名 / 默认难度名' },
  ]},
  { cls:'backend.WeekData（真实：games.backend.WeekData）', alias:'WeekData', items:[
    { n:'weeksList', t:'Array<String>', w:'rw', d:'周目列表' },
    { n:'weeksLoaded', t:'Map<String, WeekData>', w:'rw', d:'已加载的周目数据（需 allowMaps）' },
  ]},
  { cls:'backend.Highscore（真实：games.backend.Highscore）', alias:'Highscore', items:[
    { n:'weekScores / songPlayCount', t:'Map<String, Int>', w:'rw', d:'周目总分 / 歌曲游玩次数（需 allowMaps）' },
    { n:'songKeyHit / songDetails', t:'Map<String, …>', w:'rw', d:'各曲判定统计 / 详细信息（需 allowMaps）' },
  ]},
  { cls:'backend.Mods（真实：general.backend.Mods）', alias:'Mods', items:[
    { n:'currentModDirectory', t:'String', w:'rw', d:'当前 Mod 目录名' },
    { n:'ignoreModFolders', t:'Array<String>', w:'rw', d:'忽略的文件夹名' },
    { n:'updatedOnState', t:'Bool', w:'rw', d:'状态切换时已更新标记' },
  ]},
  { cls:'backend.StageData / backend.Song / backend.CoolUtil / backend.Paths', alias:'同名（0.6.3 风格）', items:[
    { n:'StageData.forceNextDirectory', t:'String', w:'rw', d:'强制下一舞台目录' },
    { n:'StageData.reservedNames', t:'Array<String>', w:'rw', d:'保留对象名 [gf, gfGroup, dad, dadGroup, boyfriend, boyfriendGroup]' },
    { n:'其余', t:'—', w:'ro', d:'多为静态函数（getStageFile、formatToSongPath、colorFromString…），反射读不到函数结果，请换用对应 Lua API 或 callMethodFromClass' },
  ]},
  { cls:'states.PlayState（真实：games.PlayState）', alias:'PlayState（0.6.3 风格）', items:[
    { n:'SONG / curStage / stageUI / isStoryMode / storyWeek / storyPlaylist / storyDifficulty', t:'见 PlayState 静态表', w:'rw', d:'本仓库最常用的类级目标；配合 instance.xxx 可访问实例字段' },
  ]},
  { cls:'openfl.Lib', alias:'—', items:[
    { n:'application.window', t:'Window', w:'rw', d:'原生窗口（width / height / title…）' },
    { n:'current', t:'DisplayObject', w:'rw', d:'根显示对象（current.stage 等）' },
  ]},
];
// ===== 供搜索索引与页面渲染共用的表（保证 data-eid 一致） =====
const MODCHART_FIELDS = [
  { n:'animOffsets', t:'Map<String, Array<Float>>', w:'rw', d:'ModchartSprite 自带：动画名 → [x, y] 偏移；需 allowMaps' },
  { n:'imageName', t:'String', w:'ro', d:'ModchartSprite / ModchartAnimateSprite 记录的贴图名（用于标签校验）' },
  { n:'animOffsets（ModchartAnimateSprite）', t:'Map<String, Array<Float>>', w:'rw', d:'FlxAnimate 版本的动画偏移表，同样需要 allowMaps' },
  { n:'anim（FlxAnimate）', t:'FlxAnimateController', w:'rw', d:'FlxAnimate 角色用 anim 而不是 animation 控制器' },
  { n:'其余字段', t:'FlxSprite / FlxText 通用', w:'rw', d:'见上方 FlxSprite 通用字段 / FlxText 字段' },
];
const GROUP_LIST = [
  ['playerStrums', 'FlxTypedGroup<StrumNote>', 'StrumNote', '玩家手台（4K 为 4 个；索引 0 左、1 下、2 上、3 右，对应 Lua 侧常见顺序）', "getPropertyFromGroup('playerStrums', 1, 'animation.curAnim.name')"],
  ['opponentStrums', 'FlxTypedGroup<StrumNote>', 'StrumNote', '对手手台', "setPropertyFromGroup('opponentStrums', 0, 'visible', false)"],
  ['strumLineNotes', 'FlxTypedGroup<StrumNote>', 'StrumNote', '全部手台（对手 + 玩家连续排列）', "getPropertyFromGroup('strumLineNotes', i, 'x')"],
  ['notes', 'FlxTypedGroup<Note>', 'Note', '当前在场的音符（顺序随生成 / 回收变化，用 length 限定循环）', "getPropertyFromGroup('notes', i, 'strumTime')"],
  ['grpNoteSplashes', 'FlxTypedGroup<NoteSplash>', 'NoteSplash', '音符溅射对象池（字段见 NoteSplash 子对象）', "getPropertyFromGroup('grpNoteSplashes', 0, 'animation.curAnim.name')"],
  ['sustainLayer / tapLayer', 'FlxTypedGroup<Note>', 'Note', '长条层 / 单点音符显示层', "getPropertyFromGroup('tapLayer', 0, 'alpha')"],
  ['unspawnNotes', 'Array<Note>', 'Note', '尚未生成的音符队列；提前改属性、读 extraData 的主战场', "getPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true)"],
  ['tempNotes', 'Array<Note>', 'Note', '临时音符缓存', "getPropertyFromGroup('tempNotes', 0, 'noteType')"],
  ['killNotes', 'Array<Note>', 'Note', '待销毁音符队列', "getPropertyFromGroup('killNotes', 0, 'strumTime')"],
  ['eventNotes', 'Array<EventNote>', 'EventNote 结构体', '事件列表，成员字段 strumTime / event / value1 / value2', "getPropertyFromGroup('eventNotes', 0, 'value1')"],
  ['boyfriendGroup / dadGroup / gfGroup', 'FlxSpriteGroup（FlxTypedGroup）', 'FlxSprite（角色）', '角色显示容器；成员通常是角色本体', "getPropertyFromGroup('dadGroup', 0, 'alpha')"],
  ['comboGroup / uiGroup', 'FlxSpriteGroup', 'FlxSprite', '连击 / 评分数字组与 HUD 组合容器', "getPropertyFromGroup('comboGroup', 0, 'visible')"],
  ['noteGroup', 'FlxTypedGroup<FlxBasic>', 'FlxBasic', '音符显示层容器', "getPropertyFromGroup('noteGroup', 0, 'alpha')"],
  ['members', 'Array<FlxBasic>（继承）', 'FlxBasic', 'PlayState 自身（FlxGroup）的成员数组，索引即更新 / 绘制顺序', "getPropertyFromGroup('members', 0, 'visible')"],
  ['stages', 'Array<BaseStage>（继承）', 'BaseStage', '舞台脚本对象列表', "getPropertyFromGroup('stages', 0, 'curBeat')"],
  ['modchartSprites / modchartTexts / variables', 'Map<String, …>', '—', 'Map 不是数组，不能交给 FromGroup；请用 getProperty(\'tag.xxx\') 或 getProperty(\'modchartSprites\', …) 配合 allowMaps', '—'],
];

// ===== 写法配方（搜索索引与页面共用） =====
const RECIPES = [
  ['读玩家坐标', "getProperty('boyfriend.x')", '死亡后想继续读对局角色，加 this. 前缀：getProperty(\'this.boyfriend.x\')'],
  ['改角色位置 / 缩放 / 透明度', "setProperty('dad.x', 100)\nsetProperty('boyfriend.scale.x', 1.2)", '等比缩放需同时写 scale.x 与 scale.y'],
  ['让玩家眩晕（Stun）', "setProperty('boyfriend.stunned', true)", '官方示例同款'],
  ['改待机动画偏移', "setProperty('boyfriend.animOffsets.idle', {-200, 100}, true)", 'Map 写入必须 allowMaps=true'],
  ['读 / 改角色自定义数据', "getProperty('dad.extraData.testVar', true)", '写：setProperty(\'dad.extraData.testVar\', 1, true)'],
  ['强制改某个方向的唱歌动画名', "setProperty('singAnimations[3]', 'singLEFT')", '下标路径，数组下标从 0 开始'],
  ['读角色当前动画名', "getProperty('boyfriend.animation.curAnim.name')", '未播放动画时 curAnim 为 null，结果可能是 nil'],
  ['暂停 / 继续角色动画', "setProperty('boyfriend.animation.paused', true)", '也可用属性 boyfriend.animPaused'],
  ['隐藏玩家「上」音符', "setPropertyFromGroup('playerStrums', 2, 'visible', false)", '4K 索引：0 左 / 1 下 / 2 上 / 3 右'],
  ['移动玩家第 1 个手台', "setPropertyFromGroup('playerStrums', 0, 'x', 100)", ''],
  ['读玩家「下」音符动画', "getPropertyFromGroup('playerStrums', 1, 'animation.curAnim.name')", '官方示例同款'],
  ['读在场音符数量', "getProperty('notes.length')", 'FlxTypedGroup 的 length getter；数组同理'],
  ['读第 i 个在场音符的时间 / 类型', "getPropertyFromGroup('notes', i, 'strumTime')\ngetPropertyFromGroup('notes', i, 'noteType')", 'i 取 0 … notes.length-1'],
  ['提前改未生成音符的 extraData', "setPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true, true)", '第 5 个参数才是 allowMaps'],
  ['读事件值', "getPropertyFromGroup('eventNotes', 0, 'value1')", '成员字段：strumTime / event / value1 / value2'],
  ['改血量', "setProperty('health', 0.5)", '走 setter，血条与头像动画同步刷新'],
  ['清零分数 / Miss', "setProperty('songScore', 0)\nsetProperty('songMisses', 0)", 'HUD 文本在下一帧 update 自动刷新'],
  ['改音符流速', "setProperty('songSpeed', 2.0)", 'setter 会按比例缩放已生成与未生成音符的长条'],
  ['改歌曲播放速率', "setProperty('playbackRate', 0.8)", 'setter 同步改 pitch 并缩放音符'],
  ['改主镜头缩放', "setProperty('camGame.zoom', 1.2)", 'HUD 镜头：setProperty(\'camHUD.zoom\', 1.0)'],
  ['隐藏分数文本 / 血条', "setProperty('scoreTxt.visible', false)\nsetProperty('healthBar.visible', false)", 'Bar 继承 FlxSpriteGroup，同样有 visible / alpha'],
  ['改主音乐音量 / 全局音量', "setProperty('inst.volume', 0.5)\nsetPropertyFromClass('flixel.FlxG', 'sound.volume', 0.5)", ''],
  ['读取歌名 / 玩家角色名', "getPropertyFromClass('states.PlayState', 'SONG.song')\ngetPropertyFromClass('states.PlayState', 'SONG.player1')", 'SONG 是静态字段，只能走类级反射'],
  ['强制把玩家角色设为 pico-playable', "setPropertyFromClass('states.PlayState', 'SONG.player1', 'pico-playable')", '官方示例同款；只改谱面数据，重开 / 重载才换角色'],
  ['读 / 改谱面 BPM 与流速字段', "getPropertyFromClass('states.PlayState', 'SONG.bpm')\nsetPropertyFromClass('states.PlayState', 'SONG.speed', 2.0)", '运行时实际流速字段是 songSpeed'],
  ['读谱面第一个音符的轨道编号', "getPropertyFromClass('states.PlayState', 'SONG.notes[0].sectionNotes[0][1]')", '类级反射路径支持 [下标]'],
  ['改设置（下滚 / 幽灵点击…）', "setPropertyFromClass('backend.ClientPrefs', 'downScroll', true)", '自动补 data.；等价于 \'data.downScroll\''],
  ['旧 Psych 设置名 noteSplashes', "getPropertyFromClass('backend.ClientPrefs', 'noteSplashes')", '自动映射到 data.showSplash'],
  ['借类读实例字段', "getPropertyFromClass('states.PlayState', 'instance.boyfriend.x')", '死亡切换时比 getProperty(\'boyfriend.x\') 更稳'],
  ['改 BPM', "setPropertyFromClass('backend.Conductor', 'bpm', 150)", '带 setter；担心未联动时把 crochet / stepCrochet 一起写'],
  ['读当前 Step / Beat', "getProperty('curStep')\ngetProperty('curBeat')", 'MusicBeatState 私有字段；Lua 里也有同名全局变量'],
  ['死亡界面读死亡角色动画', "getProperty('boyfriend.animation.curAnim.name')", '死亡后目标自动切到 GameOverSubstate，boyfriend 为 bf-dead'],
  ['读键盘按键状态', "getPropertyFromClass('flixel.FlxG', 'keys.pressed.A')", '或 keys.justPressed.SPACE 等'],
  ['调方法（反射本身不能调用函数）', "callMethod('boyfriend.playAnim', {'idle', true})", '配套工具，见「限制与坑」页'],
];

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
