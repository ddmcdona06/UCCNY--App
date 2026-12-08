import { StyleSheet } from 'react-native';
import { colors, spacing, radius, type, shadow } from './theme';

export const homeStyles = StyleSheet.create({
  hero: { backgroundColor: colors.navy, paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xl, borderBottomLeftRadius: radius.lg, borderBottomRightRadius: radius.lg },
  heroEyebrow: { fontSize: type.sizes.eyebrow, letterSpacing: 1.6, textTransform: 'uppercase', color: colors.gold, fontWeight: '700' },
  heroTitle: { fontSize: 32, lineHeight: 39, color: colors.white, marginTop: spacing.md, ...type.display },
  heroSub: { fontSize: type.sizes.body, lineHeight: 25, color: 'rgba(255,255,255,0.82)', marginTop: spacing.md, ...type.body },
  sectionIntro: { paddingHorizontal: spacing.md, paddingTop: spacing.lg, paddingBottom: spacing.xs },
  sectionEyebrow: { color: colors.inkFaint, fontSize: type.sizes.eyebrow, textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: '700' },
  sectionTitle: { color: colors.ink, fontSize: type.sizes.title, marginTop: spacing.xs, ...type.heading },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md - spacing.xs, paddingBottom: spacing.lg },
  cell: { width: '50%', padding: spacing.xs },
  tile: { borderRadius: radius.md, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', minHeight: 190, ...shadow.card },
  tileHeader: { height: 112, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cardAlt },
  tileImage: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%' },
  tileIconDisc: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(18,18,31,0.66)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center' },
  tileBody: { paddingHorizontal: spacing.sm + 2, paddingVertical: spacing.sm + 2, flex: 1, justifyContent: 'center' },
  tileAccentBar: { height: 3, width: '100%' },
  tileTitle: { fontSize: 16, lineHeight: 21, color: colors.ink, ...type.heading },
  tileSub: { fontSize: 12, lineHeight: 17, color: colors.inkFaint, marginTop: 4, ...type.body },
  wideCell: { width: '100%', padding: spacing.xs, paddingTop: spacing.sm },
  feature: { width: '100%', aspectRatio: 1.72, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.navy, ...shadow.card },
  featureImage: { width: '100%', height: '100%' },
  featureOverlay: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: spacing.md, paddingTop: spacing.xl, paddingBottom: spacing.md, backgroundColor: 'rgba(18,18,31,0.78)' },
  featureEyebrow: { color: colors.gold, fontSize: type.sizes.eyebrow, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: '700' },
  featureTitle: { color: colors.white, fontSize: type.sizes.title, marginTop: 3, ...type.heading },
  featureLink: { color: 'rgba(255,255,255,0.82)', fontSize: type.sizes.caption, marginTop: 3, ...type.body },
});