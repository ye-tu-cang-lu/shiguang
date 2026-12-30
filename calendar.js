(function () {
    'use strict';

    const THEMES = [{"id": "light", "name": "浅色", "kind": "base", "dateLabel": "基础主题", "icon": "sun", "bg": "#f5f5f7", "bg_grad": "linear-gradient(180deg,#f5f5f7 0%,#ececf2 100%)", "card": "#ffffff", "subtle": "#f2f2f7", "hover": "#e8e8ed", "fg": "#1d1d1f", "muted": "#5c5c63", "tertiary": "#73737a", "border": "rgba(0,0,0,0.08)", "border_strong": "rgba(0,0,0,0.16)", "primary": "#0062cc", "primary_hover": "#004ea3", "primary_soft": "rgba(0,98,204,0.10)", "primary_fg": "#ffffff", "accent": "#28a745", "footer_link": "#0056b3", "swatch": ["#f0f4f9", "#1a73e8", "#d3e3fd"]}, {"id": "dark", "name": "深色", "kind": "base", "dateLabel": "基础主题", "icon": "moon", "bg": "#0d0d0f", "bg_grad": "linear-gradient(180deg,#0d0d0f 0%,#151519 100%)", "card": "#1c1c1e", "subtle": "#2c2c2e", "hover": "#3a3a3c", "fg": "#f5f5f7", "muted": "#a1a1a8", "tertiary": "#7c7c82", "border": "rgba(255,255,255,0.10)", "border_strong": "rgba(255,255,255,0.20)", "primary": "#0a84ff", "primary_hover": "#3b9eff", "primary_soft": "rgba(10,132,255,0.20)", "primary_fg": "#0b111a", "accent": "#30d158", "footer_link": "#5cb2ff", "swatch": ["#131314", "#a8c7fa", "#062e6f"]}, {"id": "newyear", "name": "元旦", "kind": "holiday", "dateLabel": "1月1日", "icon": "sparkle", "bg": "#0f1629", "bg_grad": "linear-gradient(180deg,#0c1222 0%,#15203b 55%,#1b2848 100%)", "card": "#18223d", "subtle": "#121a30", "hover": "#223055", "fg": "#f8f4e8", "muted": "#bcc6de", "tertiary": "#8c9ab8", "border": "rgba(232,199,115,0.20)", "border_strong": "rgba(232,199,115,0.36)", "primary": "#e5be62", "primary_hover": "#f0cf7d", "primary_soft": "rgba(229,190,98,0.18)", "primary_fg": "#1a1405", "accent": "#9bb8ff", "footer_link": "#f5d787", "swatch": ["#0f1629", "#e5be62", "#9bb8ff"]}, {"id": "spring", "name": "春节", "kind": "holiday", "dateLabel": "正月初一", "icon": "lantern", "bg": "#380d0d", "bg_grad": "linear-gradient(180deg,#2e0909 0%,#4a1212 52%,#5c1717 100%)", "card": "#4d1515", "subtle": "#3c0f0f", "hover": "#631e1e", "fg": "#fff5e6", "muted": "#e8c8b5", "tertiary": "#c89b86", "border": "rgba(245,197,94,0.22)", "border_strong": "rgba(245,197,94,0.38)", "primary": "#f2be42", "primary_hover": "#ffd061", "primary_soft": "rgba(242,190,66,0.20)", "primary_fg": "#2b1300", "accent": "#ff7a6b", "footer_link": "#ffd573", "swatch": ["#4a1212", "#f2be42", "#ff7a6b"]}, {"id": "valentine", "name": "情人节", "kind": "holiday", "dateLabel": "2月14日", "icon": "heart", "bg": "#fcf2f4", "bg_grad": "linear-gradient(180deg,#fdf5f6 0%,#f7e5ea 100%)", "card": "#fffafb", "subtle": "#f6e6ea", "hover": "#eed4db", "fg": "#3d1a24", "muted": "#724350", "tertiary": "#8f5c6b", "border": "rgba(168,54,86,0.14)", "border_strong": "rgba(168,54,86,0.26)", "primary": "#a82d52", "primary_hover": "#8f2243", "primary_soft": "rgba(168,45,82,0.10)", "primary_fg": "#ffffff", "accent": "#c95b7a", "footer_link": "#8f2243", "swatch": ["#fcf2f4", "#a82d52", "#d98a9c"]}, {"id": "lantern", "name": "元宵节", "kind": "holiday", "dateLabel": "正月十五", "icon": "lantern", "bg": "#0b2429", "bg_grad": "linear-gradient(180deg,#081d21 0%,#0f3238 55%,#144048 100%)", "card": "#123840", "subtle": "#0d292f", "hover": "#1a4c57", "fg": "#fff6e5", "muted": "#bdd6d6", "tertiary": "#8baead", "border": "rgba(245,179,66,0.22)", "border_strong": "rgba(245,179,66,0.38)", "primary": "#f5b041", "primary_hover": "#ffc466", "primary_soft": "rgba(245,176,65,0.20)", "primary_fg": "#241500", "accent": "#58c4c4", "footer_link": "#ffd17a", "swatch": ["#0f3238", "#f5b041", "#58c4c4"]}, {"id": "qingming", "name": "清明节", "kind": "holiday", "dateLabel": "4月4–5日", "icon": "leaf", "bg": "#eef3f0", "bg_grad": "linear-gradient(180deg,#f2f6f3 0%,#e2ebe5 100%)", "card": "#f9fcfa", "subtle": "#e5ede8", "hover": "#d5e2da", "fg": "#1e332a", "muted": "#486157", "tertiary": "#5f7a6f", "border": "rgba(42,92,72,0.13)", "border_strong": "rgba(42,92,72,0.24)", "primary": "#2f6b53", "primary_hover": "#235440", "primary_soft": "rgba(47,107,83,0.11)", "primary_fg": "#ffffff", "accent": "#5a8f7b", "footer_link": "#225742", "swatch": ["#eef3f0", "#2f6b53", "#7fa896"]}, {"id": "labor", "name": "劳动节", "kind": "holiday", "dateLabel": "5月1日", "icon": "sun", "bg": "#eef5fb", "bg_grad": "linear-gradient(180deg,#f2f8fd 0%,#dfecf7 100%)", "card": "#ffffff", "subtle": "#e5eff8", "hover": "#d4e4f2", "fg": "#182d42", "muted": "#466078", "tertiary": "#5e7891", "border": "rgba(22,98,166,0.13)", "border_strong": "rgba(22,98,166,0.24)", "primary": "#165c9c", "primary_hover": "#10497d", "primary_soft": "rgba(22,92,156,0.10)", "primary_fg": "#ffffff", "accent": "#c85a32", "footer_link": "#114d85", "swatch": ["#eef5fb", "#165c9c", "#c85a32"]}, {"id": "children", "name": "儿童节", "kind": "holiday", "dateLabel": "6月1日", "icon": "star", "bg": "#fff9e8", "bg_grad": "linear-gradient(180deg,#fffbf0 0%,#fff0cc 100%)", "card": "#ffffff", "subtle": "#fdf2d6", "hover": "#f8e5b8", "fg": "#382a0f", "muted": "#6b552a", "tertiary": "#876e3f", "border": "rgba(184,116,18,0.16)", "border_strong": "rgba(184,116,18,0.28)", "primary": "#c44536", "primary_hover": "#a63629", "primary_soft": "rgba(196,69,54,0.10)", "primary_fg": "#ffffff", "accent": "#2b7ab8", "footer_link": "#9c2f23", "swatch": ["#fff4d6", "#c44536", "#2b7ab8"]}, {"id": "dragonboat", "name": "端午节", "kind": "holiday", "dateLabel": "五月初五", "icon": "zongzi", "bg": "#112b20", "bg_grad": "linear-gradient(180deg,#0d241b 0%,#163829 55%,#1d4634 100%)", "card": "#193b2c", "subtle": "#122c21", "hover": "#224f3c", "fg": "#f6f2e4", "muted": "#c2d4c2", "tertiary": "#91ab96", "border": "rgba(173,212,163,0.20)", "border_strong": "rgba(173,212,163,0.34)", "primary": "#d9b95b", "primary_hover": "#e8cb74", "primary_soft": "rgba(217,185,91,0.18)", "primary_fg": "#1e1704", "accent": "#6ec28b", "footer_link": "#f0d784", "swatch": ["#163829", "#6ec28b", "#d9b95b"]}, {"id": "qixi", "name": "七夕", "kind": "holiday", "dateLabel": "七月初七", "icon": "sparkle", "bg": "#1a142d", "bg_grad": "linear-gradient(180deg,#140f24 0%,#231b3d 55%,#2c224d 100%)", "card": "#241b40", "subtle": "#1b1431", "hover": "#312554", "fg": "#f7f3ff", "muted": "#c8bedf", "tertiary": "#998eb8", "border": "rgba(210,192,255,0.20)", "border_strong": "rgba(210,192,255,0.36)", "primary": "#c7a4ff", "primary_hover": "#dac2ff", "primary_soft": "rgba(199,164,255,0.18)", "primary_fg": "#1c0e36", "accent": "#f0b6d5", "footer_link": "#e0ccff", "swatch": ["#231b3d", "#c7a4ff", "#f0b6d5"]}, {"id": "midautumn", "name": "中秋节", "kind": "holiday", "dateLabel": "八月十五", "icon": "moon", "bg": "#101b33", "bg_grad": "linear-gradient(180deg,#0c1529 0%,#152445 55%,#1b2f57 100%)", "card": "#19294a", "subtle": "#121f3a", "hover": "#223763", "fg": "#fdf6e3", "muted": "#c4cfe3", "tertiary": "#91a0bf", "border": "rgba(244,208,111,0.22)", "border_strong": "rgba(244,208,111,0.38)", "primary": "#f0c85c", "primary_hover": "#f8d87d", "primary_soft": "rgba(240,200,92,0.18)", "primary_fg": "#211600", "accent": "#ffe4a0", "footer_link": "#ffe08c", "swatch": ["#152445", "#f0c85c", "#ffe4a0"]}, {"id": "national", "name": "国庆节", "kind": "holiday", "dateLabel": "10月1日", "icon": "flag", "bg": "#fff7f2", "bg_grad": "linear-gradient(180deg,#fffaf6 0%,#faeae2 100%)", "card": "#ffffff", "subtle": "#f7ebe4", "hover": "#eedbd1", "fg": "#381212", "muted": "#6e3b38", "tertiary": "#8c5754", "border": "rgba(168,28,28,0.14)", "border_strong": "rgba(168,28,28,0.26)", "primary": "#a81c1c", "primary_hover": "#8a1414", "primary_soft": "rgba(168,28,28,0.10)", "primary_fg": "#ffffff", "accent": "#b8860b", "footer_link": "#8a1414", "swatch": ["#fff7f2", "#a81c1c", "#c99722"]}, {"id": "chongyang", "name": "重阳节", "kind": "holiday", "dateLabel": "九月初九", "icon": "mountain", "bg": "#faf3e8", "bg_grad": "linear-gradient(180deg,#fcf7ef 0%,#f0e1cb 100%)", "card": "#fffdf9", "subtle": "#f2e7d5", "hover": "#e6d5ba", "fg": "#3a2514", "muted": "#6e4f34", "tertiary": "#8a6a4c", "border": "rgba(148,88,28,0.15)", "border_strong": "rgba(148,88,28,0.28)", "primary": "#995214", "primary_hover": "#7a3f0c", "primary_soft": "rgba(153,82,20,0.11)", "primary_fg": "#ffffff", "accent": "#c48825", "footer_link": "#7a3f0c", "swatch": ["#faf3e8", "#995214", "#c48825"]}, {"id": "halloween", "name": "万圣节", "kind": "holiday", "dateLabel": "10月31日", "icon": "pumpkin", "bg": "#1b1621", "bg_grad": "linear-gradient(180deg,#15111a 0%,#241c2c 55%,#2b2136 100%)", "card": "#261e30", "subtle": "#1d1626", "hover": "#352942", "fg": "#fdf3e7", "muted": "#cfc2d9", "tertiary": "#a08fad", "border": "rgba(245,146,56,0.22)", "border_strong": "rgba(245,146,56,0.38)", "primary": "#f59238", "primary_hover": "#ffaa5c", "primary_soft": "rgba(245,146,56,0.18)", "primary_fg": "#211000", "accent": "#c792ea", "footer_link": "#ffb36b", "swatch": ["#241c2c", "#f59238", "#c792ea"]}, {"id": "xmas", "name": "圣诞节", "kind": "holiday", "dateLabel": "12月25日", "icon": "tree", "bg": "#08231b", "bg_grad": "linear-gradient(180deg,#061b15 0%,#0b2e24 45%,#103a2c 100%)", "card": "#11352a", "subtle": "#0d2b22", "hover": "#184739", "fg": "#fdf6e3", "muted": "#c4d5bf", "tertiary": "#95ab90", "border": "rgba(241,196,15,0.18)", "border_strong": "rgba(241,196,15,0.32)", "primary": "#d14536", "primary_hover": "#e05243", "primary_soft": "rgba(209,69,54,0.22)", "primary_fg": "#ffffff", "accent": "#f1c40f", "footer_link": "#ffe082", "swatch": ["#0b2e24", "#d14536", "#f1c40f"]}, {"id": "eco", "name": "地球生态", "kind": "preset", "dateLabel": "自然 / 环保", "icon": "globe", "bg": "#ecf7f0", "bg_grad": "linear-gradient(180deg,#f1fbf5 0%,#dceede 100%)", "card": "#ffffff", "subtle": "#e3f2e8", "hover": "#d0e8d8", "fg": "#133322", "muted": "#3b614b", "tertiary": "#567d66", "border": "rgba(26,115,64,0.14)", "border_strong": "rgba(26,115,64,0.26)", "primary": "#1a7340", "primary_hover": "#135730", "primary_soft": "rgba(26,115,64,0.10)", "primary_fg": "#ffffff", "accent": "#389c60", "footer_link": "#145931", "swatch": ["#ecf7f0", "#1a7340", "#389c60"]}, {"id": "ocean", "name": "海洋水蓝", "kind": "preset", "dateLabel": "水 / 海洋", "icon": "wave", "bg": "#0a2233", "bg_grad": "linear-gradient(180deg,#071b29 0%,#0d2e45 55%,#123d59 100%)", "card": "#10324a", "subtle": "#0b2538", "hover": "#174463", "fg": "#eef7fc", "muted": "#b3d1e3", "tertiary": "#82a9c2", "border": "rgba(102,204,255,0.20)", "border_strong": "rgba(102,204,255,0.36)", "primary": "#4fc3f7", "primary_hover": "#75d1fa", "primary_soft": "rgba(79,195,247,0.18)", "primary_fg": "#062030", "accent": "#80deea", "footer_link": "#8fd8ff", "swatch": ["#0d2e45", "#4fc3f7", "#80deea"]}, {"id": "cosmos", "name": "星空宇宙", "kind": "preset", "dateLabel": "航天 / 科技", "icon": "rocket", "bg": "#0d1024", "bg_grad": "linear-gradient(180deg,#080b1a 0%,#121836 55%,#192047 100%)", "card": "#161d3d", "subtle": "#0f142e", "hover": "#212b57", "fg": "#f2f4ff", "muted": "#b8c1e6", "tertiary": "#8995bf", "border": "rgba(144,164,255,0.20)", "border_strong": "rgba(144,164,255,0.36)", "primary": "#8ea4ff", "primary_hover": "#aabaff", "primary_soft": "rgba(142,164,255,0.20)", "primary_fg": "#0d1330", "accent": "#b388ff", "footer_link": "#b8c7ff", "swatch": ["#121836", "#8ea4ff", "#b388ff"]}, {"id": "sakura", "name": "春日樱粉", "kind": "preset", "dateLabel": "春花 / 浪漫", "icon": "flower", "bg": "#fff5f8", "bg_grad": "linear-gradient(180deg,#fff9fb 0%,#f9e4ec 100%)", "card": "#ffffff", "subtle": "#fae9ef", "hover": "#f2d5df", "fg": "#3b1d28", "muted": "#6e4655", "tertiary": "#8c6070", "border": "rgba(191,72,112,0.14)", "border_strong": "rgba(191,72,112,0.26)", "primary": "#b03560", "primary_hover": "#8e274b", "primary_soft": "rgba(176,53,96,0.10)", "primary_fg": "#ffffff", "accent": "#d67294", "footer_link": "#8e274b", "swatch": ["#fff5f8", "#b03560", "#e698b2"]}, {"id": "harvest", "name": "金秋丰收", "kind": "preset", "dateLabel": "丰收 / 粮食", "icon": "wheat", "bg": "#faf4e6", "bg_grad": "linear-gradient(180deg,#fcf8ee 0%,#f0e2c2 100%)", "card": "#fffdf8", "subtle": "#f3e8cf", "hover": "#e8d8b5", "fg": "#36260f", "muted": "#664e2c", "tertiary": "#826842", "border": "rgba(153,102,20,0.15)", "border_strong": "rgba(153,102,20,0.28)", "primary": "#8c580e", "primary_hover": "#6e4409", "primary_soft": "rgba(140,88,14,0.11)", "primary_fg": "#ffffff", "accent": "#c28a21", "footer_link": "#6e4409", "swatch": ["#faf4e6", "#8c580e", "#c28a21"]}, {"id": "sunshine", "name": "暖阳庆典", "kind": "preset", "dateLabel": "欢庆 / 活力", "icon": "sun", "bg": "#fff8eb", "bg_grad": "linear-gradient(180deg,#fffbf2 0%,#fceccf 100%)", "card": "#ffffff", "subtle": "#faf0d9", "hover": "#f2e2be", "fg": "#3a260a", "muted": "#6b5026", "tertiary": "#87693a", "border": "rgba(196,118,14,0.15)", "border_strong": "rgba(196,118,14,0.28)", "primary": "#b35900", "primary_hover": "#8f4700", "primary_soft": "rgba(179,89,0,0.10)", "primary_fg": "#ffffff", "accent": "#d98a16", "footer_link": "#8f4700", "swatch": ["#fff8eb", "#b35900", "#e3a02b"]}, {"id": "aurora", "name": "冰雪极光", "kind": "preset", "dateLabel": "冬日 / 极光", "icon": "snow", "bg": "#0b1d26", "bg_grad": "linear-gradient(180deg,#08161d 0%,#0f2936 55%,#143847 100%)", "card": "#122e3c", "subtle": "#0d222c", "hover": "#1a3f52", "fg": "#eefafa", "muted": "#b5d4d6", "tertiary": "#83a9ad", "border": "rgba(100,245,210,0.18)", "border_strong": "rgba(100,245,210,0.34)", "primary": "#4fd1c5", "primary_hover": "#75ded4", "primary_soft": "rgba(79,209,197,0.18)", "primary_fg": "#062421", "accent": "#7ce8ff", "footer_link": "#8af0e6", "swatch": ["#0f2936", "#4fd1c5", "#7ce8ff"]}, {"id": "vinyl", "name": "音乐复古", "kind": "preset", "dateLabel": "音乐 / 爵士", "icon": "music", "bg": "#1e1713", "bg_grad": "linear-gradient(180deg,#17120e 0%,#261d17 55%,#30241c 100%)", "card": "#2a2019", "subtle": "#1f1712", "hover": "#3b2d23", "fg": "#fbf2e4", "muted": "#d4c1ab", "tertiary": "#a38e77", "border": "rgba(232,175,95,0.20)", "border_strong": "rgba(232,175,95,0.36)", "primary": "#e8a84d", "primary_hover": "#f2bb6b", "primary_soft": "rgba(232,168,77,0.18)", "primary_fg": "#211503", "accent": "#f0c987", "footer_link": "#ffd285", "swatch": ["#261d17", "#e8a84d", "#f0c987"]}, {"id": "peace", "name": "和平极简", "kind": "preset", "dateLabel": "和平 / 人文", "icon": "dove", "bg": "#f2f6fa", "bg_grad": "linear-gradient(180deg,#f7fafd 0%,#e6eef5 100%)", "card": "#ffffff", "subtle": "#e9f0f7", "hover": "#dae5f0", "fg": "#1c2c3d", "muted": "#496075", "tertiary": "#62798e", "border": "rgba(46,92,138,0.13)", "border_strong": "rgba(46,92,138,0.24)", "primary": "#2e5c8a", "primary_hover": "#22466b", "primary_soft": "rgba(46,92,138,0.10)", "primary_fg": "#ffffff", "accent": "#5a8ab8", "footer_link": "#22466b", "swatch": ["#f2f6fa", "#2e5c8a", "#7ca7cf"]}, {"id": "moonlight", "name": "月光典雅", "kind": "preset", "dateLabel": "书香 / 睡眠", "icon": "book", "bg": "#141826", "bg_grad": "linear-gradient(180deg,#10131f 0%,#1a2033 55%,#212940 100%)", "card": "#1d2438", "subtle": "#151a2b", "hover": "#28324d", "fg": "#f0f2f8", "muted": "#bcc2d4", "tertiary": "#8e95ab", "border": "rgba(190,200,235,0.18)", "border_strong": "rgba(190,200,235,0.34)", "primary": "#a5b4fc", "primary_hover": "#c0cbff", "primary_soft": "rgba(165,180,252,0.18)", "primary_fg": "#11162b", "accent": "#d6bcfa", "footer_link": "#c7d2fe", "swatch": ["#1a2033", "#a5b4fc", "#d6bcfa"]}, {"id": "bonfire", "name": "篝火暖橙", "kind": "preset", "dateLabel": "灯火 / 暖冬", "icon": "flame", "bg": "#26140d", "bg_grad": "linear-gradient(180deg,#1f100a 0%,#301910 55%,#3d2015 100%)", "card": "#331b12", "subtle": "#26140d", "hover": "#472619", "fg": "#fff3e8", "muted": "#dfc1ad", "tertiary": "#b08d76", "border": "rgba(247,150,70,0.22)", "border_strong": "rgba(247,150,70,0.38)", "primary": "#f79646", "primary_hover": "#ffad69", "primary_soft": "rgba(247,150,70,0.20)", "primary_fg": "#241000", "accent": "#ffd166", "footer_link": "#ffc078", "swatch": ["#301910", "#f79646", "#ffd166"]}, {"id": "tropical", "name": "热带夏日", "kind": "preset", "dateLabel": "夏日 / 狂欢", "icon": "umbrella", "bg": "#e8f7f6", "bg_grad": "linear-gradient(180deg,#effafa 0%,#d2efed 100%)", "card": "#ffffff", "subtle": "#dff2f0", "hover": "#c9e6e3", "fg": "#0f3331", "muted": "#34615e", "tertiary": "#4c7d7a", "border": "rgba(14,124,117,0.14)", "border_strong": "rgba(14,124,117,0.26)", "primary": "#0e7c75", "primary_hover": "#0a5f59", "primary_soft": "rgba(14,124,117,0.10)", "primary_fg": "#ffffff", "accent": "#d1523f", "footer_link": "#095954", "swatch": ["#e8f7f6", "#0e7c75", "#d1523f"]}];
    const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));
    const EVENTS = [{"id": "newyear", "zh": "元旦", "en": "New Year's Day", "cat": "china", "region": "全球 / 中国", "d26": "2026-01-01", "d27": "2027-01-01", "theme": "newyear", "icon": "sparkle", "note": "公历新年第一天，辞旧迎新"}, {"id": "laba", "zh": "腊八节", "en": "Laba Festival", "cat": "china", "region": "中国", "d26": "2026-01-26", "d27": "2027-01-15", "theme": "harvest", "icon": "flame", "note": "农历腊月初八，喝腊八粥祈福"}, {"id": "xiaonian_n", "zh": "北方小年", "en": "Little New Year (North)", "cat": "china", "region": "中国北方", "d26": "2026-02-10", "d27": "2027-01-30", "theme": "spring", "icon": "lantern", "note": "农历腊月廿三，祭灶迎春"}, {"id": "xiaonian_s", "zh": "南方小年", "en": "Little New Year (South)", "cat": "china", "region": "中国南方", "d26": "2026-02-11", "d27": "2027-01-31", "theme": "spring", "icon": "lantern", "note": "农历腊月廿四，扫尘备年"}, {"id": "chuxi", "zh": "除夕", "en": "Chinese New Year's Eve", "cat": "china", "region": "中国", "d26": "2026-02-16", "d27": "2027-02-05", "theme": "spring", "icon": "lantern", "note": "岁末团圆夜，守岁迎新"}, {"id": "spring", "zh": "春节", "en": "Spring Festival", "cat": "china", "region": "中国 / 东亚", "d26": "2026-02-17", "d27": "2027-02-06", "theme": "spring", "icon": "lantern", "note": "农历正月初一，最重要传统佳节"}, {"id": "lantern", "zh": "元宵节", "en": "Lantern Festival", "cat": "china", "region": "中国", "d26": "2026-03-03", "d27": "2027-02-20", "theme": "lantern", "icon": "lantern", "note": "农历正月十五，赏花灯吃元宵"}, {"id": "longtaitou", "zh": "龙抬头", "en": "Dragon Heads-Raising Day", "cat": "china", "region": "中国", "d26": "2026-03-20", "d27": "2027-03-09", "theme": "eco", "icon": "leaf", "note": "农历二月初二，春耕祈丰"}, {"id": "qingming", "zh": "清明节", "en": "Qingming Festival", "cat": "china", "region": "中国", "d26": "2026-04-05", "d27": "2027-04-05", "theme": "qingming", "icon": "leaf", "note": "扫墓祭祖，踏青赏春"}, {"id": "dragonboat", "zh": "端午节", "en": "Dragon Boat Festival", "cat": "china", "region": "中国", "d26": "2026-06-19", "d27": "2027-06-09", "theme": "dragonboat", "icon": "zongzi", "note": "农历五月初五，赛龙舟吃粽子"}, {"id": "qixi", "zh": "七夕节", "en": "Qixi Festival", "cat": "china", "region": "中国", "d26": "2026-08-19", "d27": "2027-08-08", "theme": "qixi", "icon": "sparkle", "note": "农历七月初七，乞巧良宵"}, {"id": "zhongyuan", "zh": "中元节", "en": "Ghost Festival", "cat": "china", "region": "中国", "d26": "2026-08-27", "d27": "2027-08-16", "theme": "moonlight", "icon": "lantern", "note": "农历七月十五，追思先人"}, {"id": "midautumn", "zh": "中秋节", "en": "Mid-Autumn Festival", "cat": "china", "region": "中国 / 东亚", "d26": "2026-09-25", "d27": "2027-09-15", "theme": "midautumn", "icon": "moon", "note": "农历八月十五，赏圆月品月饼"}, {"id": "national", "zh": "国庆节", "en": "China National Day", "cat": "china", "region": "中国", "d26": "2026-10-01", "d27": "2027-10-01", "theme": "national", "icon": "flag", "note": "中华人民共和国成立纪念日"}, {"id": "chongyang", "zh": "重阳节", "en": "Double Ninth Festival", "cat": "china", "region": "中国", "d26": "2026-10-18", "d27": "2027-10-08", "theme": "chongyang", "icon": "mountain", "note": "农历九月初九，登高赏菊敬老"}, {"id": "coldfood", "zh": "寒食节", "en": "Cold Food Festival", "cat": "china", "region": "中国", "d26": "2026-04-04", "d27": "2027-04-04", "theme": "qingming", "icon": "leaf", "note": "清明前一日，禁烟冷食旧俗"}, {"id": "shangsi", "zh": "上巳节", "en": "Double Third Festival", "cat": "china", "region": "中国", "d26": "2026-04-19", "d27": "2027-04-09", "theme": "sakura", "icon": "flower", "note": "农历三月初三，踏青曲水流觞"}, {"id": "youth_cn", "zh": "五四青年节", "en": "Youth Day (China)", "cat": "china", "region": "中国", "d26": "2026-05-04", "d27": "2027-05-04", "theme": "labor", "icon": "sun", "note": "纪念五四运动，致敬青春"}, {"id": "teachers_cn", "zh": "中国教师节", "en": "Teachers' Day (China)", "cat": "china", "region": "中国", "d26": "2026-09-10", "d27": "2027-09-10", "theme": "peace", "icon": "book", "note": "感念师恩，尊师重教"}, {"id": "st_xiaohan", "zh": "小寒", "en": "Minor Cold", "cat": "china", "region": "中国 · 节气", "d26": "2026-01-05", "d27": "2027-01-05", "theme": "aurora", "icon": "snow", "note": "冬季第5个节气，寒气渐深"}, {"id": "st_dahan", "zh": "大寒", "en": "Major Cold", "cat": "china", "region": "中国 · 节气", "d26": "2026-01-20", "d27": "2027-01-20", "theme": "aurora", "icon": "snow", "note": "岁末最寒，年味渐浓"}, {"id": "st_lichun", "zh": "立春", "en": "Start of Spring", "cat": "china", "region": "中国 · 节气", "d26": "2026-02-04", "d27": "2027-02-04", "theme": "qingming", "icon": "leaf", "note": "四季之始，万物复苏"}, {"id": "st_yushui", "zh": "雨水", "en": "Rain Water", "cat": "china", "region": "中国 · 节气", "d26": "2026-02-18", "d27": "2027-02-19", "theme": "ocean", "icon": "wave", "note": "春雨润物，冰雪消融"}, {"id": "st_jingzhe", "zh": "惊蛰", "en": "Awakening of Insects", "cat": "china", "region": "中国 · 节气", "d26": "2026-03-05", "d27": "2027-03-06", "theme": "eco", "icon": "leaf", "note": "春雷乍动，蛰虫初醒"}, {"id": "st_chunfen", "zh": "春分", "en": "Spring Equinox", "cat": "china", "region": "中国 · 节气", "d26": "2026-03-20", "d27": "2027-03-21", "theme": "sakura", "icon": "flower", "note": "昼夜平分，春色正中"}, {"id": "st_guyu", "zh": "谷雨", "en": "Grain Rain", "cat": "china", "region": "中国 · 节气", "d26": "2026-04-20", "d27": "2027-04-20", "theme": "eco", "icon": "leaf", "note": "雨生百谷，暮春茶香"}, {"id": "st_lixia", "zh": "立夏", "en": "Start of Summer", "cat": "china", "region": "中国 · 节气", "d26": "2026-05-05", "d27": "2027-05-06", "theme": "sunshine", "icon": "sun", "note": "夏日初启，草木繁盛"}, {"id": "st_xiaoman", "zh": "小满", "en": "Grain Buds", "cat": "china", "region": "中国 · 节气", "d26": "2026-05-21", "d27": "2027-05-21", "theme": "harvest", "icon": "wheat", "note": "麦粒初满，小得盈满"}, {"id": "st_mangzhong", "zh": "芒种", "en": "Grain in Ear", "cat": "china", "region": "中国 · 节气", "d26": "2026-06-05", "d27": "2027-06-06", "theme": "harvest", "icon": "wheat", "note": "忙种忙收，夏至将至"}, {"id": "st_xiazhi", "zh": "夏至", "en": "Summer Solstice", "cat": "china", "region": "中国 · 节气", "d26": "2026-06-21", "d27": "2027-06-21", "theme": "tropical", "icon": "sun", "note": "北半球白昼最长的一天"}, {"id": "st_xiaoshu", "zh": "小暑", "en": "Minor Heat", "cat": "china", "region": "中国 · 节气", "d26": "2026-07-07", "d27": "2027-07-07", "theme": "tropical", "icon": "sun", "note": "盛夏启幕，荷风送香"}, {"id": "st_dashu", "zh": "大暑", "en": "Major Heat", "cat": "china", "region": "中国 · 节气", "d26": "2026-07-22", "d27": "2027-07-23", "theme": "bonfire", "icon": "flame", "note": "一年中最炎热的时段"}, {"id": "st_liqiu", "zh": "立秋", "en": "Start of Autumn", "cat": "china", "region": "中国 · 节气", "d26": "2026-08-07", "d27": "2027-08-07", "theme": "harvest", "icon": "leaf", "note": "暑去凉来，初秋序曲"}, {"id": "st_chushu", "zh": "处暑", "en": "End of Heat", "cat": "china", "region": "中国 · 节气", "d26": "2026-08-23", "d27": "2027-08-23", "theme": "harvest", "icon": "wheat", "note": "出暑纳凉，天高云淡"}, {"id": "st_bailu", "zh": "白露", "en": "White Dew", "cat": "china", "region": "中国 · 节气", "d26": "2026-09-07", "d27": "2027-09-08", "theme": "peace", "icon": "wave", "note": "露凝而白，秋意渐浓"}, {"id": "st_qiufen", "zh": "秋分", "en": "Autumn Equinox", "cat": "china", "region": "中国 · 节气", "d26": "2026-09-23", "d27": "2027-09-23", "theme": "chongyang", "icon": "wheat", "note": "昼夜均分，丹桂飘香"}, {"id": "st_hanlu", "zh": "寒露", "en": "Cold Dew", "cat": "china", "region": "中国 · 节气", "d26": "2026-10-08", "d27": "2027-10-08", "theme": "chongyang", "icon": "leaf", "note": "露水渐寒，菊黄枫红"}, {"id": "st_shuangjiang", "zh": "霜降", "en": "Frost's Descent", "cat": "china", "region": "中国 · 节气", "d26": "2026-10-23", "d27": "2027-10-23", "theme": "chongyang", "icon": "mountain", "note": "秋暮霜起，深秋静美"}, {"id": "st_lidong", "zh": "立冬", "en": "Start of Winter", "cat": "china", "region": "中国 · 节气", "d26": "2026-11-07", "d27": "2027-11-07", "theme": "moonlight", "icon": "snow", "note": "万物收藏，冬日启程"}, {"id": "st_xiaoxue", "zh": "小雪", "en": "Minor Snow", "cat": "china", "region": "中国 · 节气", "d26": "2026-11-22", "d27": "2027-11-22", "theme": "aurora", "icon": "snow", "note": "气温骤降，初雪飘零"}, {"id": "st_daxue", "zh": "大雪", "en": "Major Snow", "cat": "china", "region": "中国 · 节气", "d26": "2026-12-07", "d27": "2027-12-07", "theme": "aurora", "icon": "snow", "note": "仲冬时节，银装素裹"}, {"id": "st_dongzhi", "zh": "冬至", "en": "Winter Solstice", "cat": "china", "region": "中国 · 节气", "d26": "2026-12-22", "d27": "2027-12-22", "theme": "aurora", "icon": "snow", "note": "昼短夜长，团圆吃饺子/汤圆"}, {"id": "st_qingming", "zh": "清明（节气）", "en": "Qingming Solar Term", "cat": "china", "region": "中国 · 节气", "d26": "2026-04-05", "d27": "2027-04-05", "theme": "qingming", "icon": "leaf", "note": "气清景明，万物皆显"}, {"id": "valentine", "zh": "情人节", "en": "Valentine's Day", "cat": "global", "region": "全球", "d26": "2026-02-14", "d27": "2027-02-14", "theme": "valentine", "icon": "heart", "note": "表达爱意与浪漫的日子"}, {"id": "stpatrick", "zh": "圣帕特里克节", "en": "St. Patrick's Day", "cat": "global", "region": "爱尔兰 / 全球", "d26": "2026-03-17", "d27": "2027-03-17", "theme": "eco", "icon": "leaf", "note": "绿色庆典与爱尔兰文化"}, {"id": "aprilfools", "zh": "愚人节", "en": "April Fools' Day", "cat": "global", "region": "全球", "d26": "2026-04-01", "d27": "2027-04-01", "theme": "sunshine", "icon": "star", "note": "轻松幽默的恶作剧日"}, {"id": "easter", "zh": "复活节", "en": "Easter Sunday", "cat": "global", "region": "欧美 / 全球", "d26": "2026-04-05", "d27": "2027-03-28", "theme": "sakura", "icon": "flower", "note": "象征新生与春天的节日"}, {"id": "labor", "zh": "国际劳动节", "en": "Labor Day / May Day", "cat": "global", "region": "全球", "d26": "2026-05-01", "d27": "2027-05-01", "theme": "labor", "icon": "sun", "note": "致敬全球劳动者"}, {"id": "mothersday", "zh": "母亲节", "en": "Mother's Day", "cat": "global", "region": "全球", "d26": "2026-05-10", "d27": "2027-05-09", "theme": "valentine", "icon": "heart", "note": "五月第二个星期日，感恩母爱"}, {"id": "children", "zh": "国际儿童节", "en": "Children's Day", "cat": "global", "region": "全球", "d26": "2026-06-01", "d27": "2027-06-01", "theme": "children", "icon": "star", "note": "守护童心与快乐成长"}, {"id": "fathersday", "zh": "父亲节", "en": "Father's Day", "cat": "global", "region": "全球", "d26": "2026-06-21", "d27": "2027-06-20", "theme": "labor", "icon": "shield", "note": "六月第三个星期日，感恩父爱"}, {"id": "halloween", "zh": "万圣节", "en": "Halloween", "cat": "global", "region": "欧美 / 全球", "d26": "2026-10-31", "d27": "2027-10-31", "theme": "halloween", "icon": "pumpkin", "note": "南瓜灯、变装与奇妙之夜"}, {"id": "dayofthedead", "zh": "亡灵节", "en": "Día de los Muertos", "cat": "global", "region": "墨西哥", "d26": "2026-11-02", "d27": "2027-11-02", "theme": "bonfire", "icon": "flame", "note": "万寿菊与剪纸纪念逝去亲人"}, {"id": "thanksgiving", "zh": "美国感恩节", "en": "Thanksgiving (US)", "cat": "global", "region": "美国", "d26": "2026-11-26", "d27": "2027-11-25", "theme": "harvest", "icon": "wheat", "note": "十一月第四个星期四，家人团聚"}, {"id": "xmaseve", "zh": "平安夜", "en": "Christmas Eve", "cat": "global", "region": "全球", "d26": "2026-12-24", "d27": "2027-12-24", "theme": "xmas", "icon": "tree", "note": "圣诞前夕的温馨钟声"}, {"id": "xmas", "zh": "圣诞节", "en": "Christmas Day", "cat": "global", "region": "全球", "d26": "2026-12-25", "d27": "2027-12-25", "theme": "xmas", "icon": "tree", "note": "常青松、灯饰与圣诞颂歌"}, {"id": "boxingday", "zh": "节礼日 / 拳击日", "en": "Boxing Day", "cat": "global", "region": "英联邦", "d26": "2026-12-26", "d27": "2027-12-26", "theme": "xmas", "icon": "gift", "note": "圣诞次日分享礼物与温情"}, {"id": "nye", "zh": "跨年夜", "en": "New Year's Eve", "cat": "global", "region": "全球", "d26": "2026-12-31", "d27": "2027-12-31", "theme": "newyear", "icon": "sparkle", "note": "倒数迎新，许下新年心愿"}, {"id": "jp_coming", "zh": "日本成人之日", "en": "Coming of Age Day", "cat": "global", "region": "日本", "d26": "2026-01-12", "d27": "2027-01-11", "theme": "sakura", "icon": "flower", "note": "祝福年满20岁的青年"}, {"id": "us_mlk", "zh": "马丁·路德·金日", "en": "MLK Jr. Day", "cat": "global", "region": "美国", "d26": "2026-01-19", "d27": "2027-01-18", "theme": "peace", "icon": "dove", "note": "纪念民权领袖"}, {"id": "au_day", "zh": "澳大利亚日", "en": "Australia Day", "cat": "global", "region": "澳大利亚", "d26": "2026-01-26", "d27": "2027-01-26", "theme": "tropical", "icon": "sun", "note": "澳洲夏日公共假期"}, {"id": "jp_foundation", "zh": "日本建国纪念日", "en": "National Foundation Day", "cat": "global", "region": "日本", "d26": "2026-02-11", "d27": "2027-02-11", "theme": "sakura", "icon": "sun", "note": "日本法定节假日"}, {"id": "kr_seollal", "zh": "韩国春节", "en": "Seollal", "cat": "global", "region": "韩国", "d26": "2026-02-17", "d27": "2027-02-06", "theme": "spring", "icon": "lantern", "note": "韩国农历新年"}, {"id": "br_carnival", "zh": "巴西狂欢节", "en": "Brazil Carnival", "cat": "global", "region": "巴西", "d26": "2026-02-17", "d27": "2027-02-09", "theme": "tropical", "icon": "music", "note": "桑巴游行与热情盛典"}, {"id": "jp_vernal", "zh": "日本春分之日", "en": "Vernal Equinox Day", "cat": "global", "region": "日本", "d26": "2026-03-20", "d27": "2027-03-20", "theme": "sakura", "icon": "flower", "note": "赏樱踏青时节"}, {"id": "th_songkran", "zh": "泰国泼水节", "en": "Songkran", "cat": "global", "region": "泰国 / 东南亚", "d26": "2026-04-13", "d27": "2027-04-13", "theme": "tropical", "icon": "wave", "note": "泰历新年泼水祈福"}, {"id": "jp_showa", "zh": "日本昭和之日", "en": "Showa Day", "cat": "global", "region": "日本", "d26": "2026-04-29", "d27": "2027-04-29", "theme": "sakura", "icon": "flower", "note": "日本黄金周启幕"}, {"id": "jp_kodomo", "zh": "日本儿童节", "en": "Kodomo no Hi", "cat": "global", "region": "日本", "d26": "2026-05-05", "d27": "2027-05-05", "theme": "children", "icon": "flag", "note": "挂鲤鱼旗祈愿健康成长"}, {"id": "mx_cinco", "zh": "五月五日节", "en": "Cinco de Mayo", "cat": "global", "region": "墨西哥 / 美国", "d26": "2026-05-05", "d27": "2027-05-05", "theme": "bonfire", "icon": "sun", "note": "墨西哥文化与音乐庆典"}, {"id": "ca_day", "zh": "加拿大日", "en": "Canada Day", "cat": "global", "region": "加拿大", "d26": "2026-07-01", "d27": "2027-07-01", "theme": "national", "icon": "flag", "note": "加拿大国庆日"}, {"id": "us_indep", "zh": "美国独立日", "en": "Independence Day (US)", "cat": "global", "region": "美国", "d26": "2026-07-04", "d27": "2027-07-04", "theme": "newyear", "icon": "sparkle", "note": "烟花与夏日庆典"}, {"id": "fr_bastille", "zh": "法国巴士底日", "en": "Bastille Day", "cat": "global", "region": "法国", "d26": "2026-07-14", "d27": "2027-07-14", "theme": "peace", "icon": "flag", "note": "法国国庆日"}, {"id": "jp_marine", "zh": "日本海之日", "en": "Marine Day", "cat": "global", "region": "日本", "d26": "2026-07-20", "d27": "2027-07-19", "theme": "ocean", "icon": "wave", "note": "感恩海洋恩惠"}, {"id": "ch_national", "zh": "瑞士国庆节", "en": "Swiss National Day", "cat": "global", "region": "瑞士", "d26": "2026-08-01", "d27": "2027-08-01", "theme": "national", "icon": "mountain", "note": "阿尔卑斯篝火与烟花"}, {"id": "sg_national", "zh": "新加坡国庆日", "en": "Singapore National Day", "cat": "global", "region": "新加坡", "d26": "2026-08-09", "d27": "2027-08-09", "theme": "national", "icon": "flag", "note": "新加坡独立庆典"}, {"id": "in_indep", "zh": "印度独立日", "en": "Independence Day (India)", "cat": "global", "region": "印度", "d26": "2026-08-15", "d27": "2027-08-15", "theme": "sunshine", "icon": "flag", "note": "印度国庆日"}, {"id": "kr_liberation", "zh": "韩国光复节", "en": "Liberation Day (Korea)", "cat": "global", "region": "韩国", "d26": "2026-08-15", "d27": "2027-08-15", "theme": "peace", "icon": "flag", "note": "纪念独立光复"}, {"id": "br_indep", "zh": "巴西独立日", "en": "Independence Day (Brazil)", "cat": "global", "region": "巴西", "d26": "2026-09-07", "d27": "2027-09-07", "theme": "tropical", "icon": "flag", "note": "巴西国庆庆典"}, {"id": "de_unity", "zh": "德国统一日", "en": "German Unity Day", "cat": "global", "region": "德国", "d26": "2026-10-03", "d27": "2027-10-03", "theme": "harvest", "icon": "flag", "note": "德国国庆纪念日"}, {"id": "kr_hangeul", "zh": "韩文日", "en": "Hangul Day", "cat": "global", "region": "韩国", "d26": "2026-10-09", "d27": "2027-10-09", "theme": "moonlight", "icon": "book", "note": "纪念韩文创制"}, {"id": "ca_thanks", "zh": "加拿大感恩节", "en": "Thanksgiving (Canada)", "cat": "global", "region": "加拿大", "d26": "2026-10-12", "d27": "2027-10-11", "theme": "harvest", "icon": "wheat", "note": "十月第二个星期一"}, {"id": "jp_culture", "zh": "日本文化之日", "en": "Culture Day (Japan)", "cat": "global", "region": "日本", "d26": "2026-11-03", "d27": "2027-11-03", "theme": "chongyang", "icon": "book", "note": "推崇文化与自由和平"}, {"id": "us_veterans", "zh": "退伍军人节", "en": "Veterans Day", "cat": "global", "region": "美国 / 英联邦", "d26": "2026-11-11", "d27": "2027-11-11", "theme": "peace", "icon": "shield", "note": "致敬退伍军人"}, {"id": "se_lucia", "zh": "圣卢西亚节", "en": "St. Lucia's Day", "cat": "global", "region": "瑞典 / 北欧", "d26": "2026-12-13", "d27": "2027-12-13", "theme": "aurora", "icon": "flame", "note": "冬夜烛光与颂歌"}, {"id": "jp_shichi", "zh": "七五三节", "en": "Shichi-Go-San", "cat": "global", "region": "日本", "d26": "2026-11-15", "d27": "2027-11-15", "theme": "children", "icon": "flower", "note": "为3/5/7岁儿童祈福"}, {"id": "es_hispanidad", "zh": "西班牙国庆日", "en": "Hispanic Day", "cat": "global", "region": "西班牙", "d26": "2026-10-12", "d27": "2027-10-12", "theme": "bonfire", "icon": "flag", "note": "西班牙语文化日"}, {"id": "it_republic", "zh": "意大利共和国日", "en": "Festa della Repubblica", "cat": "global", "region": "意大利", "d26": "2026-06-02", "d27": "2027-06-02", "theme": "sunshine", "icon": "flag", "note": "意大利国庆日"}, {"id": "nz_waitangi", "zh": "怀唐伊日", "en": "Waitangi Day", "cat": "global", "region": "新西兰", "d26": "2026-02-06", "d27": "2027-02-06", "theme": "ocean", "icon": "wave", "note": "新西兰国庆日"}, {"id": "za_freedom", "zh": "南非自由日", "en": "Freedom Day", "cat": "global", "region": "南非", "d26": "2026-04-27", "d27": "2027-04-27", "theme": "sunshine", "icon": "dove", "note": "纪念自由与平等"}, {"id": "my_merdeka", "zh": "马来西亚独立日", "en": "Merdeka Day", "cat": "global", "region": "马来西亚", "d26": "2026-08-31", "d27": "2027-08-31", "theme": "tropical", "icon": "flag", "note": "马来西亚国庆"}, {"id": "id_indep", "zh": "印尼独立日", "en": "Independence Day (Indonesia)", "cat": "global", "region": "印度尼西亚", "d26": "2026-08-17", "d27": "2027-08-17", "theme": "national", "icon": "flag", "note": "印度尼西亚国庆"}, {"id": "ru_victory", "zh": "胜利日", "en": "Victory Day", "cat": "global", "region": "东欧 / 俄语区", "d26": "2026-05-09", "d27": "2027-05-09", "theme": "peace", "icon": "dove", "note": "纪念和平与反法西斯胜利"}, {"id": "eu_day", "zh": "欧洲日", "en": "Europe Day", "cat": "global", "region": "欧洲", "d26": "2026-05-09", "d27": "2027-05-09", "theme": "peace", "icon": "star", "note": "象征欧洲和平与团结"}, {"id": "un_braille", "zh": "世界盲文日", "en": "World Braille Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-01-04", "d27": "2027-01-04", "theme": "moonlight", "icon": "book", "note": "保障视障群体信息无障碍"}, {"id": "un_educ", "zh": "国际教育日", "en": "International Day of Education", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-01-24", "d27": "2027-01-24", "theme": "peace", "icon": "book", "note": "教育推动和平与发展"}, {"id": "un_wetlands", "zh": "世界湿地日", "en": "World Wetlands Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-02-02", "d27": "2027-02-02", "theme": "eco", "icon": "wave", "note": "守护湿地生态与水鸟"}, {"id": "un_radio", "zh": "世界广播日", "en": "World Radio Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-02-13", "d27": "2027-02-13", "theme": "vinyl", "icon": "music", "note": "声音连接世界"}, {"id": "un_social", "zh": "世界社会公正日", "en": "World Day of Social Justice", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-02-20", "d27": "2027-02-20", "theme": "peace", "icon": "dove", "note": "倡导公平与包容"}, {"id": "un_lang", "zh": "国际母语日", "en": "International Mother Language Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-02-21", "d27": "2027-02-21", "theme": "moonlight", "icon": "book", "note": "保护语言与文化多样性"}, {"id": "un_wildlife", "zh": "世界野生动植物日", "en": "World Wildlife Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-03", "d27": "2027-03-03", "theme": "eco", "icon": "leaf", "note": "守护自然生灵"}, {"id": "un_women", "zh": "国际妇女节", "en": "International Women's Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-08", "d27": "2027-03-08", "theme": "valentine", "icon": "flower", "note": "致敬女性力量与平等"}, {"id": "un_sleep", "zh": "世界睡眠日", "en": "World Sleep Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-13", "d27": "2027-03-13", "theme": "moonlight", "icon": "moon", "note": "关注优质睡眠与健康"}, {"id": "un_happy", "zh": "国际幸福日", "en": "International Day of Happiness", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-20", "d27": "2027-03-20", "theme": "sunshine", "icon": "sun", "note": "追求快乐与生活福祉"}, {"id": "un_poetry", "zh": "世界诗歌日", "en": "World Poetry Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-21", "d27": "2027-03-21", "theme": "sakura", "icon": "book", "note": "用诗意表达人类共同情感"}, {"id": "un_forest", "zh": "国际森林日", "en": "International Day of Forests", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-21", "d27": "2027-03-21", "theme": "eco", "icon": "tree", "note": "呵护森林与绿意"}, {"id": "un_water", "zh": "世界水日", "en": "World Water Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-22", "d27": "2027-03-22", "theme": "ocean", "icon": "wave", "note": "珍惜水资源，守护生命之源"}, {"id": "un_met", "zh": "世界气象日", "en": "World Meteorological Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-03-23", "d27": "2027-03-23", "theme": "aurora", "icon": "cloud", "note": "关注气候变化与预警"}, {"id": "un_health", "zh": "世界卫生日", "en": "World Health Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-04-07", "d27": "2027-04-07", "theme": "qingming", "icon": "heart", "note": "关爱身心健康"}, {"id": "un_space", "zh": "国际载人航天日", "en": "World Space Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-04-12", "d27": "2027-04-12", "theme": "cosmos", "icon": "rocket", "note": "仰望星空，探索宇宙"}, {"id": "un_art", "zh": "世界艺术日", "en": "World Art Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-04-15", "d27": "2027-04-15", "theme": "sakura", "icon": "sparkle", "note": "礼赞艺术与创造力"}, {"id": "un_earth", "zh": "世界地球日", "en": "Earth Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-04-22", "d27": "2027-04-22", "theme": "eco", "icon": "globe", "note": "爱护我们共同的蓝色星球"}, {"id": "un_book", "zh": "世界读书日", "en": "World Book Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-04-23", "d27": "2027-04-23", "theme": "harvest", "icon": "book", "note": "享受阅读与思想之旅"}, {"id": "un_press", "zh": "世界新闻自由日", "en": "World Press Freedom Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-03", "d27": "2027-05-03", "theme": "peace", "icon": "book", "note": "捍卫新闻自由与事实"}, {"id": "un_smile", "zh": "世界微笑日", "en": "World Smile Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-08", "d27": "2027-05-08", "theme": "sunshine", "icon": "sun", "note": "用微笑传递善意"}, {"id": "un_nurse", "zh": "国际护士节", "en": "International Nurses Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-12", "d27": "2027-05-12", "theme": "peace", "icon": "heart", "note": "致敬南丁格尔与医护"}, {"id": "un_family", "zh": "国际家庭日", "en": "International Day of Families", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-15", "d27": "2027-05-15", "theme": "valentine", "icon": "heart", "note": "珍视亲情与家庭温暖"}, {"id": "un_museum", "zh": "国际博物馆日", "en": "International Museum Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-18", "d27": "2027-05-18", "theme": "moonlight", "icon": "mountain", "note": "连接历史、艺术与未来"}, {"id": "un_bee", "zh": "世界蜜蜂日", "en": "World Bee Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-20", "d27": "2027-05-20", "theme": "sunshine", "icon": "flower", "note": "守护传粉生态"}, {"id": "un_biodiv", "zh": "国际生物多样性日", "en": "Biodiversity Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-22", "d27": "2027-05-22", "theme": "eco", "icon": "leaf", "note": "保护丰富多彩的自然界"}, {"id": "un_notobacco", "zh": "世界无烟日", "en": "World No Tobacco Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-05-31", "d27": "2027-05-31", "theme": "qingming", "icon": "leaf", "note": "拥抱清新无烟生活"}, {"id": "un_bike", "zh": "世界自行车日", "en": "World Bicycle Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-03", "d27": "2027-06-03", "theme": "labor", "icon": "globe", "note": "绿色出行，骑行快乐"}, {"id": "un_env", "zh": "世界环境日", "en": "World Environment Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-05", "d27": "2027-06-05", "theme": "eco", "icon": "globe", "note": "践行低碳与环保行动"}, {"id": "un_ocean", "zh": "世界海洋日", "en": "World Oceans Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-08", "d27": "2027-06-08", "theme": "ocean", "icon": "wave", "note": "守护蔚蓝海洋生态"}, {"id": "un_blood", "zh": "世界献血者日", "en": "World Blood Donor Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-14", "d27": "2027-06-14", "theme": "national", "icon": "heart", "note": "感恩无偿献血者"}, {"id": "un_refugee", "zh": "世界难民日", "en": "World Refugee Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-20", "d27": "2027-06-20", "theme": "peace", "icon": "dove", "note": "关注流离失所者权益"}, {"id": "un_yoga", "zh": "国际瑜伽日", "en": "International Day of Yoga", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-06-21", "d27": "2027-06-21", "theme": "qingming", "icon": "sun", "note": "身心平衡与冥想呼吸"}, {"id": "un_pop", "zh": "世界人口日", "en": "World Population Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-07-11", "d27": "2027-07-11", "theme": "peace", "icon": "globe", "note": "关注可持续发展"}, {"id": "un_friend", "zh": "国际友谊日", "en": "International Day of Friendship", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-07-30", "d27": "2027-07-30", "theme": "sunshine", "icon": "heart", "note": "珍惜跨越国界的友谊"}, {"id": "un_youth", "zh": "国际青年日", "en": "International Youth Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-08-12", "d27": "2027-08-12", "theme": "labor", "icon": "star", "note": "倾听青年声音与创意"}, {"id": "un_photo", "zh": "世界摄影日", "en": "World Photography Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-08-19", "d27": "2027-08-19", "theme": "vinyl", "icon": "sparkle", "note": "用光影留住瞬间"}, {"id": "un_humanitarian", "zh": "世界人道主义日", "en": "World Humanitarian Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-08-19", "d27": "2027-08-19", "theme": "peace", "icon": "heart", "note": "致敬人道救援工作者"}, {"id": "un_literacy", "zh": "国际扫盲日", "en": "International Literacy Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-09-08", "d27": "2027-09-08", "theme": "harvest", "icon": "book", "note": "普及阅读与书写权利"}, {"id": "un_peace", "zh": "国际和平日", "en": "International Day of Peace", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-09-21", "d27": "2027-09-21", "theme": "peace", "icon": "dove", "note": "愿世界没有硝烟与战火"}, {"id": "un_tourism", "zh": "世界旅游日", "en": "World Tourism Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-09-27", "d27": "2027-09-27", "theme": "tropical", "icon": "globe", "note": "探索世界风光与文化"}, {"id": "un_heart", "zh": "世界心脏日", "en": "World Heart Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-09-29", "d27": "2027-09-29", "theme": "national", "icon": "heart", "note": "呵护心血管健康"}, {"id": "un_elder", "zh": "国际老年人日", "en": "International Day of Older Persons", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-01", "d27": "2027-10-01", "theme": "chongyang", "icon": "heart", "note": "尊老敬老，温暖陪伴"}, {"id": "un_animal", "zh": "世界动物日", "en": "World Animal Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-04", "d27": "2027-10-04", "theme": "eco", "icon": "leaf", "note": "善待每一个生命"}, {"id": "un_teacher", "zh": "世界教师节", "en": "World Teachers' Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-05", "d27": "2027-10-05", "theme": "moonlight", "icon": "book", "note": "致敬全球教育工作者"}, {"id": "un_mental", "zh": "世界精神卫生日", "en": "World Mental Health Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-10", "d27": "2027-10-10", "theme": "qingming", "icon": "heart", "note": "关照内心情绪与心理健康"}, {"id": "un_girl", "zh": "国际女童日", "en": "International Day of the Girl", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-11", "d27": "2027-10-11", "theme": "sakura", "icon": "star", "note": "支持女童平等受教育"}, {"id": "un_food", "zh": "世界粮食日", "en": "World Food Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-16", "d27": "2027-10-16", "theme": "harvest", "icon": "wheat", "note": "珍惜粮食，拒绝浪费"}, {"id": "un_poverty", "zh": "国际消除贫困日", "en": "Day for Eradication of Poverty", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-17", "d27": "2027-10-17", "theme": "peace", "icon": "dove", "note": "携手共建包容世界"}, {"id": "un_un", "zh": "联合国日", "en": "United Nations Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-10-24", "d27": "2027-10-24", "theme": "peace", "icon": "globe", "note": "纪念联合国宪章生效"}, {"id": "un_science", "zh": "世界科学日", "en": "World Science Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-11-10", "d27": "2027-11-10", "theme": "cosmos", "icon": "rocket", "note": "以科学促进和平与发展"}, {"id": "un_tolerance", "zh": "国际宽容日", "en": "International Day for Tolerance", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-11-16", "d27": "2027-11-16", "theme": "peace", "icon": "dove", "note": "尊重差异，和平共处"}, {"id": "un_worldchild", "zh": "世界儿童日", "en": "World Children's Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-11-20", "d27": "2027-11-20", "theme": "children", "icon": "star", "note": "倡导全球儿童权利"}, {"id": "un_tv", "zh": "世界电视日", "en": "World Television Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-11-21", "d27": "2027-11-21", "theme": "vinyl", "icon": "sparkle", "note": "影像与公共交流"}, {"id": "un_aids", "zh": "世界艾滋病日", "en": "World AIDS Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-01", "d27": "2027-12-01", "theme": "national", "icon": "heart", "note": "关爱与消除歧视"}, {"id": "un_disabled", "zh": "国际残疾人日", "en": "Day of Persons with Disabilities", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-03", "d27": "2027-12-03", "theme": "peace", "icon": "heart", "note": "共建无障碍包容社会"}, {"id": "un_soil", "zh": "世界土壤日", "en": "World Soil Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-05", "d27": "2027-12-05", "theme": "harvest", "icon": "wheat", "note": "守护孕育生命的土壤"}, {"id": "un_volunteer", "zh": "国际志愿者日", "en": "International Volunteer Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-05", "d27": "2027-12-05", "theme": "sunshine", "icon": "heart", "note": "致敬无私奉献的志愿者"}, {"id": "un_aviation", "zh": "国际民航日", "en": "International Civil Aviation Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-07", "d27": "2027-12-07", "theme": "labor", "icon": "rocket", "note": "航空连接全球"}, {"id": "un_mountain", "zh": "国际山岳日", "en": "International Mountain Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-11", "d27": "2027-12-11", "theme": "chongyang", "icon": "mountain", "note": "保护山地生态与水源"}, {"id": "un_humanrights", "zh": "世界人权日", "en": "Human Rights Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-10", "d27": "2027-12-10", "theme": "peace", "icon": "dove", "note": "维护人类基本权利与尊严"}, {"id": "un_migrant", "zh": "国际移民日", "en": "International Migrants Day", "cat": "intl", "region": "联合国 / 全球", "d26": "2026-12-18", "d27": "2027-12-18", "theme": "peace", "icon": "globe", "note": "尊重迁徙与多元文化"}, {"id": "holi", "zh": "洒红节", "en": "Holi", "cat": "culture", "region": "印度 / 南亚", "d26": "2026-03-04", "d27": "2027-03-22", "theme": "children", "icon": "sparkle", "note": "印度教色彩狂欢节，迎接春天"}, {"id": "ramadan", "zh": "斋月开始", "en": "Ramadan Begins", "cat": "culture", "region": "伊斯兰世界", "d26": "2026-02-18", "d27": "2027-02-08", "theme": "moonlight", "icon": "moon", "note": "伊斯兰历神圣月份"}, {"id": "eid_fitr", "zh": "开斋节", "en": "Eid al-Fitr", "cat": "culture", "region": "伊斯兰世界", "d26": "2026-03-20", "d27": "2027-03-10", "theme": "lantern", "icon": "moon", "note": "斋月结束后的喜庆团圆节"}, {"id": "nowruz", "zh": "波斯新年", "en": "Nowruz", "cat": "culture", "region": "伊朗 / 中亚", "d26": "2026-03-20", "d27": "2027-03-21", "theme": "qingming", "icon": "flower", "note": "春分之日的新年庆典"}, {"id": "passover", "zh": "逾越节", "en": "Passover (Pesach)", "cat": "culture", "region": "犹太传统", "d26": "2026-04-01", "d27": "2027-04-21", "theme": "harvest", "icon": "flame", "note": "铭记自由与家族聚餐"}, {"id": "vaisakhi", "zh": "丰收节 (Vaisakhi)", "en": "Vaisakhi", "cat": "culture", "region": "印度 / 锡克传统", "d26": "2026-04-14", "d27": "2027-04-14", "theme": "harvest", "icon": "wheat", "note": "春季丰收与新年庆典"}, {"id": "vesak", "zh": "卫塞节 / 佛诞节", "en": "Vesak / Buddha Day", "cat": "culture", "region": "佛教 / 全球", "d26": "2026-05-01", "d27": "2027-05-20", "theme": "midautumn", "icon": "flower", "note": "纪念佛陀诞生、成道与涅槃"}, {"id": "eid_adha", "zh": "古尔邦节", "en": "Eid al-Adha", "cat": "culture", "region": "伊斯兰世界", "d26": "2026-05-27", "d27": "2027-05-17", "theme": "bonfire", "icon": "moon", "note": "分享与感恩的传统佳节"}, {"id": "hijri_ny", "zh": "伊斯兰新年", "en": "Islamic New Year", "cat": "culture", "region": "伊斯兰世界", "d26": "2026-06-16", "d27": "2027-06-06", "theme": "cosmos", "icon": "moon", "note": "伊斯兰历法新年第一天"}, {"id": "midsummer", "zh": "北欧仲夏节", "en": "Midsummer", "cat": "culture", "region": "瑞典 / 北欧", "d26": "2026-06-21", "d27": "2027-06-21", "theme": "sunshine", "icon": "sun", "note": "极昼花环与篝火舞会"}, {"id": "rosh_hash", "zh": "犹太新年", "en": "Rosh Hashanah", "cat": "culture", "region": "犹太传统", "d26": "2026-09-11", "d27": "2027-10-01", "theme": "harvest", "icon": "flame", "note": "苹果蘸蜂蜜祈愿甜蜜新年"}, {"id": "diwali", "zh": "排灯节", "en": "Diwali", "cat": "culture", "region": "印度 / 南亚", "d26": "2026-11-08", "d27": "2027-10-29", "theme": "bonfire", "icon": "flame", "note": "点亮油灯，象征光明战胜黑暗"}, {"id": "hanukkah", "zh": "光明节", "en": "Hanukkah", "cat": "culture", "region": "犹太传统", "d26": "2026-12-04", "d27": "2027-12-24", "theme": "newyear", "icon": "flame", "note": "连续八夜点亮烛台"}, {"id": "kwanzaa", "zh": "宽扎节", "en": "Kwanzaa", "cat": "culture", "region": "非裔美国文化", "d26": "2026-12-26", "d27": "2027-12-26", "theme": "bonfire", "icon": "flame", "note": "庆祝家庭、社区与文化传承"}, {"id": "bodhi", "zh": "成道节 / 腊八前瞻", "en": "Bodhi Day", "cat": "culture", "region": "佛教文化", "d26": "2026-12-08", "d27": "2027-12-08", "theme": "moonlight", "icon": "leaf", "note": "静心反思与觉悟之日"}, {"id": "allsaints", "zh": "万圣节次日 / 诸圣节", "en": "All Saints' Day", "cat": "culture", "region": "基督教传统", "d26": "2026-11-01", "d27": "2027-11-01", "theme": "halloween", "icon": "flame", "note": "缅怀圣人与故人"}, {"id": "fun_hug", "zh": "国际拥抱日", "en": "National Hugging Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-01-21", "d27": "2027-01-21", "theme": "valentine", "icon": "heart", "note": "给身边人一个温暖拥抱"}, {"id": "fun_pizza", "zh": "国际披萨日", "en": "International Pizza Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-02-09", "d27": "2027-02-09", "theme": "bonfire", "icon": "flame", "note": "全球美食爱好者的快乐日"}, {"id": "fun_pi", "zh": "圆周率日", "en": "Pi Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-03-14", "d27": "2027-03-14", "theme": "cosmos", "icon": "sparkle", "note": "3.14 致敬数学之美"}, {"id": "fun_piano", "zh": "世界钢琴日", "en": "World Piano Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-03-29", "d27": "2027-03-29", "theme": "vinyl", "icon": "music", "note": "第88天，致敬钢琴的88个琴键"}, {"id": "fun_jazz", "zh": "国际爵士乐日", "en": "International Jazz Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-04-30", "d27": "2027-04-30", "theme": "vinyl", "icon": "music", "note": "联合国教科文组织设立的爵士庆典"}, {"id": "fun_starwars", "zh": "星球大战日", "en": "Star Wars Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-05-04", "d27": "2027-05-04", "theme": "cosmos", "icon": "rocket", "note": "May the 4th be with you"}, {"id": "fun_towel", "zh": "毛巾日", "en": "Towel Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-05-25", "d27": "2027-05-25", "theme": "ocean", "icon": "star", "note": "致敬道格拉斯·亚当斯"}, {"id": "fun_music", "zh": "世界音乐日", "en": "Fête de la Musique", "cat": "music", "region": "全球 / 趣味", "d26": "2026-06-21", "d27": "2027-06-21", "theme": "vinyl", "icon": "music", "note": "夏至日街头与舞台齐奏"}, {"id": "fun_choc", "zh": "世界巧克力日", "en": "World Chocolate Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-07-07", "d27": "2027-07-07", "theme": "bonfire", "icon": "heart", "note": "甜蜜可可纪念日"}, {"id": "fun_emoji", "zh": "世界表情符号日", "en": "World Emoji Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-07-17", "d27": "2027-07-17", "theme": "children", "icon": "star", "note": "数字时代的表情语言"}, {"id": "fun_cat", "zh": "国际猫咪日", "en": "International Cat Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-08-08", "d27": "2027-08-08", "theme": "sakura", "icon": "heart", "note": "关爱全球可爱喵星人"}, {"id": "fun_left", "zh": "国际左撇子日", "en": "International Lefthanders Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-08-13", "d27": "2027-08-13", "theme": "labor", "icon": "sparkle", "note": "赞美左撇子的独特视角"}, {"id": "fun_dog", "zh": "国际狗狗日", "en": "International Dog Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-08-26", "d27": "2027-08-26", "theme": "harvest", "icon": "heart", "note": "感恩忠诚的汪星伙伴"}, {"id": "fun_prog", "zh": "程序员节", "en": "Programmers' Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-09-13", "d27": "2027-09-13", "theme": "cosmos", "icon": "sparkle", "note": "一年第256天（2^8），致敬代码"}, {"id": "fun_coffee", "zh": "国际咖啡日", "en": "International Coffee Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-10-01", "d27": "2027-10-01", "theme": "vinyl", "icon": "flame", "note": "品一杯香浓咖啡"}, {"id": "fun_1024", "zh": "1024程序员节", "en": "1024 Coders' Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-10-24", "d27": "2027-10-24", "theme": "cosmos", "icon": "rocket", "note": "致敬二进制世界的创造者"}, {"id": "fun_veg", "zh": "世界素食日", "en": "World Vegan Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-11-01", "d27": "2027-11-01", "theme": "eco", "icon": "leaf", "note": "关注植物基饮食与环保"}, {"id": "fun_kind", "zh": "世界友善日", "en": "World Kindness Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-11-13", "d27": "2027-11-13", "theme": "sunshine", "icon": "heart", "note": "以善意连接彼此"}, {"id": "fun_choir", "zh": "世界合唱日", "en": "World Choral Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-12-13", "d27": "2027-12-13", "theme": "vinyl", "icon": "music", "note": "用合唱传递和平与希望"}, {"id": "fun_tea", "zh": "国际茶日", "en": "International Tea Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-05-21", "d27": "2027-05-21", "theme": "qingming", "icon": "leaf", "note": "品味茶文化与宁静时光"}, {"id": "fun_origami", "zh": "世界折纸日", "en": "World Origami Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-11-11", "d27": "2027-11-11", "theme": "sakura", "icon": "sparkle", "note": "纸艺折出无限创意"}, {"id": "fun_orig_music", "zh": "唱片店日", "en": "Record Store Day", "cat": "music", "region": "全球 / 趣味", "d26": "2026-04-18", "d27": "2027-04-18", "theme": "vinyl", "icon": "music", "note": "致敬黑胶与独立唱片文化"}];

    const CAT_LABELS = {
      china: '中国与节气',
      global: '全球节日',
      intl: '国际纪念日',
      culture: '文化宗教',
      music: '音乐趣味'
    };

    // Crisp inline SVG icon library (zero emoji/box glyphs)
    const ICONS = {
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
      moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>',
      lantern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="11" rx="6" ry="7"/><path d="M9 4h6M10 18h4M12 18v4"/></svg>',
      heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
      star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      zongzi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 14H4L12 3z"/><path d="M8 11l4 6M16 11l-4 6"/></svg>',
      flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
      mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6-10 4 6 3-5 5 9H3z"/><circle cx="17" cy="6" r="2.5"/></svg>',
      pumpkin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-4 0-7 2.8-7 6.5S8 19 12 19s7-2.8 7-6.5S16 6 12 6z"/><path d="M12 6V3"/><path d="M9 11l1.5 1.5L9 13M15 11l-1.5 1.5L15 13"/></svg>',
      tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L6 10h3l-4 7h14l-4-7h3L12 2z"/><path d="M12 17v5"/></svg>',
      globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M2 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
      rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
      flower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="12" r="2.5"/></svg>',
      wheat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V6"/><path d="M12 14c-3 0-5-2-5-4 3 0 5 2 5 4z"/><path d="M12 14c3 0 5-2 5-4-3 0-5 2-5 4z"/><path d="M12 9c-2.5 0-4-1.5-4-3.5 2.5 0 4 1.5 4 3.5z"/><path d="M12 9c2.5 0 4-1.5 4-3.5-2.5 0-4 1.5-4 3.5z"/></svg>',
      snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>',
      music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
      dove: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/></svg>',
      book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
      umbrella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"/></svg>',
      cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/></svg>'
    };

    const CAL_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>';

    // Index events by YYYY-MM-DD
    const BY_DATE = {};
    EVENTS.forEach(ev => {
      [ev.d26, ev.d27].forEach(d => {
        if (!d) return;
        if (!BY_DATE[d]) BY_DATE[d] = [];
        BY_DATE[d].push(ev);
      });
    });

    const STORAGE_THEME = 'shiguang.theme';
    const STORAGE_AUTO = 'shiguang.autoHoliday';

    // Sample the user's local wall clock, never a deployment/server clock.
    // Keep this mutable so a tab that remains open across midnight follows the
    // device's local date without requiring a reload.
    function sampleLocalClock() {
      const now = new Date();
      return { now, key: fmtDate(now) };
    }
    let clock = sampleLocalClock();
    let today = clock.now;
    let todayKey = clock.key;
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDateKey = todayKey;
    let activeCat = 'all';
    let searchQuery = '';

    const modal = document.getElementById('holidayCalendarModal');
    const openBtn = document.getElementById('calendarToggle');
    const closeBtn = document.getElementById('calCloseBtn');
    const prevBtn = document.getElementById('calPrevMonthBtn');
    const nextBtn = document.getElementById('calNextMonthBtn');
    const todayBtn = document.getElementById('calTodayBtn');
    const monthLabel = document.getElementById('calMonthLabel');
    const daysGrid = document.getElementById('calDaysGrid');
    const selectedInfo = document.getElementById('calSelectedInfo');
    const themeGrid = document.getElementById('holidayThemeGrid');
    const autoToggle = document.getElementById('autoHolidayToggle');
    const motif = document.getElementById('holidayMotif');
    const triggerIcon = document.getElementById('calTriggerIcon');
    const triggerLabel = document.getElementById('calTriggerLabel');
    const searchInput = document.getElementById('calSearchInput');
    const catPills = document.getElementById('calCatPills');
    const resultsList = document.getElementById('calResultsList');
    const filterCount = document.getElementById('calFilterCount');

    const CAL_TEXT = {
      "zh-CN":{title:"全球节日纪念日与主题",close:"关闭节日日历",prev:"上个月",next:"下个月",today:"回到今天",auto:"自动匹配今日节日",searchTitle:"全球节日与纪念日速查（支持中文、英文、国家或关键词）",search:"搜索：中秋 / Diwali / 地球日 / 钢琴 / Japan…",all:"全部",china:"中国与节气",global:"全球节日",intl:"国际纪念日",culture:"文化宗教",music:"音乐趣味",theme:"视觉主题库",todayMark:"今天",none:"当天无预设节日，可在下方搜索或切换任意主题。",count:"共 {count} 个节日/纪念日",apply:"应用",items:"项",noResults:"未找到匹配的节日或纪念日"},
      "zh-TW":{title:"全球節日紀念日與主題",close:"關閉節日日曆",prev:"上個月",next:"下個月",today:"回到今天",auto:"自動配對今日節日",searchTitle:"全球節日與紀念日速查",search:"搜尋：中秋 / Diwali / 地球日 / 鋼琴 / Japan…",all:"全部",china:"中國與節氣",global:"全球節日",intl:"國際紀念日",culture:"文化宗教",music:"音樂趣味",theme:"視覺主題庫",todayMark:"今天",none:"當天沒有預設節日，可在下方搜尋或切換任意主題。",count:"共 {count} 個節日/紀念日",apply:"套用",items:"項",noResults:"找不到符合的節日或紀念日"},
      en:{title:"Global Holidays, Observances & Themes",close:"Close calendar",prev:"Previous month",next:"Next month",today:"Today",auto:"Automatically match today's holiday",searchTitle:"Explore global holidays and observances",search:"Search: Diwali / Earth Day / Piano / Japan…",all:"All",china:"China & Solar Terms",global:"Global Holidays",intl:"International Days",culture:"Culture & Religion",music:"Music & Fun",theme:"Visual Theme Library",todayMark:"Today",none:"No preset observance on this date. Search below or choose a theme.",count:"{count} observances",apply:"Apply",items:"items",noResults:"No matching holidays or observances found"},
      ja:{title:"世界の祝日・記念日とテーマ",close:"カレンダーを閉じる",prev:"前の月",next:"次の月",today:"今日",auto:"今日の祝日にテーマを自動設定",searchTitle:"世界の祝日・記念日を検索",search:"検索：Diwali / Earth Day / Piano / Japan…",all:"すべて",china:"中国・節気",global:"世界の祝日",intl:"国際デー",culture:"文化・宗教",music:"音楽・イベント",theme:"ビジュアルテーマ",todayMark:"今日",none:"この日に登録された祝日はありません。検索するかテーマを選択してください。",count:"記念日 {count} 件",apply:"適用",items:"件",noResults:"一致する祝日・記念日はありません"},
      ko:{title:"세계 공휴일·기념일 및 테마",close:"달력 닫기",prev:"이전 달",next:"다음 달",today:"오늘",auto:"오늘의 기념일 테마 자동 적용",searchTitle:"세계 공휴일 및 기념일 검색",search:"검색: Diwali / Earth Day / Piano / Japan…",all:"전체",china:"중국 절기",global:"세계 공휴일",intl:"국제 기념일",culture:"문화·종교",music:"음악·재미",theme:"비주얼 테마",todayMark:"오늘",none:"이 날짜에 등록된 기념일이 없습니다. 검색하거나 테마를 선택하세요.",count:"기념일 {count}개",apply:"적용",items:"개",noResults:"일치하는 공휴일이나 기념일이 없습니다"}
    };
    function calText(key){const lang=window.__shiguangLanguage||"zh-CN";return (CAL_TEXT[lang]||CAL_TEXT["zh-CN"])[key]||CAL_TEXT["zh-CN"][key]||key;}
    function applyCalendarLanguage(){
      const lang=window.__shiguangLanguage||"zh-CN";
      const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
      set("calModalTitle",calText("title"));set("calCloseBtn","×");set("calPrevMonthBtn","‹");set("calNextMonthBtn","›");set("calTodayBtn",calText("today"));
      const close=document.getElementById("calCloseBtn");if(close)close.setAttribute("aria-label",calText("close"));
      const prev=document.getElementById("calPrevMonthBtn");if(prev)prev.setAttribute("aria-label",calText("prev"));
      const next=document.getElementById("calNextMonthBtn");if(next)next.setAttribute("aria-label",calText("next"));
      const auto=document.querySelector(".cal-auto-row span:last-child");if(auto)auto.textContent=calText("auto");
      const input=document.getElementById("calSearchInput");if(input){input.placeholder=calText("search");input.setAttribute("aria-label",calText("searchTitle"));}
      const headings=document.querySelectorAll(".cal-modal .theme-section-title");if(headings[0])headings[0].textContent=calText("searchTitle");if(headings[1])headings[1].textContent=calText("theme");
      if(catPills)catPills.querySelectorAll(".cal-cat-pill").forEach(btn=>btn.textContent=calText(btn.dataset.cat));
      const weekdays=document.querySelector(".cal-weekdays");if(weekdays){const days=lang==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:lang==="ja"?["日","月","火","水","木","金","土"]:lang==="ko"?["일","월","화","수","목","금","토"]:["日","一","二","三","四","五","六"];weekdays.innerHTML=days.map(d=>"<span>"+d+"</span>").join("");}
      renderCalendar();renderSelectedInfo(selectedDateKey);renderResults();
    }


    function fmtDate(d) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getEventsForDate(dateKey) {
      return BY_DATE[dateKey] || [];
    }

    function getAutoEnabled() {
      const v = localStorage.getItem(STORAGE_AUTO);
      return v === null ? true : v === 'true';
    }

    function detectTodayTheme() {
      const evs = getEventsForDate(todayKey);
      if (evs.length > 0 && THEME_MAP[evs[0].theme]) return evs[0].theme;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function refreshLocalClock() {
      const next = sampleLocalClock();
      if (next.key === todayKey) return;
      const wasViewingToday = selectedDateKey === todayKey;
      clock = next;
      today = next.now;
      todayKey = next.key;
      if (wasViewingToday) selectedDateKey = todayKey;
      if (!modal.classList.contains('hidden')) {
        if (wasViewingToday) {
          viewYear = today.getFullYear();
          viewMonth = today.getMonth();
          renderCalendar();
          renderSelectedInfo(todayKey);
          renderResults();
        } else {
          renderCalendar();
        }
      }
      if (getAutoEnabled()) applyTheme(detectTodayTheme(), false);
    }

    function applyTheme(themeId, persist = true, labelOverride = '') {
      const t = THEME_MAP[themeId] || THEME_MAP.light;
      document.body.setAttribute('data-theme', t.id);
      const root = document.documentElement;
      const vars = {
        '--background': t.bg, '--card': t.card, '--surface-subtle': t.subtle, '--surface-hover': t.hover,
        '--foreground': t.fg, '--muted-foreground': t.muted, '--tertiary': t.tertiary,
        '--border': t.border, '--border-strong': t.border_strong, '--primary': t.primary,
        '--primary-hover': t.primary_hover, '--primary-soft': t.primary_soft, '--primary-foreground': t.primary_fg,
        '--accent': t.accent, '--bg': t.bg_grad || t.bg, '--surface': t.card, '--text': t.fg,
        '--muted': t.muted, '--line': t.border, '--blue': t.primary
      };
      Object.entries(vars).forEach(([name, value]) => root.style.setProperty(name, value));
      window.dispatchEvent(new Event('themechange'));
      if (persist) localStorage.setItem(STORAGE_THEME, t.id);

      const displayName = labelOverride || t.name;
      if (motif) {
        if (t.kind !== 'base') {
          motif.classList.remove('hidden');
          motif.innerHTML = `${ICONS[t.icon] || ICONS.sparkle}<span>${displayName}</span>`;
        } else {
          motif.classList.add('hidden');
          motif.innerHTML = '';
        }
      }
      if (triggerIcon && triggerLabel) {
        if (t.kind !== 'base') {
          triggerIcon.innerHTML = ICONS[t.icon] || CAL_ICON_SVG;
          triggerLabel.textContent = displayName.length > 5 ? t.name : displayName;
          openBtn.title = `当前主题：${displayName}（点击打开全球节日日历）`;
        } else {
          triggerIcon.innerHTML = CAL_ICON_SVG;
          triggerLabel.textContent = '节日';
          openBtn.title = '全球节日日历与主题';
        }
      }
      renderThemeGrid();
    }

    function renderSelectedInfo(dateKey) {
      const evs = getEventsForDate(dateKey);
      const isToday = dateKey === todayKey;
      if (evs.length === 0) {
        selectedInfo.innerHTML = `
          <div class="cal-selected-left">
            ${CAL_ICON_SVG}
            <span>${dateKey}${isToday ? '（' + calText('todayMark') + '）' : ''} · ${calText('none')}</span>
          </div>
        `;
        return;
      }
      const itemsHtml = evs.map(ev => {
        const t = THEME_MAP[ev.theme] || THEME_MAP.peace;
        return `
          <div class="cal-selected-item">
            <div class="cal-selected-item-left">
              ${ICONS[ev.icon] || ICONS.sparkle}
              <div>
                <strong>${(window.__shiguangLanguage === "zh-CN" || window.__shiguangLanguage === "zh-TW") ? ev.zh : ev.en}</strong> <span class="cal-selected-meta">${(window.__shiguangLanguage === "zh-CN" || window.__shiguangLanguage === "zh-TW") ? ev.en : ev.zh}</span>
                <div class="cal-selected-meta">${calText(ev.cat)} · ${ev.region} · ${ev.note}</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-apply-theme="${t.id}" data-apply-label="${ev.zh}">${calText("apply")}「${t.name}」</button>
          </div>
        `;
      }).join('');
      selectedInfo.innerHTML = `
        <div style="width:100%;display:flex;flex-direction:column;gap:8px;">
          <div style="font-weight:600;">${dateKey}${isToday ? '（' + calText('todayMark') + '）' : ''} · ${calText('count').replace('{count}', evs.length)}</div>
          <div class="cal-selected-list">${itemsHtml}</div>
        </div>
      `;
      selectedInfo.querySelectorAll('[data-apply-theme]').forEach(btn => {
        btn.addEventListener('click', () => {
          applyTheme(btn.getAttribute('data-apply-theme'), true, btn.getAttribute('data-apply-label'));
        });
      });
    }

    function renderCalendar() {
      monthLabel.textContent = new Intl.DateTimeFormat(window.__shiguangLanguage || "zh-CN", {year:"numeric",month:"long"}).format(new Date(viewYear,viewMonth,1));
      daysGrid.innerHTML = '';

      const firstDay = new Date(viewYear, viewMonth, 1);
      const startDow = firstDay.getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

      for (let i = startDow - 1; i >= 0; i--) {
        const cell = document.createElement('div');
        cell.className = 'cal-day is-other';
        cell.innerHTML = `<span class="cal-day-num">${prevMonthDays - i}</span>`;
        daysGrid.appendChild(cell);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const key = fmtDate(new Date(viewYear, viewMonth, d));
        const evs = getEventsForDate(key);
        const isToday = key === todayKey;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-day' + (evs.length ? ' is-holiday' : '') + (isToday ? ' is-today' : '');
        btn.setAttribute('aria-label', evs.length ? `${key} ${evs.map(e => e.zh).join('、')}` : key);

        let badgeHtml = '';
        if (evs.length === 1) {
          const t = THEME_MAP[evs[0].theme] || THEME_MAP.peace;
          badgeHtml = `<span class="cal-day-badge"><i class="cal-dot" style="background:${t.swatch[1]}"></i><span class="cal-day-badge-text">${(window.__shiguangLanguage === "zh-CN" || window.__shiguangLanguage === "zh-TW") ? evs[0].zh : evs[0].en}</span></span>`;
        } else if (evs.length > 1) {
          const t = THEME_MAP[evs[0].theme] || THEME_MAP.peace;
          badgeHtml = `<span class="cal-day-badge"><i class="cal-dot" style="background:${t.swatch[1]}"></i><span class="cal-day-badge-text">${(window.__shiguangLanguage === "zh-CN" || window.__shiguangLanguage === "zh-TW") ? evs[0].zh : evs[0].en}+${evs.length - 1}</span></span>`;
        } else if (isToday) {
          badgeHtml = '<span class="cal-day-badge"><span class="cal-day-badge-text">${calText("todayMark")}</span></span>';
        }

        btn.innerHTML = `<span class="cal-day-num">${d}</span>${badgeHtml}`;
        btn.addEventListener('click', () => {
          selectedDateKey = key;
          renderSelectedInfo(key);
          if (evs.length) applyTheme(evs[0].theme, true, evs[0].zh);
        });
        daysGrid.appendChild(btn);
      }

      const rem = (7 - ((startDow + daysInMonth) % 7)) % 7;
      for (let d = 1; d <= rem; d++) {
        const cell = document.createElement('div');
        cell.className = 'cal-day is-other';
        cell.innerHTML = `<span class="cal-day-num">${d}</span>`;
        daysGrid.appendChild(cell);
      }
    }

    function renderResults() {
      const q = searchQuery.trim().toLowerCase();
      const matched = EVENTS.filter(ev => {
        if (activeCat !== 'all' && ev.cat !== activeCat) return false;
        if (!q) return true;
        return (
          ev.zh.toLowerCase().includes(q) ||
          ev.en.toLowerCase().includes(q) ||
          ev.region.toLowerCase().includes(q) ||
          ev.note.toLowerCase().includes(q)
        );
      });
      filterCount.textContent = `${matched.length} ${calText('items')}`;
      resultsList.innerHTML = '';
      if (matched.length === 0) {
        resultsList.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:14px;font-size:12px;color:var(--muted-foreground);">${calText("noResults")}</div>`;
        return;
      }
      matched.forEach(ev => {
        const dateStr = viewYear === 2027 ? ev.d27 : ev.d26;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-result-card';
        btn.innerHTML = `
          <div class="cal-result-left">
            ${ICONS[ev.icon] || ICONS.sparkle}
            <div style="min-width:0;">
              <div class="cal-result-title">${(window.__shiguangLanguage === "zh-CN" || window.__shiguangLanguage === "zh-TW") ? ev.zh : ev.en}</div>
              <div class="cal-result-sub">${ev.region} · ${ev.en}</div>
            </div>
          </div>
          <span class="cal-result-date">${dateStr.slice(5)}</span>
        `;
        btn.addEventListener('click', () => {
          const [y, m] = dateStr.split('-').map(Number);
          viewYear = y;
          viewMonth = m - 1;
          selectedDateKey = dateStr;
          renderCalendar();
          renderSelectedInfo(dateStr);
          applyTheme(ev.theme, true, ev.zh);
        });
        resultsList.appendChild(btn);
      });
    }

    function renderThemeGrid() {
      const activeId = document.body.getAttribute('data-theme') || 'light';
      themeGrid.innerHTML = '';
      THEMES.forEach(t => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'theme-card' + (t.id === activeId ? ' is-active' : '');
        btn.innerHTML = `
          <div class="theme-card-top">
            <span class="theme-card-name">${ICONS[t.icon] || ICONS.sparkle}<span>${t.name}</span></span>
            <span class="theme-swatches">${t.swatch.map(c => `<i style="background:${c}"></i>`).join('')}</span>
          </div>
          <span class="theme-card-date">${t.dateLabel}</span>
        `;
        btn.addEventListener('click', () => applyTheme(t.id, true));
        themeGrid.appendChild(btn);
      });
    }

    function openModal() {
      modal.classList.remove('hidden');
      openBtn.setAttribute('aria-expanded', 'true');
      renderCalendar();
      renderSelectedInfo(selectedDateKey);
      renderResults();
      renderThemeGrid();
    }

    function closeModal() {
      modal.classList.add('hidden');
      openBtn.setAttribute('aria-expanded', 'false');
    }

    openBtn.addEventListener('click', () => modal.classList.contains('hidden') ? openModal() : closeModal());
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    prevBtn.addEventListener('click', () => {
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      renderCalendar();
      renderResults();
    });
    nextBtn.addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      renderCalendar();
      renderResults();
    });
    todayBtn.addEventListener('click', () => {
      viewYear = today.getFullYear();
      viewMonth = today.getMonth();
      selectedDateKey = todayKey;
      renderCalendar();
      renderSelectedInfo(todayKey);
      renderResults();
    });

    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderResults();
    });

    catPills.querySelectorAll('.cal-cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeCat = pill.getAttribute('data-cat');
        catPills.querySelectorAll('.cal-cat-pill').forEach(p => p.classList.toggle('is-active', p === pill));
        renderResults();
      });
    });

    autoToggle.checked = getAutoEnabled();
    autoToggle.addEventListener('change', () => {
      localStorage.setItem(STORAGE_AUTO, String(autoToggle.checked));
      if (autoToggle.checked) applyTheme(detectTodayTheme(), true);
    });

    applyCalendarLanguage();
    window.addEventListener('shiguanglanguagechange', applyCalendarLanguage);

    // Initial theme bootstrap
    const savedTheme = localStorage.getItem(STORAGE_THEME);
    if (getAutoEnabled()) {
      applyTheme(detectTodayTheme(), false);
    } else if (savedTheme && THEME_MAP[savedTheme]) {
      applyTheme(savedTheme, false);
    } else {
      applyTheme(detectTodayTheme(), false);
    }
    // Sample often enough to catch the local midnight boundary, even when the
    // page stays open for days. The date itself always comes from new Date().
    window.setInterval(refreshLocalClock, 30 * 1000);
  })();