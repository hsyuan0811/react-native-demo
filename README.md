# React Native Demo

一个基于 Expo Router 的双 Tab 示例应用：首页 + 我的。

## 技术栈

| 包 | 版本 |
| --- | --- |
| expo | 58.1.2 |
| react-native | 0.88.2 |
| react | 19.3.0 |
| expo-router | 58.0.35 |

## 运行

```bash
pnpm install
pnpm start      # 启动 Metro，按 i / a / w 打开对应平台
pnpm ios        # iOS 模拟器
pnpm android    # Android 模拟器
pnpm web        # 浏览器预览
```

## 目录结构

```
src/
  app/
    _layout.tsx          根布局（Stack + 状态栏）
    (tabs)/
      _layout.tsx        底部 Tab 导航（首页 / 我的）
      index.tsx          首页
      profile.tsx        我的
  constants/
    theme.ts             颜色、间距、圆角等设计 token
```

路由基于文件系统：`src/app` 下的每个文件就是一个页面，`_layout.tsx` 定义导航器。

## 脚本

```bash
pnpm typecheck  # TypeScript 类型检查
pnpm lint       # ESLint（首次运行会引导安装）
```
