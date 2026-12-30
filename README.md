# 拾光 · 浏览器小工具

**在线入口：** https://ye-tu-cang-lu.github.io/shiguang/

拾光收集了一组轻量的浏览器工具。无需安装客户端，打开对应网页即可使用。

## 工具

| 工具 | 地址 | 用途 |
| --- | --- | --- |
| 七音阶音乐盒 | https://ye-tu-cang-lu.github.io/music-box/ | 简谱弹奏、自动作曲、人声采样 |
| 图片字符艺术 | https://ye-tu-cang-lu.github.io/image-to-braille/ | 图片转 ASCII、盲文和 Unicode 字符画 |
| Python 编译器 | https://ye-tu-cang-lu.github.io/python-compiler/ | 在浏览器中运行 Python 代码 |
| 拼音唱词实验室 | https://ye-tu-cang-lu.github.io/pinyin-singing-lab/ | 拼音歌声合成和自定义人声采样 |

## 离线与联网说明

- 主站会通过 Service Worker 缓存入口页面。首次访问需要联网，并且需要浏览器支持 Service Worker。
- 子工具的离线能力并不完全相同。请先在联网状态下打开并完成所需资源的首次加载，再尝试断网使用。
- Python 运行环境等较大的运行时资源，首次加载可能需要联网；清除浏览器站点数据后也可能需要重新下载。
- 外部留言、分享平台等功能需要网络连接。
- 主站不加载第三方访问统计脚本。

## 隐私说明

主站本身不要求注册，不收集或上传用户输入内容，也不主动加载第三方统计脚本。各子工具的数据处理和外部服务以各自仓库说明及实际功能为准；使用前请查看对应项目的隐私和离线说明。

## 本地预览

直接用浏览器打开 `index.html` 可以预览页面。若要测试 Service Worker 离线缓存，请通过 HTTPS 或 localhost 提供页面，因为浏览器通常只允许在安全上下文中注册 Service Worker。

## 维护

本项目为静态网页，部署在 GitHub Pages。修改后请在目标设备上检查页面显示、链接跳转和首次缓存后的离线打开效果。

作者：
- X：<https://x.com/Nokia_users>
- Telegram：<https://t.me/YeTuCangLuHub>
