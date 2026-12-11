import Ionicons from '@expo/vector-icons/Ionicons';
import { BlurTargetView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FrostedGlassView } from '@/components/glass/frosted-glass-view';
import { isLiquidGlassSupported, LiquidGlassView } from '@/components/glass/liquid-glass-view';
import { Colors, Layout, Radius, Spacing } from '@/constants/theme';

const tileColors = [
  '#FF8A3D',
  '#FFC94D',
  '#EF476F',
  '#3A5CDB',
  '#2BB673',
  '#8E7CFF',
  '#26C6DA',
  '#FF6B9A',
];

const ROWS = 12;
const COLS = 4;

const platformLabel = Platform.OS === 'ios' ? 'iOS' : 'Android';

function ColorfulBackdrop() {
  return (
    <View style={styles.backdrop}>
      {Array.from({ length: ROWS }, (_, row) => (
        <View key={row} style={styles.backdropRow}>
          {Array.from({ length: COLS }, (_, col) => (
            <View
              key={col}
              style={[
                styles.backdropTile,
                { backgroundColor: tileColors[(row * COLS + col) % tileColors.length] },
              ]}
            />
          ))}
        </View>
      ))}
      <View pointerEvents="none" style={styles.backdropWordWrap}>
        <Text style={styles.backdropWord}>LIQUID{'\n'}GLASS</Text>
      </View>
    </View>
  );
}

export default function GlassPreviewScreen() {
  const router = useRouter();
  const blurTargetRef = useRef<ComponentRef<typeof View>>(null);
  const liquidSupported = isLiquidGlassSupported();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  };

  return (
    <View style={styles.screen}>
      {/* Android 的 BlurView 需要它来指定“模糊谁”，必须包住背景内容 */}
      <BlurTargetView ref={blurTargetRef} style={StyleSheet.absoluteFill}>
        <ColorfulBackdrop />
      </BlurTargetView>

      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <FrostedGlassView intensity={70} tint="light" style={styles.backButton}>
            <Pressable
              onPress={goBack}
              style={styles.backButtonPressable}
              accessibilityRole="button"
              accessibilityLabel="返回">
              <Ionicons name="chevron-back" size={22} color={Colors.text} />
            </Pressable>
          </FrostedGlassView>
          <Text style={styles.pageTitle}>玻璃效果</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <LiquidGlassView
              glassEffectStyle="regular"
              isInteractive
              fallbackIntensity={60}
              fallbackTint="light"
              blurTarget={blurTargetRef}
              style={styles.glassCard}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  <Ionicons name="sparkles" size={18} color={Colors.brand} />
                </View>
                <Text style={styles.cardTitle}>iOS 原生液态玻璃</Text>
              </View>
              <Text style={styles.cardDesc}>GlassView · 系统合成器实时采样背景</Text>
              <View
                style={[
                  styles.statusChip,
                  liquidSupported ? styles.statusChipOk : styles.statusChipFallback,
                ]}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: liquidSupported ? Colors.success : Colors.danger },
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    { color: liquidSupported ? Colors.success : Colors.danger },
                  ]}>
                  {liquidSupported
                    ? '原生 Liquid Glass 已启用（iOS 26+）'
                    : `当前 ${platformLabel} 不支持，已降级为 RN 毛玻璃`}
                </Text>
              </View>
              <Text style={styles.cardHint}>
                支持的原生设备上，这张卡片会随背景内容实时变化，按住有系统级的反光反馈。
              </Text>
            </LiquidGlassView>

            <FrostedGlassView
              intensity={55}
              tint="light"
              blurTarget={blurTargetRef}
              style={styles.glassCard}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIcon, styles.cardIconFrosted]}>
                  <Ionicons name="water" size={18} color={Colors.brand} />
                </View>
                <Text style={styles.cardTitle}>RN 毛玻璃</Text>
              </View>
              <Text style={styles.cardDesc}>expo-blur BlurView · iOS / Android 通用</Text>
              <View style={[styles.statusChip, styles.statusChipNeutral]}>
                <View style={[styles.statusDot, { backgroundColor: Colors.brand }]} />
                <Text style={[styles.statusText, { color: Colors.brand }]}>
                  intensity 55 · tint light
                </Text>
              </View>
            </FrostedGlassView>

            <FrostedGlassView
              intensity={80}
              tint="dark"
              blurTarget={blurTargetRef}
              style={styles.darkGlassCard}>
              <Text style={styles.darkTitle}>深色毛玻璃</Text>
              <Text style={styles.darkDesc}>tint dark · intensity 80，适合叠在照片或深色内容上</Text>
            </FrostedGlassView>

            <View style={styles.noteCard}>
              <Text style={styles.noteTitle}>降级链路</Text>
              <Text style={styles.noteLine}>
                1. iOS 26+：expo-glass-effect 原生 Liquid Glass（系统合成，非 JS 模拟）
              </Text>
              <Text style={styles.noteLine}>
                2. 旧 iOS / Android：自动降级为 expo-blur 毛玻璃
              </Text>
              <Text style={styles.noteLine}>
                3. Android 需要 BlurTargetView + blurTarget 指定背景；Android 12 以下退为半透明
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1B1B1F',
  },
  backdrop: {
    flex: 1,
  },
  backdropRow: {
    flex: 1,
    flexDirection: 'row',
  },
  backdropTile: {
    flex: 1,
  },
  backdropWordWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdropWord: {
    fontSize: 62,
    lineHeight: 68,
    fontWeight: '800',
    letterSpacing: 8,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.72)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  backButtonPressable: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowRadius: 6,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  container: {
    width: '100%',
    maxWidth: Layout.maxWidth,
    alignSelf: 'center',
  },
  glassCard: {
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  cardIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(58, 92, 219, 0.14)',
  },
  cardIconFrosted: {
    backgroundColor: 'rgba(58, 92, 219, 0.10)',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  cardDesc: {
    fontSize: 13,
    color: 'rgba(15, 23, 42, 0.6)',
    marginBottom: Spacing.md,
  },
  statusChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  statusChipOk: {
    backgroundColor: 'rgba(21, 128, 61, 0.12)',
  },
  statusChipFallback: {
    backgroundColor: 'rgba(220, 38, 38, 0.10)',
  },
  statusChipNeutral: {
    backgroundColor: 'rgba(58, 92, 219, 0.10)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  cardHint: {
    marginTop: Spacing.md,
    fontSize: 12,
    lineHeight: 18,
    color: 'rgba(15, 23, 42, 0.5)',
  },
  darkGlassCard: {
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  darkTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  darkDesc: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  noteCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.sm,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  noteLine: {
    fontSize: 12,
    lineHeight: 20,
    color: Colors.textSecondary,
  },
});
