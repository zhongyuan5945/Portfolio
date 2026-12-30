# Editorial / Swiss × Cinematic 主页作品区

作品区采用白底 Editorial / Swiss × Cinematic 排版。独立项目、摄影、游戏与视频使用同一个展开组件，并按屏幕宽度调整默认数量。首页策展与分类页日期排序分开管理，项目原始数据、导航、Hero 和详情内容保持不变。

首页使用统一 `HomeHero`，原始新年 GIF 按 1:1 比例自然占高，最大宽度 1600px。1024px 以上姓名与介绍叠加在图片底部两侧；768–1023px 改为左下纵排；小于 768px 时同一份姓名和介绍移至 GIF 上方。768–1023px 且视口高度不足 480px 的手机横屏也采用独立文字布局。作品说明在 640px 以上叠加于右上，更窄时移至图片下方说明行，避免遮挡动画。字号和间距使用容器单位与 `clamp()`，不固定 Hero 高度。没有独立新年栏目、重复 H1 或姓名卡片，默认不加遮罩、边框、圆角或阴影。图片及作品说明使用单一内部链接前往 Dessins，首屏图片 eager／high 加载，跨断点及语言切换复用同一图片元素。作品资源、三语提示、跳转、颜色、叠加位置、局部渐变和显示开关集中在 `data/homeHero.ts`；永久身份信息仍读取现有翻译。Hero 后方作品分组及排序不变。

## 排版规则

- 作品区使用白底，分类之间采用细线与留白，分类标题保留现有字体；未调整的项目组继续使用网格内介绍，摄影和视频介绍放在画廊上方。
- 印刷、独立项目和视频在桌面 1024px 以上使用四列紧凑网格。Isshin Ramen 继续以 `featuredImages` 独占一行，GIF 与 A6 Mockup 按原始比例组成约 5:8 双列，640px 以下纵排；Bonprint 随后使用常规卡片。
- Animation 的顺序仍为 Dior — Fall 2027、Christian Dior’s Night in Color、Dry、Dance Battle。第二个 Dior 使用两列两行的精选面积，排序与精选互不绑定。
- 首页 Arts visuels 恢复为 `Dessin, illustration et bande dessinée` 和 `Photos` 两组。Black Cat 在合并组中首先展示并使用精选面积，其余作品保留日期顺序。摄影默认只显示 Enfants au musée 与 Jardin，最大宽度 960px，展开后其余系列按原顺序追加。
- 游戏中的现有项目名为 Debond，ID 为 `debond`，使用精选面积。Dry 和 Dance Battle 仍属于 Animation。
- 平板使用两列，主要精选项目跨两列；手机使用单列及紧凑的次要图片画布，摄影保持双列。均以 contain 保留完整构图。桌面策展网格按 DOM 顺序安排跨列、跨行，不采用 dense 回填改变阅读顺序。
- 图片按实测比例预留空间，极端长幅使用有界画布和 `object-fit: contain`，完整构图保留。大图使用更大的响应式图片候选，所有作品缩略图延迟加载。
- 项目编号在分类内顺序生成；原名称、类型、年份与箭头在图片上方保持可见。图片和文字属于同一链接。悬停缩放 1.025、过渡 250–300ms，减少动态效果时关闭变换。
- 印刷展示 Isshin Ramen 与 Bonprint 两个独立项目，Bonprint 店铺保留在原详情页；摄影按独立系列展示；绘画、漫画和插画不拆散原图片集。
- 主页视频使用静态封面，直接进入既有 `/video-references/:id` 详情地址。原 `/video-references?video=<id>` 页面及页内播放继续兼容，详情视觉未修改。

## 分批展开与收起

| 分组 | 桌面默认／追加 | 双列默认／追加 | 窄屏默认／追加 | 当前总数 |
| --- | --- | --- | --- | --- |
| Impression / Print | 8 / 8 | 4 / 4 | 2 / 2 | 2 个独立项目 |
| Projets indépendants | 4 / 全部 | 4 / 全部 | 2 / 全部 | 12 个项目 |
| Photos / Photography | 2 / 4 | 2 / 4 | 2 / 2 | 9 个独立系列 |
| Univers ludiques | 4 / 全部 | 3 / 全部 | 2 / 全部 | 5 个项目 |
| Video / Motion | 8 / 8 | 4 / 4 | 2 / 2 | 43 个视频 |

断点沿用现有网格：窄屏小于 640px；双列为 640–1023px；桌面为 1024px 及以上。数量和每次追加均由 `homepageGallery.ts` 的 `responsiveCounts.mobile`／`tablet` 配置，`ProjectSections` 复用 `useGalleryColumns` 监听屏幕变化。

主页默认渲染窄屏 19 张、双列 24 张、桌面 29 张卡片，全部展开为 80 张；Isshin 双图只计一个项目。Animation 的 4 项、印刷 2 项、绘画／插画／漫画 5 项均默认完整显示。独立项目默认前 4 项为 Bonprint 标识、Typo Zorigami、Verrol、Dusk；手机为前 2 项。游戏默认桌面显示 Debond、CIGG-Z、Fragment、The Lost Mountain，平板前三项、手机前两项。完整分类页与详情不受展开数量限制；印刷当前总数不足阈值，因此不出现无意义的展开按钮。

共用 `ExpandableProjectGallery` 根据 `PortfolioGroup.homepageGallery` 控制数量和布局，预设集中在 `data/homepageGallery.ts`。数量超过默认值时提供 Show Less；到最后一批隐藏 Show More；总数不超过默认值时没有按钮。按钮沿用法／英／中文翻译，细线上方留白、透明背景、48px 触摸高度、250ms 箭头过渡。

每个分组使用自己的主页查询参数（例如 `visible_impression=16`），更新时保留其他参数，不新增历史记录或重置滚动。进入详情再返回会恢复展开数量。显式展开的数量按绝对值保存，横竖屏切换或跨断点时不重新按批次取整、不减少已经展示的项目；默认状态则随屏幕更新。Show Less 恢复当前屏幕的默认数量。收起以仍保留的底部操作栏作为滚动锚点，补偿被删除内容的高度；已由浏览器保持位置时不重复移动。收起后焦点保留在 Show More，键盘展开后焦点进入第一张新增卡片。

只对可见数据切片进行渲染，隐藏项目没有图片元素或播放器；数据在本地一次读取。稳定的项目 ID 和画廊组 key 保留已有卡片，新批次才播放 250ms 淡入和 8px 上移。启用 `prefers-reduced-motion` 时关闭新增动画与箭头位移，不使用固定高度或 max-height 动画。

## 数据与维护

`portfolio.ts` 从原数据派生分组，首页专属配置集中在 `homepageCuration.ts`：`firstProjectIds` 管首页优先顺序，`featuredProjectIds` 管精选，`featureSpan` 管桌面跨度，`layoutVariant` 管网格，`gallery` 引用展开预设。项目封面和 Isshin 附加图片仍使用既有项目数据。`homepageGallery.ts` 管数量、响应式预设及 `revealAll`，`editorialLayout.ts` 管按顺序且无重叠的网格位置。组件中没有按作品名称判断的特殊布局。

独立 Arts visuels 页面恢复 Git 历史中的 `CategoryWork` 普通项目网格与 Photos 汇总入口，桌面／平板双列、手机单列。`visualArtsCategory.ts` 单独配置固定顺序：Dessins、Black Cat、Jeu de société、Dry（`dry_bd`）、La Tour，然后是 Photos。Photos 进入原 `/work/arts-visuels/photo`，保留其 9 个系列、展开、灯箱及原内部排序；不再把全部摄影系列平铺到总览页。首页的分组、精选、顺序及展开配置不受影响。项目资料、原新年 GIF 与 `/project/dessin` 路由保持不变。

`editorialImageMetadata.json` 保存实际缩略图宽高及 YouTube oEmbed 标题接口返回的标题。当前 43 个视频标题均已从原链接刷新。`videoTitles.ts` 集中读取缓存，主页卡片、图片 alt、旧视频列表和详情首帧使用相同的真实标题；`useVideoTitle` 不再把缓存标题覆盖为 `Video NN`／`Short NN`。

主页不为标题批量发起网络请求，也不初始化播放器。有缓存的视频详情直接复用缓存；只有没有缓存的旧编号视频在需要显示时才通过 oEmbed 获取标题，最多同时三条请求。明确填写的真实项目标题继续优先使用。新增作品若暂未同步缓存，显示平台名称而非编号占位标题；刷新失败保留已有缓存。

新增项目后，主页自动生成入口和编号。可运行：

```text
node scripts/collect-editorial-images.mjs
```

该命令只读取小尺寸缩略图与标题元数据，刷新尺寸缓存，不下载视频或替换作品。没有缓存的新图片仍有默认比例并使用 contain 显示，不需要修改主页 JSX。只更新已测量封面的 YouTube 标题可运行 `node scripts/collect-editorial-images.mjs --titles-only`；新增或替换封面后运行完整命令，同步新封面的尺寸及真实标题。标题刷新失败会保留原有缓存并报告失败记录。

## 本次文件

| 文件 | 改动 |
| --- | --- |
| `src/app/data/homepageCuration.ts` | 新增首页专属精选、排序、跨度及展开预设入口 |
| `src/app/data/homepageGallery.ts` | 独立项目、摄影、游戏的默认数量与展开方式 |
| `src/app/data/portfolio.ts` | 恢复合并艺术组，应用首页配置 |
| `src/app/data/editorialLayout.ts` | 按顺序安排精选跨度 |
| `src/app/components/ProjectSections.tsx`、`ExpandableProjectGallery.tsx`、`EditorialProjectGrid.tsx` | 复用展开组件并传递策展配置 |
| `src/app/pages/CategoryWork.tsx`、`src/app/data/visualArtsCategory.ts` | 恢复独立页原项目卡片和 Photos 层级，固定六个入口顺序，与首页配置分离 |
| `src/styles/editorial.css` | 响应式精选网格及紧凑摄影组合 |
| `scripts/check-portfolio.mjs` | 默认精选、无重叠、批次、跨断点、完整分类页检查 |
| `docs/portfolio-maintenance.md`、本文件 | 记录最新主页维护规则 |

## 浏览器复核

首页的 Chrome 24 组三语布局与展开交互记录保存在忽略提交的 `reports/homepage-curation-v2-browser.json`。恢复后的 Arts visuels 分类页检查 320／390／768／820／1024／1440px 的三语，共 18 组，验证六个入口顺序、原单双列网格、项目链接、Photos 键盘／触摸跳转、系列展开收起、灯箱与返回路径。最新记录见 `reports/arts-category-restore-browser.json` 与 `reports/arts-restored-*.png`。快照确认首页 HTML、其他分类页输出、37 个项目、全部翻译、Hero 和首页策展配置均保持不变。

未提交、推送或部署。
