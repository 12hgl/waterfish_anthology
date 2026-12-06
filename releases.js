window.waterfishRelease = {
  "version": "1.2.6",
  "date": "2026-12-06",
  "notes": "## 水鱼文集 v1.2.6\n\n### 账号与外观回到设置页\n- 侧栏底部不再挂用户卡片与外观抽屉，「设置 → **账号与外观**」成为第一个子菜单，侧栏只保留导航\n- 账号卡片显示头像、账号名、身份与来源，右侧是**文章 / 本地图片 / 云图**统计\n- 局域网直连账号显示为「**本机用户**」，不再与来源「局域网直连」重复两遍\n- 主题卡片说明精简为单行（`系统 · 100% · 纯色`），溢出省略并带悬停完整信息\n\n### 设置页优化（v1.2.5 一并发布）\n- **子菜单深链**：`#settings/admin`、`#settings/about` 直达，刷新与前进后退都停在原页；非法值自动修正\n- **管理员设置吸顶小节导航**：平台 / 图床 / 存储 / 网络，长页一键定位\n- **保存状态不再刷屏**：图床、加速源改成卡片标题右侧的细字状态 `待保存… → 保存中… → 已保存 · 14:32`，失败才弹错误\n- **切子菜单前 flush**：输入后立刻切换不会丢未提交的改动（`ui.debounce` 支持 `flush()/cancel()`）\n- **去掉重复入口**：管理员设置里不再有第二个「密钥配置」，统一在「发布设置 · 平台密钥」；密钥列表与安装列表共用一次请求\n- **失败原因可见**：适配器清单拉取失败会显示具体原因（超时 / 加速线路失败）与可重试空态，不再笼统提示「没有可安装的平台」；清单全装完时显示「仓库里的平台都已安装」\n- **关于与更新**：补文章 / 本地图片 / 云图统计，项目仓库、教程、问题反馈入口；「检查更新」收进卡片标题行\n\n### 界面\n- 合并上游「批 1 视觉减法」：圆角收敛（5 / 6 / 8），卡片 hover 只留边框过渡，去掉输入框环形光晕与大标题入场动画，侧栏 232 → 220px\n\n**安装包**：x86 架构请下载 `waterfish_anthology_x86.fpk`，ARM 架构请下载 `waterfish_anthology_arm.fpk`。",
  "x86": "https://raw.githubusercontent.com/12hgl/waterfish_anthology/latest/waterfish_anthology_x86.fpk",
  "arm": "https://raw.githubusercontent.com/12hgl/waterfish_anthology/latest/waterfish_anthology_arm.fpk",
  "release": "https://github.com/12hgl/waterfish_anthology/releases/tag/v1.2.6"
};
