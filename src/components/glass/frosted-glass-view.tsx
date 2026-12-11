import { BlurView, type BlurTint } from 'expo-blur';
import type { ComponentRef, RefObject } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

export type FrostedGlassViewProps = ViewProps & {
  /** 模糊强度 1-100，默认 60 */
  intensity?: number;
  /** 叠加色，默认 light */
  tint?: BlurTint;
  /** Android 必需：指向包住背景内容的 BlurTargetView，否则不模糊 */
  blurTarget?: RefObject<ComponentRef<typeof View> | null>;
};

/**
 * RN 毛玻璃：底层是 expo-blur 的 BlurView。
 * iOS 用 UIVisualEffectView；
 * Android 通过 RenderNode 模糊 blurTarget 指向的内容（Android 12 以下降级为半透明）。
 */
export function FrostedGlassView({
  intensity = 60,
  tint = 'light',
  blurTarget,
  style,
  children,
  ...rest
}: FrostedGlassViewProps) {
  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      blurTarget={blurTarget}
      blurMethod="dimezisBlurViewSdk31Plus"
      style={[styles.base, style]}
      {...rest}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
