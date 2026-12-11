import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import type { ComponentRef, RefObject } from "react";
import { Platform, View, type ColorValue, type ViewProps } from "react-native";

import { FrostedGlassView } from "./frosted-glass-view";

export type LiquidGlassStyle = "clear" | "regular" | "none";

export type LiquidGlassViewProps = ViewProps & {
  /** 玻璃样式，默认 regular */
  glassEffectStyle?: LiquidGlassStyle;
  /** 玻璃上的着色 */
  tintColor?: ColorValue;
  /** 是否有按压/交互反馈（iOS 26+ 原生特性） */
  isInteractive?: boolean;
  colorScheme?: "auto" | "light" | "dark";
  /** 降级为 RN 毛玻璃时的模糊强度，默认 60 */
  fallbackIntensity?: number;
  /** 降级为 RN 毛玻璃时的叠加色，默认 light */
  fallbackTint?: "light" | "dark" | "default" | "extraLight";
  /** 降级时透传给 FrostedGlassView（Android 需要） */
  blurTarget?: RefObject<ComponentRef<typeof View> | null>;
};

/**
 * 是否支持 iOS 26+ 的原生 Liquid Glass。
 * 非 iOS、旧系统、Accessibility 限制等情况下返回 false。
 */
export function isLiquidGlassSupported(): boolean {
  if (Platform.OS !== "ios") return false;
  try {
    return isLiquidGlassAvailable();
  } catch {
    // 原生模块缺失（例如自定义 dev build 未包含 expo-glass-effect）时按不支持处理
    return false;
  }
}

/**
 * iOS 原生液态玻璃：
 * - 支持（iOS 26+）：渲染系统 GlassView，由系统合成器实时采样背景
 * - 不支持（旧 iOS / Android / Web）：自动降级为 RN 毛玻璃（FrostedGlassView）
 */
export function LiquidGlassView({
  glassEffectStyle = "regular",
  tintColor,
  isInteractive = false,
  colorScheme = "auto",
  fallbackIntensity = 60,
  fallbackTint = "light",
  blurTarget,
  style,
  children,
  ...rest
}: LiquidGlassViewProps) {
  if (isLiquidGlassSupported()) {
    return (
      <GlassView
        glassEffectStyle={glassEffectStyle}
        tintColor={tintColor}
        isInteractive={isInteractive}
        colorScheme={colorScheme}
        style={style}
        {...rest}
      >
        {children}
      </GlassView>
    );
  }

  return (
    <FrostedGlassView
      intensity={fallbackIntensity}
      tint={fallbackTint}
      blurTarget={blurTarget}
      style={style}
      {...rest}
    >
      {children}
    </FrostedGlassView>
  );
}
