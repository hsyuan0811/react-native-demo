import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Layout, Radius, Spacing } from '@/constants/theme';

const actions = [
  { label: '转账', icon: 'paper-plane', color: Colors.brand, background: Colors.brandSoft },
  { label: '收款', icon: 'qr-code', color: Colors.success, background: Colors.successSoft },
  { label: '账单', icon: 'receipt', color: Colors.warning, background: Colors.warningSoft },
  { label: '更多', icon: 'grid', color: Colors.purple, background: Colors.purpleSoft },
] as const;

const records = [
  { title: '星巴克咖啡', meta: '今天 09:24 · 餐饮', amount: '-¥38.00', icon: 'cafe', income: false },
  {
    title: '工资入账',
    meta: '12月10日 · 收入',
    amount: '+¥12,800.00',
    icon: 'wallet',
    income: true,
  },
  { title: '地铁出行', meta: '12月10日 · 交通', amount: '-¥6.00', icon: 'subway', income: false },
  { title: '京东商城', meta: '12月09日 · 购物', amount: '-¥249.00', icon: 'bag-handle', income: false },
] as const;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return '上午好';
  if (hour < 18) return '下午好';
  return '晚上好';
}

function getDateLabel() {
  const now = new Date();
  const weekday = '日一二三四五六'[now.getDay()];
  return `${now.getMonth() + 1}月${now.getDate()}日 · 周${weekday}`;
}

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.date}>{getDateLabel()}</Text>
              <Text style={styles.greeting}>{getGreeting()}，林小满</Text>
            </View>
            <Pressable style={styles.iconButton} accessibilityRole="button" accessibilityLabel="通知">
              <Ionicons name="notifications-outline" size={20} color={Colors.text} />
              <View style={styles.dot} />
            </Pressable>
          </View>

          <View style={styles.heroCard}>
            <View style={styles.glowLarge} />
            <View style={styles.glowSmall} />
            <View style={styles.heroTopRow}>
              <Text style={styles.heroLabel}>本月支出</Text>
              <View style={styles.heroBadge}>
                <Ionicons name="trending-down" size={12} color="#8EF0B0" />
                <Text style={styles.heroBadgeText}>12.5%</Text>
              </View>
            </View>
            <Text style={styles.heroAmount}>¥4,286.00</Text>
            <Text style={styles.heroHint}>较上月少了 ¥612.50</Text>
            <View style={styles.heroStats}>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatLabel}>本月收入</Text>
                <Text style={styles.heroStatValue}>¥12,800.00</Text>
              </View>
              <View style={styles.heroStatDivider} />
              <View style={styles.heroStat}>
                <Text style={styles.heroStatLabel}>预算剩余</Text>
                <Text style={styles.heroStatValue}>¥2,714.00</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionsCard}>
            {actions.map((item) => (
              <Pressable key={item.label} style={styles.actionItem} accessibilityRole="button">
                <View style={[styles.actionIcon, { backgroundColor: item.background }]}>
                  <Ionicons name={item.icon} size={22} color={item.color} />
                </View>
                <Text style={styles.actionLabel}>{item.label}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>最近记录</Text>
            <Pressable style={styles.sectionLink} accessibilityRole="button">
              <Text style={styles.sectionLinkText}>查看全部</Text>
              <Ionicons name="chevron-forward" size={14} color={Colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.listCard}>
            {records.map((record, index) => (
              <View key={record.title} style={[styles.recordRow, index > 0 && styles.recordRowBorder]}>
                <View style={styles.recordIcon}>
                  <Ionicons name={record.icon} size={18} color={Colors.text} />
                </View>
                <View style={styles.recordInfo}>
                  <Text style={styles.recordTitle}>{record.title}</Text>
                  <Text style={styles.recordMeta}>{record.meta}</Text>
                </View>
                <Text style={[styles.recordAmount, record.income && styles.recordIncome]}>
                  {record.amount}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const cardShadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.05,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  date: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -0.3,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.card,
  },
  heroCard: {
    backgroundColor: '#121B38',
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  glowLarge: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    top: -80,
    right: -55,
    backgroundColor: 'rgba(97, 120, 255, 0.32)',
  },
  glowSmall: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    bottom: -65,
    left: -40,
    backgroundColor: 'rgba(64, 180, 255, 0.16)',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.72)',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: 'rgba(142, 240, 176, 0.14)',
  },
  heroBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8EF0B0',
  },
  heroAmount: {
    marginTop: Spacing.md,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: '#FFFFFF',
  },
  heroHint: {
    marginTop: 6,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.55)',
  },
  heroStats: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginTop: Spacing.xl,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.12)',
  },
  heroStat: {
    flex: 1,
  },
  heroStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.55)',
    marginBottom: 4,
  },
  heroStatValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  heroStatDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  actionsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.xxl,
    ...cardShadow,
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  sectionLinkText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  listCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.lg,
    ...cardShadow,
  },
  recordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: 14,
  },
  recordRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  recordIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F4F8',
  },
  recordInfo: {
    flex: 1,
  },
  recordTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  recordMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  recordAmount: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  recordIncome: {
    color: Colors.success,
  },
});
