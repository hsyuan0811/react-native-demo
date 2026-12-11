import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Fragment, type ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Layout, Radius, Spacing } from '@/constants/theme';

const stats = [
  { label: '收藏', value: '32' },
  { label: '优惠券', value: '5' },
  { label: '积分', value: '1,280' },
] as const;

type MenuItem = {
  label: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  color: string;
  background: string;
  route?: '/glass';
};

const menuItems: MenuItem[] = [
  {
    label: '账户与安全',
    icon: 'shield-checkmark',
    color: Colors.brand,
    background: Colors.brandSoft,
  },
  {
    label: '通知设置',
    icon: 'notifications',
    color: Colors.warning,
    background: Colors.warningSoft,
  },
  {
    label: '帮助与反馈',
    icon: 'chatbubble-ellipses',
    color: Colors.success,
    background: Colors.successSoft,
  },
  {
    label: '玻璃效果预览',
    icon: 'sparkles',
    color: Colors.teal,
    background: Colors.tealSoft,
    route: '/glass',
  },
  {
    label: '关于我们',
    icon: 'information-circle',
    color: Colors.purple,
    background: Colors.purpleSoft,
  },
];

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={styles.pageTitle}>我的</Text>

          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>林</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.name}>林小满</Text>
              <Text style={styles.profileMeta}>ID 2026 8842 · 普通会员</Text>
            </View>
            <Pressable style={styles.editButton} accessibilityRole="button" accessibilityLabel="编辑资料">
              <Ionicons name="create-outline" size={18} color={Colors.brand} />
            </Pressable>
          </View>

          <View style={styles.statsCard}>
            {stats.map((stat, index) => (
              <Fragment key={stat.label}>
                {index > 0 && <View style={styles.statDivider} />}
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              </Fragment>
            ))}
          </View>

          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                style={[styles.menuRow, index > 0 && styles.menuRowBorder]}
                onPress={() => {
                  if (item.route) {
                    router.push(item.route);
                  }
                }}
                accessibilityRole="button">
                <View style={[styles.menuIcon, { backgroundColor: item.background }]}>
                  <Ionicons name={item.icon} size={18} color={item.color} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={16} color="#B4BCC9" />
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.logoutButton} accessibilityRole="button">
            <Text style={styles.logoutText}>退出登录</Text>
          </Pressable>

          <Text style={styles.version}>React Native Demo · v1.0.0</Text>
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
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -0.3,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    ...cardShadow,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.brandSoft,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.brand,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  profileMeta: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.brandSoft,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.xl,
    marginBottom: Spacing.lg,
    ...cardShadow,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.border,
  },
  menuCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.lg,
    ...cardShadow,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: 15,
  },
  menuRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
  logoutButton: {
    marginTop: Spacing.xl,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    paddingVertical: 15,
    alignItems: 'center',
    ...cardShadow,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.danger,
  },
  version: {
    marginTop: Spacing.xxl,
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
