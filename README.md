# 直播间小助手

抖音直播间油猴脚本：梗库、弹幕交互、截图配文、福袋辅助、快捷键与观看设置。

**[安装通用版油猴脚本](https://github.com/rowanjove/Douyin-Live-Helper/releases/latest/download/Douyin-Live-Helper.user.js)**

先安装 Tampermonkey，打开上面的链接并确认安装。停用原来的单房间脚本，刷新直播间即可。通用版只识别纯数字房号，换房会切换设置、停止上一房间的定时任务，不需要再运行 BAT。收藏、快捷键及截图设置按房号隔离，同一浏览器同一房号沿用原有配置。安装前请阅读权限与功能说明。

非数字房号或希望限定单个房间时，可从 [Releases](https://github.com/rowanjove/Douyin-Live-Helper/releases/latest) 下载 ZIP 工具包。

## 功能

- **梗库**：内置 30 条常见梗，支持搜索、收藏、星标和 TXT 导入导出。
- **弹幕交互**：快捷发送、快捷键、弹幕悬停操作、关键词过滤与重复弹幕折叠。
- **截图配文**：选择截图区域，添加文字，保存或复制截图。
- **福袋辅助**：识别福袋信息、显示倒计时，按设置捕捉口令与预约发送。
- **观看设置**：画质记忆、干扰精简、粉丝状态显示。
- **配置管理**：配置备份、恢复及声明式 JSON 插件，设置按直播间分别保存。

## 界面截图

以下为本版本在离线测试页面中的实际界面截图，示例房间号仅用于展示。

| 梗库主面板 | 福袋与过滤设置 |
| --- | --- |
| ![梗库主面板](docs/screenshots/main-panel.png) | ![福袋与过滤设置](docs/screenshots/lottery-settings.png) |

| 小窗截图设置 | 窄屏界面 |
| --- | --- |
| ![小窗截图设置](docs/screenshots/capture-settings.png) | ![窄屏界面](docs/screenshots/narrow-panel.png) |

## 可选的单房间版生成步骤

1. 完整解压下载的 ZIP 文件。
2. 在浏览器中打开目标直播间，复制地址栏中的完整网址。
3. 双击 **生成直播间脚本.bat**，粘贴网址后按回车。
4. 工具会将新的 `.user.js` 文件保存到 **已生成脚本** 文件夹。
5. 打开生成的文件，复制全部内容。在油猴（Tampermonkey）管理面板中“添加新脚本”，替换默认内容并保存。
6. 刷新目标直播间，点击蓝色气泡图标打开小助手。

请导入“已生成脚本”内的文件。`.template.user.js` 是生成工具使用的模板，无需直接安装。

## 地址怎么填

以碳眠无郎直播间为例，粘贴完整网址：

```text
https://live.douyin.com/913594635641
```

用于其他直播间时，进入对方的网页版直播间，复制地址栏中的网址即可。无需填写主播名，也不要只粘贴房间号。

- 支持 `https://live.douyin.com/房间号`，末尾斜杠、查询参数和片段会自动处理。
- 手机分享短链接请先在浏览器中打开实际直播间，再复制地址栏网址。
- 不支持直接粘贴分享文案、个人主页或首页地址。
- 输入错误可重新填写，输入 `Q` 后回车退出。

## 使用提示

每份脚本在对应的直播间生效。重新生成后，需要将新文件导入油猴并刷新页面；同一直播间只启用一份小助手，避免重复运行。

生成工具不会联网核验房间是否存在或开播。部分功能依赖平台页面和播放器结构，实际效果以目标直播间为准。福袋自动发送默认关闭，可在设置中自行开启。

## 运行环境

- 生成工具：Windows 自带 PowerShell 5.1，无需 Node.js、Python 或管理员权限。
- 浏览器：安装油猴（Tampermonkey），使用抖音桌面网页版直播间。
- 请将 BAT、`generate.ps1` 和 `直播间小助手.template.user.js` 保存在同一文件夹。

| 文件 | 用途 |
| --- | --- |
| `生成直播间脚本.bat` | 双击生成脚本 |
| `generate.ps1` | 地址填写与文件生成 |
| `直播间小助手.template.user.js` | 脚本模板 |
| `已生成脚本/` | 保存生成的脚本 |

也可在 PowerShell 中运行：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\generate.ps1" -RoomUrl "https://live.douyin.com/913594635641"
```

## 开源许可

[Apache-2.0](LICENSE)。许可声明见 [NOTICE](NOTICE) 与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
