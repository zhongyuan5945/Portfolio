# 作品数据维护

主页从现有数据自动生成，不需要手动添加卡片 JSX。四个分类及顺序由 `src/app/data/portfolio.ts` 的 `categoryOrder` 定义；原标题和三语分类说明仍在 `i18n/translations.ts`。当前主页采用白底 Editorial Grid，规则和本次文件清单见 [editorial-homepage.md](editorial-homepage.md)。

## 首页精选作品 Hero

`components/HomeHero.tsx` 合并首页姓名介绍与新年作品，`pages/Home.tsx` 只保留这一处 Hero，随后连接原作品分类。当前 GIF 使用已有 `bonneAnnee2027` 的原始地址和 1080 × 1080 尺寸，不加转换参数；按原比例随内容自然占高，不锁定视口高度。图片使用 eager 和 high 优先级，并预留比例空间。姓名与两段介绍继续读取 `translations.home`，三语原文不变。

后续手动更换 `data/homeHero.ts`：`media` 配置资源类型（gif／image／video）、地址、原始宽高、三语 alt 及可选视频 poster；`title`、`prompt` 配置作品三语文案，`to` 配置内部跳转，`textColor` 设置叠加文字颜色，图外文字沿用深色。`showTitle`／`showPrompt` 可独立隐藏季节文案；`overlays.greeting`、`overlays.identity` 控制叠加位置，`columns`／`areas`／`mobileAreas` 控制姓名与介绍的分栏及纵排顺序，`introductionWidth`／`introductionAlign` 控制桌面介绍，`stackedIntroductionWidth` 控制纵排时的最大行宽。`gradient` 控制图片底部局部渐变的开关、透明度、颜色及高度，当前关闭。没有自动下线或定时替换。

三个文字区域均为独立 HTML，姓名和介绍在 DOM 中位于作品链接之前，只维护一份 H1、介绍和媒体。1024px 以上保持姓名左下、介绍右下且底部对齐；768–1023px 改为左下纵排；小于 768px 时文字在 GIF 上方自然排列。768–1023px 且视口高度小于 480px 时同样使用独立文字布局。640px 以上作品祝福及提示叠加于右上；更窄时放在 GIF 下方的简洁说明行，避免浮现的年份和展开的纸箱碰到文字。图片不裁切、不锁定屏高，也不通过缩放整个 Hero 适配窄屏。

`styles/home-hero.css` 使用容器查询单位 `cqi` 与 `clamp()` 管理字号和间距，保留原 Silkscreen 姓名字体。手机姓名 30–56px、介绍 15–17px；平板姓名 36–52px、介绍 14–16px；桌面姓名 44–84px、介绍 15–18px。内容宽度限制为 1600px，姓名实际最大约 81.6px。深色文字适应黄色背景，默认不加渐变。作品保持单一 React Router Link，叠加身份层允许指针穿透；悬停提示下划线，键盘焦点使用内描轮廓。现有 Dessins 卡片、2027 作品和历年画廊数据保持原样。

响应式检查：Chrome 覆盖 320／360／375／390／430／768／820／1024／1280／1440／1920／2560px，以及 639／640／767／1023px 边界和 667×375、844×390、915×412 横屏，共 57 个三语布局；检查单一 H1、原比例、无横向溢出、字号、跨断点及语言切换 DOM 复用、原生 GIF 动画、叠加文字点击穿透、键盘 Enter／焦点及触摸跳转。768px 的三语逐帧截图覆盖全部 14 帧，其余关键宽度检查纸箱展开和年份浮现的第 10／12 帧。数据快照确认 37 个项目、全部分组及所有三语原文完全保留。记录见忽略提交的 `reports/responsive-hero-browser.json`、`reports/responsive-hero-cycle.json`、`reports/responsive-hero-data.json` 与 `reports/responsive-*.png`。

## 普通项目与摄影系列

1. 在 `data/projects.ts` 的 `projectsData` 添加项目记录，填写唯一 `id`、原名称、年份、作者、类型、分类和法／英／中文说明。
2. 在 `data/projectImageData.ts` 的 `projectImageUrls` 中，以同一个 `id` 添加完整图片数组。数组顺序就是详情页和灯箱的顺序。
3. 摄影系列使用 `category: 'arts-visuels'` 和 `subcategory: 'photo'`，会自动进入主页 Photos 分组及旧摄影页面。
4. 可选 `thumbnailImage` 指定代表图；默认优先选择第一张静态图片。详情完整保留 GIF。真实图片数量会自动计算。

项目地址始终是 `/project/<id>`。已发布的 ID 应保持稳定；同名项目也应使用不同 ID，例如现有 `dry_bd` 和 `dry`。

## Animation 策展顺序及动态封面

Dry（`dry`）和 Dance Battle（`dance-battle`）使用 `category: 'projets-graphiques'`、`subcategory: 'animation'`，不再属于 Univers ludiques。详情 URL、日期、三语介绍、画廊及视频保持原样；Arts visuels 中的漫画 `dry_bd` 不受影响。

`projects.ts` 的 `animationCuration` 集中配置顺序：Dior — Fall 2027、Christian Dior’s Night in Color、Dry、其他动画、Dance Battle。分类数据仅重排动画所占位置，其他项目继续保持原有时间顺序。主页、Projets graphiques、Animation 子分类及动画详情的前后导航共用这一顺序。`/work/projets-graphiques/animation` 复用 `CategoryWork` 模板，入口位于主页 Animation 标题及 Projets graphiques 页面。

Dry 通过 `thumbnailImage` 使用原始 `Dry/start.gif`，以完整构图显示，不添加图片转换或响应式静态缩略图；`thumbnailFallbackImage` 保存之前的 `Dry/affiche_c-01.png`。封面加载失败时复用 `ImageWithFallback`，主页、分类及关联项目卡片均支持回退。原有 `coverImage`、详情页首图和画廊数组不变。GIF 原始尺寸 1280 × 1280，已加入主页尺寸缓存。

本地检查：`npm run check`、`npm run build` 通过。Chrome 验证 1440、800、390、320px、三语路由切换、动画帧变化、首页／分类顺序、前后项目导航，以及 HTTP 503 时的静态封面回退和重新进入页面后的恢复。数据快照确认全部 37 个项目仅有授权字段变化，其他分组和内容保留。记录位于忽略提交的 `reports/animation-browser.json` 和 `reports/animation-data-check.json`。

## 店铺与父项目

在 `data/impressionShops.ts` 添加独立店铺记录。填写唯一 `id`、名称、`YYYYMM` 日期及按展示顺序排列的 `images`，可补充地址、三语说明和 `thumbnailImage`。

Bonprint 继续使用 `/project/impression`，店铺深链接为 `/project/impression?shop=<id>`。店铺选择网格、完整画廊及灯箱保持原样；主页 Print / Impression 现在展示独立项目封面，按时间排列 Isshin Ramen、Bonprint，不再把店铺卡片作为这一层的项目。新的店铺集合项目仍可通过 `shops` 引用自己的数据数组。

## 多分组的系列

使用项目的 `galleryGroups: [{ name, images }]` 定义顺序和归属。每个分组可以有任意数量的图片；主页仍只有一张项目卡片。现有 Dessins 引用 `dessinSubcategoryImages`，五个分组的顺序在项目记录中定义。

## Isshin Ramen 独立印刷案例

新项目地址为 `/project/isshin-ramen`，数据集中在 `src/app/data/isshinRamen.ts`。项目日期为 `2026-12-20`，`subcategory: 'print'`；Bonprint 保留 ID `impression` 和所有 36 家店铺，只明确其显示名称、Print 归属及独立封面。首页分组仍使用 `impression` 作为稳定标识，包含两个独立项目：Isshin 占完整一行，随后是常规紧凑 Bonprint 卡片；原有查询参数不会导致其他分组状态丢失。

单封面视图通过独立的 `thumbnailImage` 使用营业时间表 GIF（1000 × 1200，965147 字节，4 帧）。首页通过可选的 `featuredImages: [hours, flyerMockup]`，直接引用详情数据中的 GIF 和 A6 Mockup（2000 × 1500），不重复定义素材。整个组合是一张项目卡片和一个链接，标题、副标题、年份仅显示一次。640px 以上按两张图的实际比例分配约 5:8 的列宽、等高显示；手机纵排。GIF 保留原地址及动画；PNG 使用响应式缩略图，均以 contain 保留完整构图并延迟加载。其他单图与视频卡片不启用该字段。

项目的可选 `caseStudy` 使用四个章节及结构化 `rows`，每张图片共用一份原始 `src`、实测宽高和三语 alt。`ProjectCaseStudy` 复用现有字体、容器、网格与图片组件；点击图片仍打开原详情页的 Lightbox。第一张 GIF 提前加载且只展示一次，其余 PNG 根据显示宽度请求优化版本并延迟加载。A6 为 Mockup 大图后接正反面双列；好评卡 Mockup 限宽 760px、原图组合限宽 1000px；A3 为 Mockup、双列原图、另一张 Mockup 和横向配料总览，保留不同构图。

12 个给定源路径均保持原文件名，没有 `updatedAt`。核查时三张 A3 原图（`isshin_A3_2p_v2_20261202_1.png`、`isshin_A3_2p_v2_20261202_2.png`、`isshin_A3_20261126_v2.png`）无参数访问返回 HTTP 400，但尺寸优化版本正常。因此这三张图配置了经过验证的 `fullSizeSrc`（3200px、q-95），用于高清灯箱；其余九张使用原始资源作为完整图片。媒体检查脚本会检查实际用于高清查看的地址。未下载或上传新的项目素材。

验证通过：`npm run check`、`npm run build`，以及 Chrome 中全部 12 张图片及 12 个灯箱条目、GIF 动画、三语、1440／800／390／320px、封面排序与站内跳转、Bonprint 旧店铺深链接。比较更新前快照，除授权的 Print 组织与 Bonprint 名称／封面字段外，所有既有项目和其他分组保持不变，包括 Dior、新年贺图、Dessins、Dry 和 Dance Battle。资源核查与浏览器结果分别在忽略提交的 `reports/isshin-media.json` 和 `reports/isshin-browser.json`。

## 首页策展与 Arts visuels 分类页

首页 Arts visuels 包含 `drawing-and-comics`（Dessin, illustration et bande dessinée，5 项）与 `photos`（9 项）两组，复用原三语名称。首页配置集中在 `homepageCuration.ts`，顺序、精选、网格跨度与展开数量各自独立，实际封面资源继续来自项目记录。Black Cat 首先并以较大面积展示；摄影默认展示 Enfants au musée 与 Jardin，剩余摄影按原日期顺序追加。摄影组合最大宽度 960px，保持补充性的视觉权重。

同一配置还管理 Animation 的 Night in Color、印刷的 Isshin Ramen 双图及游戏的 Debond。动画顺序不变；Debond 是项目原名，不改为 Deband。其他项目内容、分类、日期及封面不变。

独立 `/work/arts-visuels` 恢复 Git 历史（`921fe4e`）中普通项目卡片加 Photos 汇总入口的组织形式，沿用原双列网格、4:3 画布、文字与悬停样式，手机为单列。唯一的主动策展调整是固定顺序：Dessins、Black Cat、Jeu de société、Dry（`dry_bd`）、La Tour、Photos。项目顺序由独立的 `visualArtsCategory.ts` 管理，Photos 始终在项目之后；不读取首页精选配置，也不根据日期重排。Photos 封面恢复为原摄影图片池中选取的作品，进入原 `/work/arts-visuels/photo`，保留 9 个系列及其内部排序、展开、灯箱和返回路径。原 `/project/dessin`、2027 GIF 和历年贺图均保留。没有重新创建项目或摄影详情。

首页已有检查覆盖三语、320／390／640／820／1024／1280／1440／1920px、精选面积、独立展开收起、无重复项目、焦点、滚动补偿、跨断点状态和链接。本次独立页恢复检查覆盖 320／390／768／820／1024／1440px 三语共 18 组布局、六个入口顺序、Photos 原系列交互与灯箱。快照确认首页和其他分类页 HTML、37 个项目、全部翻译、Hero 与首页配置完全不变。分类页最新记录见忽略提交的 `reports/arts-category-restore-browser.json`、`reports/arts-category-restore-data.json` 与 `reports/arts-restored-*.png`；首页记录保留在 `reports/homepage-curation-v2-*.json`。

## 视频

独立视频：在 `data/videoReferences.ts` 添加唯一 `id`、准确标题、平台、来源 `url`、静态 `thumbnail`、ISO 格式 `publishedAt` 和可选三语 `description`。主页和视频页自动按日期排序。主页直接链接既有 `/video-references/<id>` 详情；原 `/video-references?video=<id>#video-player` 页面继续保留原说明与页内播放。

优先直接填写真实标题。主页显示编号、名称、年份和静态封面，不运行标题接口。`videoTitles.ts` 让主页、旧视频页、详情标题和 alt 共用 `editorialImageMetadata.json` 中的 YouTube 来源标题；历史 `Video NN` / `Short NN` 不再显示在作品入口。详情优先使用缓存，无缓存时按需获取，最多同时请求三条；失败不覆盖已知标题。

已测量封面的标题可以运行 `node scripts/collect-editorial-images.mjs --titles-only` 刷新；新增或更换视频封面后运行完整的 `node scripts/collect-editorial-images.mjs`，同时写入封面尺寸和真实标题。抓取针对全部 YouTube 链接，失败保留旧缓存并报告记录。原视频 ID、详情地址、来源 URL、日期和说明不改变。

普通项目附带视频：可继续使用原 `videoUrl`，或使用 `videos` 数组，例如：

```ts
videos: [
  { kind: 'file', src: '原视频地址', poster: '静态封面地址', placement: 'before-gallery' },
  { kind: 'embed', src: '原嵌入地址', poster: '静态封面地址', title: '原视频标题' }
]
```

`placement` 默认在画廊后方。普通项目附带视频点击后才创建播放器；原视频页仅为 `video` 参数指定的作品创建一个播放器，切换或关闭会卸载此前的播放器。视频文件和 iframe 都不会自动播放。独立视频支持自动转换 YouTube 普通链接和 Shorts 链接；来源 URL 保留在数据中，播放入口使用页面内嵌入。新增其他平台需在 `getVideoEmbedUrl` 增加对应适配。

## 动画循环项目与 Dior — Fall 2027

`src/app/data/diorFall2027.ts` 集中管理新项目的日期、三语名称／介绍／职责、原始 MP4、帧缩略图、制作团队和 Instagram 帖子。项目地址为 `/project/dior-fall-2027`，仍由现有 `ProjectDetail` 和 `/project/:id` 路由展示；该详情路由沿用视频详情的延迟载入方式。项目的 `subcategory: 'animation'` 使其自动进入首页 Projets graphiques 的 Animation 分组。日期为 `2026-12-12`，`year` 为制作年份 `2026`；Fall 2027 是系列名称。排序保留原来的年份倒序，再以可选 ISO `date` 为同年份的排序依据，已有项目之间的顺序不变。

可选 `coverVideo: { src, poster, width, height }` 只影响明确配置它的项目。`LoopVideo` 在首页、分类卡片及详情核心视觉中复用，使用 `autoPlay`、`loop`、`muted`、`playsInline`，不显示控件，画面使用 contain。MP4 在进入可视区域后才附加到 video，滚出屏幕或标签页隐藏时暂停；重新可见时继续，卸载时暂停并释放资源。普通图片项目和点击播放的视频维持原行为。备用封面使用 ImageKit 官方的 [`/ik-thumbnail.jpg` 视频帧接口](https://imagekit.io/docs/create-video-thumbnails)，没有 Instagram CDN 依赖。自动播放被阻止时，详情页提供手动播放；媒体失败时保留帧图和视频原链接。

`localizedTitle`、`localizedType`、`role`、`description` 复用现有语言上下文；日期通过 `Intl.DateTimeFormat` 和 UTC 格式化。`credits` 只维护一份人员／链接，职责名称取现有翻译表。品牌、工作室及人员链接都在新标签页打开。

`InstagramPosts` 使用[官方嵌入脚本及 `instgrm.Embeds.process()`](https://developers.facebook.com/documentation/instagram-platform/oembed)，每条帖子接近可视区域时才初始化，全站共用一份脚本及加载 Promise。嵌入 DOM 放在 React 不接管子节点的容器中；切换语言保留既有实例，离开路由时清空容器。三个帖子保留给定顺序，采用自适应列网格，窄屏纵排；容器负责限制官方 iframe 的初始绝对定位，避免横向溢出。加载错误或超时会回退到原帖链接，原帖链接也始终可用。

本次新增文件：`data/diorFall2027.ts`、`components/LoopVideo.tsx`、`components/ProjectCredits.tsx`、`components/InstagramPosts.tsx`、`styles/instagram.css`。更新项目数据类型、Portfolio 卡片数据、封面尺寸缓存、ProjectCard、CategoryWork、ProjectDetail、翻译表和详情路由，以及现有检查脚本。没有新增依赖；新年贺图／Dessins、Dry、Dance Battle、现有印刷店铺及其他作品数据保持不变。

本地验证：`npm run check` 和 `npm run build` 通过。Chrome 检查了 1440／800／390／320px、封面自动播放与滚动暂停恢复、站内跳转、三语文案与日期、语言切换时的视频实例、三个官方嵌入的单脚本初始化／路由返回／清理，以及视频错误、自动播放受限和 Instagram 脚本错误的回退。原有 35 个项目及全部分类／分组／顺序与修改前快照一致。检查记录在忽略提交的 `reports/dior-fall-2027-browser.json`。

## 主页网格与其他页面画廊

原图路径和完整画廊数据不改变。ImageKit 缩略图仅在展示时添加尺寸与质量参数；更新策略集中在 `data/media.ts`。

主页使用可配置的画廊展示，`homepageCuration.ts` 引用 `homepageGallery.ts` 的展开预设。独立项目默认手机／平板／桌面为 2／4／4 项，游戏为 2／3／4 项，两组均一次展开全部。摄影各尺寸默认 2 项，手机每次追加 2 项、其他尺寸追加 4 项。视频继续保持默认／追加 2／2、4／4、8／8。断点为 640px 与 1024px，`ProjectSections` 复用 `useGalleryColumns`。印刷只有 2 项，不显示多余按钮。

`portfolio.ts` 为对应的真实分组指定 `homepageGallery` 预设。共用 `ExpandableProjectGallery` 负责独立展开、收起、按钮、键盘焦点和滚动补偿。新增作品自动进入后续批次，不需要修改 JSX。

普通印刷、独立项目和视频在桌面使用四列紧凑网格，视频画布为 16:9；Isshin 双图独占一行，随后展示 Bonprint。Animation、合并艺术组及游戏使用配置驱动的策展网格，桌面精选默认跨两列两行，平板跨两列、手机精选使用较大的自然比例画布。摄影精选跨两列一行，手机／平板并列；后续摄影使用紧凑卡片。店铺和系列的层级与所有详情内容保留。

展开状态保存在各自的主页查询参数中，如 `visible_independent-projects`、`visible_photos`、`visible_games`、`visible_creations-video`，进入详情后返回可恢复；已展开数量跨屏幕断点保留，不按新批次取整。收起恢复当前屏幕默认值，并仅删除该组参数。隐藏项目不渲染缩略图，展开时只追加新卡片，既有卡片按稳定 ID 保留。

主页图片尺寸在 `editorialImageMetadata.json` 中缓存，读取原素材小尺寸响应测量，不替换原素材。新增或更换封面后，可运行 `node scripts/collect-editorial-images.mjs` 更新尺寸与原来源标题；没有记录的新作品使用有界的默认比例，保持完整构图。

原视频列表页仍保留横向缩略图、`gallery_creations-video`、`videoStart`、`videos` 参数和单个选中播放器。其他页面的既有画廊与视觉保持；主页新样式只作用于 `.editorial-work`。

主页四个分类采用白底、大标题、编号、细线分隔与网格内说明，取消大色块和卡片外框。分组名称和数量单位仍由 `PortfolioGroup` 的 `title`／`titleKey`、`countLabelKey` 配置。

## 检查与部署

运行 `npm run check` 检查默认／逐批／收起数量、各组独立状态、最后一批与不足数量的按钮、未展开缩略图、动画范围、所有数据入口、详情渲染、店铺定位、系列图片、Editorial 网格重叠、原名称／原图、单个页内播放器、原视频说明、无效 ID 和 GitHub Pages URL 回退；运行 `npm run build` 构建。Windows PowerShell 如拦截 npm 脚本，使用 `npm.cmd run check` 和 `npm.cmd run build`。

现有配置使用 `base: '/'`，对应域名根目录部署。`public/404.html` 和 `index.html` 的脚本共同恢复 GitHub Pages 深链接，保留查询参数和锚点。若将来改为仓库子目录部署，应一起调整 Vite base 和回退脚本。

自动检查不代替浏览器中的触摸、键盘、前进后退、图片加载和视频播放检查。提交或推送仍由你确认后执行。

`npm run check:media` 是可选的联网检查：读取图片响应、缩略图、视频文件头信息与 YouTube 标题接口，不下载完整视频。最多同时检查六条资源，结果写入 `reports/media-audit.json`。远程平台返回错误可能来自访问限制，需要结合实际播放检查。
