# À propos 与简历下载

依据用户提供的 `cv_yuan_2026.pdf` 补充关于页面，沿用已有字体、背景和布局。教育、语言和技能继续保留，个人介绍使用用户最新提供的四段式三语文案。

## 补充内容

- 新增 Sylvain Chomet’s Picture Box（巴黎）的动画助理经历，时间为 07/2026。
- Bonprint (CX Design) 的结束时间统一为 05/2026，三种语言共用同一日期。
- 根据简历分为 Freelance、Stages、Volontariat，共 5 项自由职业、4 项实习、2 项志愿经历；原有 10 项经历全部保留。
- 技能增加 Toon Boom Harmony。
- 工具列表增加 Clip Studio Paint，并在三种语言中显示相同的软件名称。
- DSAA 保留全称、缩写及专业说明：法语 Diplôme Supérieur des Arts Appliqués，英语 Higher Diploma in Applied Arts。中文个人介绍依新版文案使用“高等应用艺术文凭”，教育条目原译名“应用艺术高级文凭”及实际学历信息不改。
- 页面标题旁提供 Télécharger le CV / Download CV / 下载简历，明确标注为法语 PDF。按钮使用同域链接和原生 `download` 属性，支持键盘焦点和移动端触摸。

经历仅包含原简历的职位、单位、地点与时间，没有补写未经提供的职责或成果。已有的杭州余杭地点信息继续保留。

## 四段式个人介绍

`translations.about.bio1` 至 `bio4` 使用用户提供的法／英／中文四段介绍，在职业定位和项目类型中加入动画创作。中文 About 正文姓名使用“钟源”，法语和英语保留 ZHONG Yuan；全站 Logo、首页姓名标识、联系方式及用户名不改。首页仅更新 `translations.home.description` 的简短领域介绍，不复制完整传记。

`About.tsx`、Hero 组件和 CSS 均无需修改，四段结构、字号、间距、教育条目与工作经历完全保留。快照核对仅上述介绍字段发生变化，其他翻译、37 个项目、分组和 Hero 媒体配置均不变。

## 维护

`src/app/data/resume.ts` 集中管理职业经历、分组、法／英／中文内容及下载文件路径。修改或增加经历时更新该数据文件；分组和下载按钮翻译位于 `src/app/i18n/translations.ts`。

原 PDF 逐字节复制到 `public/cv/cv_yuan_2026.pdf`，没有重新生成、压缩或修改。Vite 构建会将它原样复制到 `dist/cv/cv_yuan_2026.pdf`，网站地址为 `/cv/cv_yuan_2026.pdf`。更新简历时替换该文件，继续使用稳定文件名；如果更换文件名，同时更新 `resumeDownload` 的路径和下载文件名。当前站点部署在域名根目录，与现有 `base: '/'` 配置一致。

## 修改文件

| 文件 | 改动 |
| --- | --- |
| `src/app/pages/About.tsx` | 下载按钮、经历分组、动画技能 |
| `src/app/data/resume.ts` | 共用日期、三语经历和下载配置 |
| `src/app/i18n/translations.ts` | 经历分组、下载按钮、四段介绍及首页简短介绍 |
| `public/cv/cv_yuan_2026.pdf` | 用户提供的原版简历 |
| `scripts/check-portfolio.mjs` | 经历完整性、日期、翻译和 PDF 下载检查 |
| 本文件 | 更新与验证说明 |

运行 `npm run check` 和 `npm run build`；Windows 下可使用 `npm.cmd`。简历保持原文件，既有 PDF 完整性检查继续通过。当前文案已用 Chrome 检查 About 和首页：320／390／768／820／1024／1440／1920px 与 844×390 横屏，三语合计 48 组布局；四段原文、中文姓名、Logo、自然换行及 Hero GIF 安全区域均正常，没有横向溢出。记录见忽略提交的 `reports/about-animation-copy-browser.json`、`reports/about-animation-copy-data.json` 与 `reports/about-animation-*.png`。本次没有重新测试浏览器下载保存对话框。

未提交、推送或部署。
