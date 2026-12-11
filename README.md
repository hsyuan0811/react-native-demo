# React Native Demo

一个基于 Expo Router 的双 Tab 示例应用：首页 + 我的，支持 iOS / Android。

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
pnpm start      # 启动 Metro，按 i / a 打开对应平台
pnpm ios        # iOS 模拟器
pnpm android    # Android 模拟器
```

## 目录结构

```
src/
  app/
    _layout.tsx          根布局（Stack + 状态栏）
    glass.tsx            玻璃效果预览（原生 Liquid Glass + RN 毛玻璃对比）
    (tabs)/
      _layout.tsx        底部 Tab 导航（首页 / 我的）
      index.tsx          首页
      profile.tsx        我的
  components/
    glass/
      liquid-glass-view.tsx    iOS 26+ 原生 Liquid Glass，不支持时自动降级
      frosted-glass-view.tsx   RN 毛玻璃（expo-blur），iOS / Android 通用
  constants/
    theme.ts             颜色、间距、圆角等设计 token
```

路由基于文件系统：`src/app` 下的每个文件就是一个页面，`_layout.tsx` 定义导航器。

## 脚本

```bash
pnpm typecheck  # TypeScript 类型检查
pnpm lint       # ESLint（首次运行会引导安装）
```
