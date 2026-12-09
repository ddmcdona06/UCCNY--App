import { StyleSheet } from 'react-native';
import { colors, spacing, radius, type, shadow } from './theme';

export const homeStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },

  // Featured event card
  featureWrap: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  feature: {
    width: '100%',
    aspectRatio: 2.5,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.navy,
    ...shadow.card,
  },
  featureImg: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  featureScrim: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  featureBody: {
    ...StyleSheet.absoluteFillObject,
    padding: spacing.md,
    justifyContent: 'flex-end',
  },
  featureTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gold,
    color: colors.navy,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  featureTitle: { fontSize: type.sizes.title, color: colors.white, marginTop: spacing.sm, ...type.heading },
  featureSub: { fontSize: type.sizes.caption, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  featureMeta: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 10.5, color: colors.gold, fontWeight: '600' },

  // Explore
  exploreHeading: {
    fontSize: 20,
    color: colors.ink,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
    ...type.heading,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md - spacing.xs },
  cell: { width: '50%', padding: spacing.xs },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    ...shadow.card,
  },
  cardLabel: {
    fontSize: 13,
    lineHeight: 17,
    color: colors.ink,
    marginTop: spacing.sm,
    textAlign: 'center',
    ...type.heading,
  },
});
