import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, ImageSourcePropType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, type } from '../styles/theme';

type Props = {
  image: ImageSourcePropType;      // require('../assets/heroes/xxx.png') or { uri }
  title: string;
  eyebrow?: string;
  subtitle?: string;
  cta?: { label: string; onPress: () => void };
  brand?: boolean;                 // show UCCNY wordmark top-left
  onMenu?: () => void;             // show menu icon top-right
  height?: number;                 // default 300
};

/**
 * Full-bleed photo hero: background photo + navy scrim (keeps text legible over
 * any image) + gold wave divider into the cream page. Swap the image file to
 * change the photo — no code change. Falls back gracefully to the navy
 * placeholder when a real photo isn't set.
 */
export function PhotoHero({
  image, title, eyebrow, subtitle, cta, brand, onMenu, height = 300,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.hero, { height: height + insets.top }]}>
      <Image source={image} style={styles.bg} resizeMode="cover" />
      <Image
        source={require('../assets/heroes/scrim.png')}
        style={styles.scrim}
        resizeMode="stretch"
      />

      {(brand || onMenu) && (
        <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
          {brand ? (
            <View>
              <Text style={styles.wordmark}>UCCNY</Text>
              <Text style={styles.wordmarkSub}>NEW YORK CONFERENCE</Text>
            </View>
          ) : <View />}
          {onMenu ? (
            <Pressable onPress={onMenu} hitSlop={10} accessibilityLabel="Menu" accessibilityRole="button">
              <Ionicons name="menu" size={26} color={colors.white} />
            </Pressable>
          ) : null}
        </View>
      )}

      <View style={styles.content}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {cta ? (
          <Pressable style={styles.cta} onPress={cta.onPress} accessibilityRole="button">
            <Text style={styles.ctaText}>{cta.label}</Text>
            <Ionicons name="arrow-forward" size={15} color={colors.navy} />
          </Pressable>
        ) : null}
      </View>

      <Image
        source={require('../assets/heroes/wave-divider.png')}
        style={styles.wave}
        resizeMode="stretch"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', backgroundColor: colors.navy, overflow: 'hidden' },
  bg: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  scrim: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.md,
  },
  wordmark: { fontFamily: 'PlayfairDisplay_700Bold', fontSize: 20, color: colors.white, lineHeight: 22 },
  wordmarkSub: { fontSize: 8, letterSpacing: 1.6, color: colors.gold, marginTop: 2 },
  content: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: 46, // clears the wave divider
  },
  eyebrow: {
    fontSize: type.sizes.eyebrow,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.gold,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  title: { fontSize: 32, lineHeight: 37, color: colors.white, ...type.display },
  subtitle: { fontSize: type.sizes.body, lineHeight: 22, color: 'rgba(255,255,255,0.9)', marginTop: spacing.sm },
  cta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.gold,
    paddingVertical: spacing.sm + 1,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    marginTop: spacing.md,
  },
  ctaText: { color: colors.navy, fontSize: type.sizes.body, fontWeight: '700' },
  wave: { position: 'absolute', left: 0, right: 0, bottom: -1, width: '100%', height: 40 },
});
