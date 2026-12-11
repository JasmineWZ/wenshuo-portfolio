# 朱文硕 · 作品集网站

## 🌐 在线站点（点击直达）

**👉 <https://jasminewz.github.io/wenshuo-portfolio/>**

> 影像 · 声音 · 故事 ｜ 一个纯静态、可直接部署到 GitHub Pages 的单页作品集
>
> 🔗 仓库：https://github.com/JasmineWZ/wenshuo-portfolio　｜　在线站点：https://jasminewz.github.io/wenshuo-portfolio/

## 站点内容

| 板块 | 内容 | 互动 |
| --- | --- | --- |
| 首页 Hero | 个人定位 + 影片剧照轮播 | 自动轮播、圆点/前后切换、悬停暂停 |
| 关于我 | 简介、技能标签、简历数据 | 滚动数字动画、标签悬停 |
| 走过的时间 | 教育 / 实习 / 校园&项目 | 三组标签切换 |
| 影像作品 | 5 部本地视频（可离线播放） | 分类筛选、点击弹窗播放、键盘可操作 |
| 音乐策划 | 《昭昭此月》《燕赴堂前》《同枝》 | 内嵌 B站官方播放器、唱片旋转、歌词展开、音乐平台链接 |
| 幕后与手稿 | 剧照 19 / 勘景 7 / 分镜 22 | 分类切换、瀑布流、灯箱（左右键、触屏滑动、Esc） |
| B站 / 联系 | @舟吾施 主页、邮箱、电话 | 复制邮箱 + Toast 提示 |

## 文件结构

```
portfolio-site/
├── index.html              # 页面结构与全部文案
├── styles.css              # 设计 token + 响应式样式（移动优先）
├── script.js               # 全部交互逻辑
├── DESIGN.md               # 设计系统规范（色彩/字体/断点/组件/无障碍）
├── README.md
├── .gitignore
├── assets/
│   ├── videos/             # 5 部转码后的 H.264 mp4（12–73 MB，均 <100 MB）
│   ├── posters/            # 视频封面帧
│   └── images/             # 剧照、勘景、分镜（压缩为 web 尺寸）
│       ├── portraits/  locations/  storyboard-production/  storyboard-spring1918/
│       └── music-zhaozhao.jpg / music-yanfu.jpg / music-tongzhi.jpg   # 音乐平台正式发行封面
└── scripts/compress_videos.sh   # 素材转码脚本（可复现）
```

## 本地预览

```bash
cd portfolio-site
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 部署到 GitHub Pages

1. 把本目录推送到 GitHub 仓库（本会话已完成推送）。
2. 仓库 → Settings → Pages → Build and deployment → Source 选 `Deploy from a branch`，分支选 `main` / 目录选 `/ (root)`。
3. 保存后约 1–2 分钟即可通过 `https://<用户名>.github.io/<仓库名>/` 访问。

## 素材与来源说明

- **视频**：来自 `Portfolio 2/video/` 的 5 个原始文件，用 ffmpeg 重新编码（H.264 / 720p–1080p / faststart），以满足 GitHub 单文件 100 MB 限制并支持网页流式播放。原始文件未改动。
- **图片**：来自 `movie still/` 与 `Storyboard/`，等比压缩至最长边 1400px、JPEG 质量 80。
- **《昭昭此月》**：花亦山心之月 · 文司宥原创同人曲，演唱 沈谧仁（此间不语），策划 舟吾施。B站完整版 `BV11mJ56KEnz`；已核验的歌曲页：酷我 `593481130`、酷狗单曲 `195301946-91`。
- **《燕赴堂前》**：夜逸原创同人曲，演唱 卡修Rui / 流浪的蛙蛙（feat. 阿黎Yuri），策划 舟吾施。B站正式版 MV `BV1hgxE6zExV`（2026-10-29 发行当天投稿，3:35）；封面取自音乐平台正式发行版本（网易云 3200×3200 原图压缩）；已核验的歌曲页：QQ音乐 `004SPKTA28auYy`、网易云 `3454915323`，酷狗为站内搜索页。
- **《同枝》**：花忱原创同人曲，演唱 大C，策划 舟吾施。B站正式版 MV `BV1k3CgzoEKC`（2026-12-07 投稿，3:37）；封面取自网易云音乐正式发行版本（歌曲 ID `3470333438`，原图 3554×3554 压缩为 900×900）；已核验创作阵容：作词 秦知愿、作曲 阿黎Yuri、编曲/制作人 施慕珺、混音/母带 周重人_Joe、和声 清潇Lanoiah / 大C、画师 东六打。QQ音乐/酷狗未查到可靠单曲 ID，使用站内搜索页。
- **B站主页**：`https://space.bilibili.com/280361149`（账号「舟吾施」，签名「ESTP编导生（港硕忙碌版）」）。
- 简历数据来自《朱文硕简历.pdf》：GPA 3.62、毕设 91、B站 74 稿 / 193.2 万播放 / 6021 粉、24 条文旅宣传视频等。

> 若后续想替换视频或图片，保持 `assets/` 下的文件名不变即可；修改文案直接编辑 `index.html`。
