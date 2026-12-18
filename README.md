# Christmas Love Letter

一棵可以拆开的圣诞树。点击礼盒拆封，镜头缓缓推近，灯串逐层亮起，
雪落下来，最后展开一封写给 TA 的信，背景音乐随之响起。

纯前端实现：Three.js 实时渲染的粒子圣诞树、电影式镜头运动、
手写体信件、代码合成的音效与音乐。构建产物是一个自包含的
`index.html`，字体、信纸、手写字库、音乐全部内嵌，
丢到任何静态托管就能跑，不需要服务器。

## 快速开始

```bash
npm install
npm run build   # 生成 dist/index.html，双击即可打开
```

## 部署到 Vercel

项目已内置 Vercel 构建配置，仓库里有两种导入方式，任选其一：

1. **把本目录（`christmas-love-letter-main`）作为仓库根**：在 Vercel
   导入仓库后无需任何额外设置，直接 Deploy。`vercel.json` 会执行
   `npm run build`，并把 `dist/` 作为静态输出目录。
2. **把上层目录（含本目录的仓库）作为根**：上层目录的 `vercel.json`
   会把构建转发到本目录，产物路径指向 `christmas-love-letter-main/dist`。

也可以用命令行直接部署：

```bash
npm i -g vercel
vercel          # 首次部署，按提示登录并关联项目
vercel --prod   # 发布到生产环境
```

构建产物是单个自包含的 `dist/index.html`（字体、音效、信纸、手写字库
全部内嵌），Vercel 只做静态托管，不需要 Serverless Function 或数据库。

## 写你自己的信

打开 `src/page.html`，把这一行：

```html
<script id="personal" type="application/json">null</script>
```

换成你的内容（改完重新构建，或直接改构建好的 `dist/index.html` 里同一处）：

```html
<script id="personal" type="application/json">
{"to":"收信人","from":"署名人","message":"信件正文","theme":"gold"}
</script>
```

- `theme`：`gold` 香槟金 / `blue` 极光蓝 / `pink` 樱花粉
- 可选 `design` 字段控制树形、挂饰、灯光颜色等，结构见
  `shared/design.js` 的 `DEFAULT_DESIGN`，不填用默认设计。

## 玩法

- 点击礼盒拆封，长按可以蓄力，沿缝划开也可以
- 拖动旋转视角，轻点绽放星光
- 底部可切换机位（全景 / 仰望 / 俯瞰 / 特写）和灯光配色
- 点树顶的星星或「打开圣诞来信」展信，右上角可开关音乐与音效

## 性能

渲染有预算上限，按设备能力自动降档：手机上减少粒子与特效，
保证不掉帧；iOS 与微信内置浏览器有专门的适配。

## 目录

- `src/` 场景源码（Three.js 场景、粒子、镜头、信件渲染、音乐）
- `shared/` 设计参数与问候语
- `assets/` 音乐、信纸、手写字库、图标（二进制素材以 `.b64`
  文本存放，构建脚本自动解码）
- `tools/pack.cjs` 把所有资源内嵌打包成单个 HTML
- `vercel.json` Vercel 构建与静态输出配置（构建产物输出到 `dist/`）

## 授权

代码采用 MIT 许可证（见 LICENSE）。Three.js、Great Vibes、
Cormorant Garamond、龙藏体、Pinyon Script 均为开源库/字体，
许可证随构建产物内嵌。音乐与信纸素材不在 MIT 授权范围内，
请自行确认使用范围。

## 社区

本项目在 [LINUX DO](https://linux.do) 社区分享推广，感谢佬友们的反馈与支持。
