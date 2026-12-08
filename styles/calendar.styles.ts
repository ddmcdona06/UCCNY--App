import { StyleSheet } from 'react-native';
import { colors, spacing, radius, type, shadow } from './theme';

export const calendarStyles = StyleSheet.create({
  intro: { paddingHorizontal: spacing.md, paddingTop: spacing.lg, paddingBottom: spacing.sm },
  eyebrow: { color: colors.inkFaint, fontSize: type.sizes.eyebrow, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: '700' },
  title: { color: colors.ink, fontSize: type.sizes.hero, marginTop: spacing.xs, ...type.display },
  subtitle: { color: colors.inkSoft, fontSize: type.sizes.body, lineHeight: 23, marginTop: spacing.xs, ...type.body },
  calendarWrap: { marginHorizontal: spacing.md, marginTop: spacing.sm, marginBottom: spacing.lg, padding: spacing.xs, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, ...shadow.card },
  listHeaderWrap: { marginHorizontal: spacing.md, marginBottom: spacing.sm, paddingBottom: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.line },
  listEyebrow: { fontSize: type.sizes.eyebrow, letterSpacing: 1.3, textTransform: 'uppercase', color: colors.inkFaint, fontWeight: '700' },
  listHeader: { fontSize: type.sizes.section, color: colors.ink, marginTop: 4, ...type.heading },
  eventRow: { flexDirection: 'row', backgroundColor: colors.card, marginHorizontal: spacing.md, marginBottom: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', ...shadow.card },
  eventDate: { width: 68, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.md },
  eventDay: { fontSize: 25, color: colors.white, ...type.display },
  eventMonth: { fontSize: type.sizes.eyebrow, color: colors.gold, textTransform: 'uppercase', letterSpacing: 1, fontWeight: '700' },
  eventBody: { flex: 1, padding: spacing.md },
  eventTitle: { fontSize: type.sizes.body, lineHeight: 22, color: colors.ink, ...type.bodyBold },
  eventMeta: { fontSize: type.sizes.caption, color: colors.inkFaint, marginTop: 5, lineHeight: 18 },
  remindBtn: { alignSelf: 'flex-start', marginTop: spacing.sm, paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.md, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.navy },
  remindBtnOn: { backgroundColor: colors.navy },
  remindText: { fontSize: type.sizes.caption, color: colors.navy, fontWeight: '700' },
  remindTextOn: { color: colors.white },
  emptyWrap: { marginHorizontal: spacing.md, padding: spacing.lg, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md, alignItems: 'center' },
  emptyTitle: { color: colors.ink, fontSize: type.sizes.body, ...type.heading },
  empty: { color: colors.inkFaint, fontSize: type.sizes.caption, marginTop: spacing.xs, textAlign: 'center', ...type.body },
});