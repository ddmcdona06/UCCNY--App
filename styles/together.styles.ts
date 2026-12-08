import { StyleSheet } from 'react-native';
import { colors, spacing, radius, type, shadow } from './theme';

export const togetherStyles = StyleSheet.create({
  prideBar: { flexDirection: 'row', height: 6, width: '100%' },
  prideSeg: { flex: 1, height: '100%' },
  hero: { backgroundColor: colors.navy, paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl, borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg },
  eyebrow: { fontSize: type.sizes.eyebrow, letterSpacing: 1.6, textTransform: 'uppercase', color: colors.gold, fontWeight: '700' },
  title: { fontSize: 32, lineHeight: 39, color: colors.white, marginTop: spacing.sm, ...type.display },
  lead: { fontSize: type.sizes.body, lineHeight: 26, color: 'rgba(255,255,255,0.84)', marginTop: spacing.md, ...type.body },
  sectionLabel: { paddingHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm, color: colors.inkFaint, fontSize: type.sizes.eyebrow, letterSpacing: 1.4, textTransform: 'uppercase', fontWeight: '700' },
  pillar: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, marginBottom: spacing.sm, overflow: 'hidden', ...shadow.card },
  pillarAccent: { width: 6 },
  pillarBody: { flex: 1, padding: spacing.md },
  pillarTitle: { fontSize: type.sizes.section, color: colors.ink, ...type.heading },
  pillarText: { fontSize: type.sizes.body, color: colors.inkSoft, marginTop: 4, lineHeight: 23, ...type.body },
  card: { margin: spacing.md, marginTop: spacing.lg, padding: spacing.lg, backgroundColor: colors.navy, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.navy },
  cardEyebrow: { fontSize: type.sizes.eyebrow, color: colors.gold, letterSpacing: 1.4, textTransform: 'uppercase', fontWeight: '700', marginBottom: spacing.sm },
  cardTitle: { fontSize: type.sizes.title, color: colors.white, ...type.heading },
  cardBody: { fontSize: type.sizes.body, lineHeight: 24, color: 'rgba(255,255,255,0.84)', marginTop: spacing.sm, ...type.body },
  cta: { marginTop: spacing.lg, backgroundColor: colors.gold, paddingVertical: spacing.md, borderRadius: radius.pill, alignItems: 'center' },
  ctaText: { color: colors.ink, fontSize: type.sizes.body, fontWeight: '700' },
  quote: { marginHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.lg, paddingLeft: spacing.md, borderLeftWidth: 3, borderLeftColor: colors.gold },
  quoteText: { fontSize: type.sizes.title, lineHeight: 30, color: colors.ink, fontStyle: 'italic', ...type.heading },
  quoteAttr: { fontSize: type.sizes.caption, color: colors.inkFaint, marginTop: spacing.sm },
});